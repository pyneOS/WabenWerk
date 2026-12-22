{
  const $ = id => document.getElementById(id);
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const STATUS = { gut: 'Gut', achtung: 'Achtung', kritisch: 'Kritisch' };

  const setMarker = (el, art, wort = STATUS[art]) => { el.className = 'marker ' + art; el.textContent = wort; };
  const setSatz = (el, [kern, rat]) => {
    const b = document.createElement('strong');
    b.textContent = kern;
    el.replaceChildren(b, rat ? ' ' + rat : '');
    el.classList.remove('wechsel');
    void el.offsetWidth;
    el.classList.add('wechsel');
  };

  /* ---------- Menü am Handy ---------- */
  const menue = $('menue'), kopf = document.querySelector('.kopf');
  const offen = an => menue.setAttribute('aria-expanded', an);
  menue.addEventListener('click', () => offen(menue.getAttribute('aria-expanded') !== 'true'));
  $('navi').addEventListener('click', e => { if (e.target.closest('a')) offen(false); });
  document.addEventListener('click', e => { if (!kopf.contains(e.target)) offen(false); });
  kopf.addEventListener('focusout', e => { if (e.relatedTarget && !kopf.contains(e.relatedTarget)) offen(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || menue.getAttribute('aria-expanded') !== 'true') return;
    offen(false);
    menue.focus();
  });

  /* ---------- Bienenstand ---------- */
  /* Je Volk: Varroa, Gewicht, Honig, Weiselzellen als [Wert, Einheit, Zusatz]. auf = Nummer des auffälligen Werts. */
  const VOELKER = [
    { z: 3, art: 'gut', meta: 'Volk 1, Carnica, Königin 2025', werte: [['2', 'Milben/Tag', 'Richtwert 10'], ['46,8', 'kg', '+4,2 kg in 7 Tagen'], ['14,5', 'kg', '1 Ernte'], ['Keine', '', 'Durchsicht vor 4 Tagen']] },
    { z: 4, art: 'kritisch', meta: 'Volk 2, Carnica, Königin 2024', auf: 3, werte: [['3', 'Milben/Tag', 'Richtwert 10'], ['52,1', 'kg', '+3,7 kg in 7 Tagen'], ['16,0', 'kg', '1 Ernte'], ['Bestiftet', '', 'Durchsicht heute']] },
    { z: 3, art: 'gut', meta: 'Volk 3, Carnica, Königin 2025', honigraum: true, werte: [['2', 'Milben/Tag', 'Richtwert 10'], ['48,3', 'kg', '+6,4 kg in 7 Tagen'], ['12,5', 'kg', '1 Ernte'], ['Keine', '', 'Durchsicht vor 4 Tagen']] },
    { z: 4, art: 'gut', meta: 'Volk 4, Buckfast, Königin 2024', werte: [['4', 'Milben/Tag', 'Richtwert 10'], ['55,6', 'kg', '+5,1 kg in 7 Tagen'], ['18,5', 'kg', '1 Ernte'], ['Näpfchen', '', 'Durchsicht vor 4 Tagen']] },
    { z: 3, art: 'achtung', meta: 'Volk 5, Buckfast, Königin 2025', auf: 0, werte: [['7', 'Milben/Tag', 'Richtwert 10'], ['44,9', 'kg', '+3,2 kg in 7 Tagen'], ['11,0', 'kg', '1 Ernte'], ['Keine', '', 'Durchsicht vor 5 Tagen']] },
    { z: 1, art: 'achtung', meta: 'Volk 6, Ableger, Königin 2026', auf: 1, werte: [['1', 'Milben/Tag', 'Richtwert 10'], ['17,6', 'kg', '−1,8 kg in 7 Tagen'], ['0', 'kg', 'keine Ernte'], ['Keine', '', 'Durchsicht heute']] }
  ];
  const buehne = document.querySelector('.buehne');
  const reihe = document.querySelector('.reihe');
  const beuten = [...buehne.querySelectorAll('.volk')];
  const flug = buehne.querySelector('.flug');
  const spur = buehne.querySelector('.spurzug');
  const knopf = $('honigraum');
  let aktiv = 2;

  const hub = i => (3 - VOELKER[i].z) * 54;

  const zeige = i => {
    const v = VOELKER[i];
    $('a-meta').textContent = `${v.meta}, ${v.z} ${v.z === 1 ? 'Zarge' : 'Zargen'}`;
    [...$('a-werte').children].forEach((feld, n) => {
      const [wert, einheit, zusatz] = v.werte[n], b = document.createElement('b'), e = document.createElement('span');
      b.textContent = wert;
      e.textContent = einheit;
      feld.children[1].replaceChildren(b, ' ', e);
      const p = document.createElement('i');
      p.className = 'punkt ' + v.art;
      feld.children[2].replaceChildren(...(n === v.auf ? [p, zusatz] : [zusatz]));
      feld.children[2].classList.toggle('auffaellig', n === v.auf);
    });
    $('a-werte').classList.remove('wechsel');
    void $('a-werte').offsetWidth;
    $('a-werte').classList.add('wechsel');
    knopf.hidden = !v.honigraum;
  };

  /* Die Biene fliegt im Bogen zur gewählten Beute, danach zeichnet sich ihre Spur wie im Logo. */
  const fliege = (von, nach) => {
    if (ruhig.matches || !flug.animate) return;
    const dx = (von - nach) * 370, dy = hub(von) - hub(nach);
    const bogen = Math.min(70, 26 + Math.abs(dx) * .05), links = dx > 0;
    const bilder = [];
    for (let s = 0; s <= 30; s++) {
      const t = s / 30, e = t < .5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2;
      const kippen = links ? (t < .9 ? -1 : 1) : 1;
      const x = dx * (1 - e), y = dy * (1 - e) - bogen * Math.sin(Math.PI * t);
      bilder.push({ transform: `translate(${x}px,${y}px) translate(146.18px,-342px) scale(${kippen},1) translate(-146.18px,342px)` });
    }
    const dauer = 900 + Math.abs(von - nach) * 130;
    flug.getAnimations().forEach(a => a.cancel());
    spur.getAnimations().forEach(a => a.cancel());
    flug.animate(bilder, { duration: dauer, easing: 'linear' });
    spur.animate([{ strokeDashoffset: 460 }, { strokeDashoffset: 0 }], { duration: 800, delay: dauer - 250, fill: 'backwards', easing: 'cubic-bezier(.22,.8,.24,1)' });
  };

  const mitte = (i, weich) => {
    if (reihe.scrollWidth <= reihe.clientWidth) return;
    const b = beuten[i];
    reihe.scrollTo({ left: b.offsetLeft + b.offsetWidth / 2 - reihe.clientWidth / 2, behavior: weich && !ruhig.matches ? 'smooth' : 'auto' });
  };

  const waehle = i => {
    if (i === aktiv) return;
    const von = aktiv;
    aktiv = i;
    beuten.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
    buehne.style.setProperty('--i', i);
    const h = buehne.querySelector('.hoehe');
    h.style.transition = 'none';
    buehne.style.setProperty('--hub', hub(i) + 'px');
    void h.getBoundingClientRect();
    h.style.transition = '';
    fliege(von, i);
    zeige(i);
    mitte(i, true);
  };
  const benenne = i => beuten[i].setAttribute('aria-label', `Volk ${i + 1}, ${{ gut: 'unauffällig', achtung: 'ein Wert auffällig', kritisch: 'ein Wert kritisch' }[VOELKER[i].art]}`);
  beuten.forEach((b, i) => { benenne(i); b.addEventListener('click', () => waehle(i)); });

  knopf.addEventListener('click', () => {
    const v = VOELKER[2];
    Object.assign(v, { z: 4, honigraum: false });
    beuten[2].classList.add('voll');
    buehne.style.setProperty('--hub', hub(2) + 'px');
    zeige(2);
    beuten[2].focus({ preventScroll: true });
  });
  new ResizeObserver(() => mitte(aktiv, false)).observe(reihe);

  /* ---------- Durchsicht: Regeln wie in der App, Ausgabe als Befund ---------- */
  const LAGE = {
    schwarm: ['kritisch', 'Weiselzellen bestiftet.', 'Zeichen für Schwarmstimmung.'],
    verdeckelt: ['kritisch', 'Weiselzellen verdeckelt.', 'Zeichen für Schwarmstimmung.'],
    buckel: ['kritisch', 'Buckelbrut.', 'Das Volk ist vielleicht drohnenbrütig.'],
    weisellos: ['achtung', 'Königin und Stifte nicht gesehen.', 'Das Volk ist vielleicht weisellos.'],
    lueckig: ['achtung', 'Brut lückig.'],
    futter: ['achtung', 'Futter knapp.']
  };
  const form = $('d-form');
  const werte = () => Object.fromEntries(new FormData(form));
  const pruefe = d => {
    const p = [];
    if (d.weisel === 'bestiftet') p.push(LAGE.schwarm);
    if (d.weisel === 'verdeckelt') p.push(LAGE.verdeckelt);
    if (d.brut === 'buckel') p.push(LAGE.buckel);
    else if ((d.koenigin === 'nein' && d.stifte === 'nein') || (d.brut === 'keine' && d.stifte !== 'ja' && d.koenigin !== 'ja')) p.push(LAGE.weisellos);
    if (d.brut === 'lueckig') p.push(LAGE.lueckig);
    if (d.futter === 'knapp') p.push(LAGE.futter);
    return p;
  };
  const auswerten = () => {
    const p = pruefe(werte()), w = p.find(x => x[0] === 'kritisch') || p[0];
    setMarker($('d-status'), w ? w[0] : 'gut');
    setSatz($('d-satz'), w ? w.slice(1) : ['Alle Werte unauffällig.']);
    $('d-dazu').textContent = !w ? '' : p.length === 1 ? 'Die übrigen Werte sind unauffällig.' : 'Außerdem: ' + p.filter(x => x !== w).map(x => x[1]).join(' ');
  };
  form.addEventListener('change', auswerten);
  form.addEventListener('submit', e => e.preventDefault());
  auswerten();

  /* ---------- Stockkarte und Bestandsbuch ---------- */
  const karte = $('karte');
  karte.querySelectorAll('.umschalter button').forEach(b => b.addEventListener('click', () => {
    karte.dataset.ansicht = b.dataset.ansicht;
    karte.querySelectorAll('.umschalter button').forEach(x => x.setAttribute('aria-pressed', x === b));
  }));

  /* ---------- Varroa-Verlauf: Einstufung und Vergleich wie in der App ---------- */
  const MESSUNGEN = [
    ['gut', '20. Juni', ['4 Milben/Tag.', 'Unter dem Richtwert von 10.'], 'Niedrig'],
    ['kritisch', '22. Juli', ['12 Milben/Tag.', 'Über dem Richtwert von 10.'], 'Hoch'],
    ['achtung', '10. August', ['Von 12 auf 5 Milben/Tag, 58\u00a0% weniger.', 'Noch unter dem Richtwert von 10.'], 'Mittel'],
    ['gut', '15. September', ['Von 5 auf 1 Milbe/Tag, 80\u00a0% weniger.', 'Unter dem Richtwert von 5.'], 'Niedrig']
  ];
  const verlauf = document.querySelector('.verlauf');
  const messungen = [...verlauf.querySelectorAll('.messung')], linien = [...verlauf.querySelectorAll('.v-linie')];
  messungen.forEach((b, i) => b.addEventListener('click', () => {
    const [art, tag, satz, wort] = MESSUNGEN[i];
    messungen.forEach((x, n) => x.setAttribute('aria-pressed', n === i));
    linien.forEach((l, n) => l.classList.toggle('an', n === i - 1));
    setMarker($('v-status'), art, wort);
    $('v-meta').textContent = tag;
    setSatz($('v-satz'), satz);
  }));

  /* ---------- Bienenjahr: Blühzeiten und Monatstipps aus der App ---------- */
  /* Name, Beginn, Ende, Hügelhöhe (0–1), Farbton (0 hell bis 2 kräftig), Versatz der Beschriftung. Hinten zuerst. */
  const TRACHT = [
    ['Waldtracht', [6, 1], [8, 15], .94, 0, 0], ['Raps', [4, 20], [5, 25], .88, 1, 0], ['Besenheide', [8, 1], [9, 20], .6, 1, 6],
    ['Hasel', [2, 10], [3, 20], .24, 0, 0], ['Salweide', [3, 15], [4, 25], .4, 1, -14], ['Obstblüte', [4, 10], [5, 10], .58, 2, -30],
    ['Robinie', [5, 20], [6, 15], .56, 0, 0], ['Linde', [6, 15], [7, 20], .62, 2, 0], ['Efeu', [9, 1], [10, 31], .32, 0, 0]
  ];
  const MONATE = [
    ['Januar', 'Winterruhe. Fluglöcher frei halten, Stockwaage oder Gewicht prüfen, Material für die Saison vorbereiten.'],
    ['Februar', 'Totenfall am Flugloch beobachten. Bei leichten Völkern Futterteig nachlegen, Beuten nicht öffnen.'],
    ['März', 'Reinigungsflüge. An warmen Tagen (>12 °C) kurze Frühjahrsdurchsicht: Königin, Brut, Futter. Varroa-Windel einlegen.'],
    ['April', 'Volksentwicklung. Honigraum geben, Drohnenrahmen einhängen und regelmäßig ausschneiden.'],
    ['Mai', 'Schwarmzeit: Alle 7–9 Tage auf Weiselzellen kontrollieren, Ableger bilden, Frühtracht ernten.'],
    ['Juni', 'Schwarmkontrolle fortsetzen, Varroa-Gemüll prüfen (Richtwert >10 Milben/Tag). Frühjahrshonig schleudern.'],
    ['Juli', 'Sommerernte, danach sofort Varroa-Behandlung (z. B. Ameisensäure) und Auffüttern beginnen.'],
    ['August', 'Zweite Ameisensäure-Behandlung, Einfüttern auf ca. 15–20 kg Wintervorrat. Räuberei vermeiden.'],
    ['September', 'Behandlungserfolg mit Gemüllwindel kontrollieren, Fütterung abschließen, Mäusegitter anbringen.'],
    ['Oktober', 'Völker einwintern, Totenfall beobachten. Material reinigen, Wachs einschmelzen.'],
    ['November', 'Winterruhe. Nach dem ersten Frost auf Brutfreiheit achten – Vorbereitung der Restentmilbung.'],
    ['Dezember', 'Brutfreie Völker mit Oxalsäure restentmilben (Träufeln/Sprühen). Behandlung im Bestandsbuch eintragen.']
  ];
  const H = 260, x = ([m, t]) => (m - 1 + (t - 1) / 31) * 100;
  const NS = 'http://www.w3.org/2000/svg';
  const berge = $('berge'), blueten = $('blueten'), monate = $('monate');
  const pflanzen = TRACHT.map(([name, von, bis, h, ton, versatz]) => {
    const a = x(von) - 22, b = x(bis) + 22, m = (a + b) / 2, top = H - h * (H - 40), q = (b - a) / 4;
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', `M${a} ${H}C${a + q} ${H} ${m - q} ${top} ${m} ${top}S${b - q} ${H} ${b} ${H}Z`);
    p.classList.add('t' + ton);
    berge.append(p);
    const s = document.createElement('span');
    s.textContent = name;
    s.style.left = `calc(${m / 12}% + ${versatz}px)`;
    s.dataset.top = top / H;
    blueten.append(s);
    return { von: von[0], bis: bis[0], p, s };
  });
  const setzeLabels = () => pflanzen.forEach(({ s }) => { s.style.top = s.dataset.top * berge.clientHeight + 'px'; });
  const bergeRO = new ResizeObserver(setzeLabels);
  bergeRO.observe(berge);

  MONATE.forEach(([name], i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', name);
    const s = document.createElement('span');
    s.textContent = name.slice(0, 3);
    b.append(s);
    b.addEventListener('click', () => monat(i, true));
    monate.append(b);
  });
  const landschaft = document.querySelector('.landschaft');
  function monat(i, weich) {
    $('m-name').textContent = MONATE[i][0];
    $('m-tipp').textContent = MONATE[i][1];
    [...monate.children].forEach((b, n) => b.setAttribute('aria-pressed', n === i));
    pflanzen.forEach(({ von, bis, p, s }) => {
      const an = i + 1 >= von && i + 1 <= bis;
      p.classList.toggle('an', an);
      s.classList.toggle('an', an);
    });
    if (landschaft.scrollWidth > landschaft.clientWidth) {
      const b = monate.children[i];
      landschaft.scrollTo({ left: b.offsetLeft + b.offsetWidth / 2 - landschaft.clientWidth / 2, behavior: weich && !ruhig.matches ? 'smooth' : 'auto' });
    }
  }
  monat(4, false);

  /* ---------- Honigsorten ---------- */
  const SORTEN = {
    raps: ['Rapshonig', 'L2026-01', '03.06.2028', '22,50 €'],
    linde: ['Lindenhonig', 'L2026-03', '25.07.2028', '25,50 €'],
    sommer: ['Sommertracht', 'L2026-02', '21.07.2028', '24,00 €'],
    wald: ['Waldhonig', 'L2026-04', '14.08.2028', '27,00 €']
  };
  const regal = document.querySelector('.regal');
  const sorten = [...document.querySelectorAll('.sorten button')];
  sorten.forEach(b => b.addEventListener('click', () => {
    const [name, los, mhd, summe] = SORTEN[b.dataset.sorte];
    regal.dataset.sorte = b.dataset.sorte;
    $('e-sorte').textContent = name;
    $('e-los').textContent = los;
    $('e-mhd').textContent = mhd;
    $('q-sorte').textContent = name;
    $('q-summe').textContent = summe;
    sorten.forEach(s => s.setAttribute('aria-pressed', s === b));
  }));
}
