/* Zargo – Begrüßungskarte (Kombi 3 + 2)
   Reines JavaScript, kein Framework. Alle Texte per textContent (kein innerHTML mit Nutzerdaten).

   renderGreetingCard(container, data, options)

   data = {
     name: "Alex",                 // optional; ohne Namen nur "Guten Tag"
     now: new Date(),               // optional, für Tests
     honeyKg: 97.5,                 // Summe aller Ernten im aktuellen Jahr
     colonies: [                    // aktive Völker (Reihenfolge wie in der Liste)
       { name: "Volk 1", queenYear: 2026 },
       { name: "Volk 2", queenYear: null }  // unbekannt → neutrale Zelle
     ],
     treatments: 3,                 // Behandlungen im aktuellen Jahr (Bestandsbuch)
     weather: { tempC: 2, place: "Garten" } | null,   // aus dem Open-Meteo-Modul; null = ausblenden
     seasonTip: { title: "Winterruhe", text: "Brutfreie Völker jetzt restentmilben, sonst Ruhe lassen." } | null
   }
   options = { variant: "comb" (Standard, Wabe) | "gem" (Juwel), href: "#/jahr", assetBase: "assets/" }
*/
(function (global) {
  'use strict';

  const QUEEN = { 1: '#F4F1EA', 6: '#F4F1EA', 2: '#F2C230', 7: '#F2C230', 3: '#D23C32', 8: '#D23C32', 4: '#3E9A4E', 9: '#3E9A4E', 5: '#2F6FC4', 0: '#2F6FC4' };
  const QUEEN_NAME = { 1: 'Weiß', 6: 'Weiß', 2: 'Gelb', 7: 'Gelb', 3: 'Rot', 8: 'Rot', 4: 'Grün', 9: 'Grün', 5: 'Blau', 0: 'Blau' };
  const MAX_CELLS = 6;
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function greeting(d) {
    const h = d.getHours();
    if (h < 5) return 'Gute Nacht';
    if (h < 11) return 'Guten Morgen';
    if (h < 18) return 'Guten Tag';
    return 'Guten Abend';
  }
  const fmtDate = new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
  const fmtKg = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 0, maximumFractionDigits: 1 });

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function svgEl(tag, attrs) {
    const n = document.createElementNS(SVG_NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  function icon(paths, size) {
    const s = svgEl('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' });
    paths.forEach((d) => s.appendChild(svgEl('path', { d })));
    return s;
  }
  const ICON_CLOUD = ['M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z'];
  const ICON_SNOW = ['M2 12h20', 'M12 2v20', 'm20 16-4-4 4-4', 'm4 8 4 4-4 4', 'm16 4-4 4-4-4', 'm8 20 4-4 4 4'];
  const ICON_SUN = ['M12 2v2', 'M12 20v2', 'm4.93 4.93 1.41 1.41', 'm17.66 17.66 1.41 1.41', 'M2 12h2', 'M20 12h2', 'm6.34 17.66-1.41 1.41', 'm19.07 4.93-1.41 1.41', 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z'];

  function cell(colony) {
    const y = colony && colony.queenYear;
    const digit = (y || y === 0) ? Math.abs(y) % 10 : null;
    // optional: queenColor/queenColorName überschreiben die Jahresfarbe (z. B. abweichend gezeichnete Königin)
    const qc = colony.queenColor || (digit != null ? QUEEN[digit] : null);
    const qn = colony.queenColorName || (digit != null ? QUEEN_NAME[digit] : '');
    const label = (colony.name || 'Volk') + (qc ? ', Königin' + (y ? ' ' + y : '') + (qn ? ' (' + qn + ')' : '') : ', Königin unbekannt');
    const s = svgEl('svg', { width: 22, height: 25, viewBox: '0 0 22 25', role: 'img', 'aria-label': label });
    s.appendChild(svgEl('path', { class: 'cell', d: 'M11 1.5 L20 6.7 L20 17.3 L11 22.5 L2 17.3 L2 6.7 Z', 'stroke-width': 1 }));
    if (qc) s.appendChild(svgEl('circle', { class: 'queen', cx: 11, cy: 12, r: 4, fill: qc, 'stroke-width': 1 }));
    return s;
  }

  function renderGreetingCard(container, data, options) {
    data = data || {}; options = options || {};
    const now = data.now || new Date();
    const year = now.getFullYear();
    const base = options.assetBase || 'assets/';
    const variant = options.variant === 'gem' ? 'gem' : 'comb'; // Standard: Wabe (B)

    const card = el(options.href ? 'a' : 'section', 'z-greet' + (variant === 'comb' ? ' z-greet--comb' : ''));
    if (options.href) { card.href = options.href; card.setAttribute('aria-label', 'Jahresübersicht ' + year + ' öffnen'); }
    else card.setAttribute('aria-label', 'Übersicht');

    // Bild + Leuchten (dekorativ)
    card.appendChild(el('div', 'z-greet__glow'));
    const img = el('img', 'z-greet__art');
    img.src = base + (variant === 'comb' ? 'honey-comb.webp' : 'honey-gem.webp');
    img.alt = ''; img.decoding = 'async'; img.width = 360; img.height = variant === 'comb' ? 299 : 215;
    card.appendChild(img);

    // Kopf: Gruß, Datum, Wetter
    const head = el('div', 'z-greet__head');
    const hello = el('div');
    hello.appendChild(el('h2', 'z-greet__hello', greeting(now) + (data.name ? ', ' + data.name : '')));
    hello.appendChild(el('span', 'z-greet__date', fmtDate.format(now)));
    head.appendChild(hello);
    const w = el('div', 'z-greet__weather');
    if (data.weather && typeof data.weather.tempC === 'number') {
      w.appendChild(icon(data.weather.tempC >= 15 ? ICON_SUN : ICON_CLOUD, 15));
      w.appendChild(el('b', null, Math.round(data.weather.tempC) + '°'));
      if (data.weather.place) w.appendChild(document.createTextNode(' ' + data.weather.place));
    } else w.hidden = true;
    head.appendChild(w);
    card.appendChild(head);

    // Held: Honigmenge
    const hero = el('div', 'z-greet__hero');
    const kg = Number(data.honeyKg) || 0;
    if (kg > 0) {
      const amt = el('span', 'z-greet__amount', fmtKg.format(kg));
      amt.appendChild(el('span', 'z-greet__unit', 'kg'));
      hero.appendChild(amt);
      hero.appendChild(el('span', 'z-greet__amount-label', 'Honig geerntet in ' + year));
    } else {
      card.classList.add('z-greet--empty');
      hero.appendChild(el('span', 'z-greet__amount', 'Noch keine Ernte'));
      hero.appendChild(el('span', 'z-greet__amount-label', 'Die erste Ernte ' + year + ' erscheint hier.'));
    }
    card.appendChild(hero);

    // Saisontipp
    const tip = el('div', 'z-greet__tip');
    if (data.seasonTip && (data.seasonTip.title || data.seasonTip.text)) {
      tip.appendChild(icon(ICON_SNOW, 18));
      const t = el('span');
      if (data.seasonTip.title) { t.appendChild(el('b', null, data.seasonTip.title + '.')); t.appendChild(document.createTextNode(' ')); }
      t.appendChild(document.createTextNode(data.seasonTip.text || ''));
      tip.appendChild(t);
    } else tip.hidden = true;
    card.appendChild(tip);

    // Fuß: Völker als Waben + Behandlungen
    const foot = el('div', 'z-greet__foot');
    const col = el('div', 'z-greet__colonies');
    const cells = el('div', 'z-greet__cells');
    const list = Array.isArray(data.colonies) ? data.colonies : [];
    list.slice(0, MAX_CELLS).forEach((c) => cells.appendChild(cell(c)));
    if (list.length > MAX_CELLS) cells.appendChild(el('span', 'z-greet__more', '+' + (list.length - MAX_CELLS)));
    col.appendChild(cells);
    const cnt = el('span'); cnt.appendChild(el('b', null, String(list.length))); cnt.appendChild(document.createTextNode(' ')); cnt.appendChild(el('span', null, list.length === 1 ? 'Volk' : 'Völker'));
    col.appendChild(cnt);
    foot.appendChild(col);
    const tr = Number(data.treatments) || 0;
    const trEl = el('span'); trEl.appendChild(el('b', null, String(tr))); trEl.appendChild(document.createTextNode(' ')); trEl.appendChild(el('span', null, tr === 1 ? 'Behandlung' : 'Behandlungen'));
    foot.appendChild(trEl);
    card.appendChild(foot);

    container.replaceChildren(card);
    return card;
  }

  global.renderGreetingCard = renderGreetingCard;
})(typeof window !== 'undefined' ? window : globalThis);
