/* Zargo – Begrüßung mit dem eigenen Bienenstand
   Reines JavaScript, kein Framework. Alle Texte per textContent (kein innerHTML mit Nutzerdaten).

   renderGreetingCard(container, data, options)

   data = {
     name: "Alex",                  // optional; ohne Namen nur "Guten Tag"
     now: new Date(),               // optional, für Tests
     honeyKg: 97.5,                 // Summe aller Ernten im aktuellen Jahr
     treatments: 3,                 // Behandlungen im aktuellen Jahr (Bestandsbuch)
     colonies: [                    // aktive Völker, Reihenfolge wie in der Liste
       { name: "Volk 1", href: "#/volk/1", level: "warn", boxes: 3 }  // level: '', 'ok', 'info', 'warn', 'bad'; boxes: Zargen 1–6
     ],
     message: { strong: "Bei 2 Völkern lohnt ein Blick.", text: "Volk 1 und Volk 3." } | null,
     weather: { tempC: 2, place: "Garten" } | null,   // null = ausblenden
     seasonTip: { title: "Winterruhe", text: "Brutfreie Völker jetzt restentmilben." } | null
   }
   options = { href: "#/rueckblick" }   // Ziel der Jahreszahlen

   Die Beuten nutzen die Zeichnung aus index.html (#b-boden, #b-zarge-a, #b-zarge-b, #b-flugloch, #b-deckel, #b-schatten).
*/
(function (global) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const LEVEL = { ok: 'gut', warn: 'Achtung', bad: 'kritisch' };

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

  const top = (n) => -276 + (3 - n) * 54;
  const frame = (max, cls) => svgEl('svg', { class: cls, viewBox: '-164 ' + top(max) + ' 328 ' + (106 - top(max)), 'aria-hidden': 'true' });
  // Der Schatten liegt als eigenes Bild hinter allen Beuten, sonst fällt er beim Antippen über die Nachbarn.
  function shadow(max) {
    const s = frame(max, 'z-greet__shadow');
    s.appendChild(svgEl('use', { href: '#b-schatten' }));
    return s;
  }
  function hive(n, max) {
    const s = frame(max, 'z-greet__box');
    const use = (id, y) => s.appendChild(svgEl('use', { href: '#b-' + id, y: y || 0 }));
    use('boden');
    for (let i = 0; i < n; i++) { use(i % 2 ? 'zarge-b' : 'zarge-a', -54 * i); if (!i) use('flugloch'); }
    use('deckel', (3 - n) * 54);
    return s;
  }

  function stage(list) {
    const box = el('div', 'z-greet__stage');
    const hills = svgEl('svg', { class: 'z-greet__hills', viewBox: '0 0 1440 300', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    hills.appendChild(svgEl('path', { d: 'M0 210C180 120 380 96 610 158S1010 250 1180 176 1390 104 1440 112V300H0Z', fill: 'var(--huegel-1)' }));
    hills.appendChild(svgEl('path', { d: 'M0 262C210 206 420 214 640 246S1080 286 1440 206V300H0Z', fill: 'var(--huegel-2)' }));
    box.appendChild(hills);
    const row = el('div', 'z-greet__row' + (list.length > 4 ? ' many' : ''));
    row.tabIndex = -1;
    const max = Math.max(3, ...list.map((c) => c.boxes || 2));
    list.forEach((c) => {
      const a = el(c.href ? 'a' : 'span', 'z-greet__hive');
      if (c.href) a.href = c.href;
      if (LEVEL[c.level]) a.setAttribute('aria-label', c.name + ', ' + LEVEL[c.level]);
      a.appendChild(shadow(max));
      a.appendChild(hive(c.boxes || 2, max));
      const nm = el('span', 'z-greet__name');
      if (LEVEL[c.level]) nm.appendChild(el('i', 'z-greet__dot ' + c.level));
      nm.appendChild(el('span', null, String(c.name).replace(/\s*[„“"][^„“"]*[“”"]\s*$/, '') || c.name));
      a.appendChild(nm);
      row.appendChild(a);
    });
    box.appendChild(row);
    return box;
  }

  function fact(value, unit, label) {
    const d = el('span', 'z-greet__fact');
    const b = el('b', null, value);
    if (unit) b.appendChild(el('small', null, unit));
    d.appendChild(b);
    d.appendChild(el('span', null, label));
    return d;
  }

  function renderGreetingCard(container, data, options) {
    data = data || {}; options = options || {};
    const now = data.now || new Date();
    const year = now.getFullYear();
    const list = Array.isArray(data.colonies) ? data.colonies : [];
    const old = container.querySelector('.z-greet__row');
    const scroll = old ? old.scrollLeft : 0;

    const card = el('section', 'z-greet');
    card.setAttribute('aria-label', 'Übersicht');

    // Kopf: Gruß, Datum, Wetter
    const head = el('div', 'z-greet__head');
    const hello = el('div');
    hello.appendChild(el('h1', 'z-greet__hello', greeting(now) + (data.name ? ', ' + data.name : '')));
    const date = el('p', 'z-greet__date', fmtDate.format(now));
    hello.appendChild(date);
    head.appendChild(hello);
    if (data.weather && typeof data.weather.tempC === 'number') {
      const w = el('div', 'z-greet__weather');
      w.appendChild(icon(data.weather.tempC >= 15 ? ICON_SUN : ICON_CLOUD, 16));
      w.appendChild(el('b', null, Math.round(data.weather.tempC) + '°'));
      if (data.weather.place) w.appendChild(el('span', null, data.weather.place));
      head.appendChild(w);
    }
    card.appendChild(head);

    if (list.length) {
      card.appendChild(stage(list));

      // Auf dem Boden: der Satz zum Stand und das Jahr in Zahlen
      const ground = el('div', 'z-greet__ground');
      if (data.message) {
        const p = el('p', 'satz');
        p.appendChild(el('b', null, data.message.strong));
        if (data.message.text) p.appendChild(document.createTextNode(' ' + data.message.text));
        ground.appendChild(p);
      }
      const facts = el(options.href ? 'a' : 'div', 'z-greet__facts');
      if (options.href) facts.href = options.href;
      const kg = Number(data.honeyKg) || 0;
      const tr = Number(data.treatments) || 0;
      facts.appendChild(fact(fmtKg.format(kg), 'kg', 'Honig ' + year));
      facts.appendChild(fact(String(list.length), '', list.length === 1 ? 'Volk' : 'Völker'));
      facts.appendChild(fact(String(tr), '', tr === 1 ? 'Behandlung' : 'Behandlungen'));
      if (options.href) facts.appendChild(icon(['m9 18 6-6-6-6'], 18));
      ground.appendChild(facts);
      card.appendChild(ground);
    }

    // Saisontipp
    if (data.seasonTip && (data.seasonTip.title || data.seasonTip.text)) {
      const tip = el('div', 'z-greet__tip');
      const m = now.getMonth();
      tip.appendChild(icon(m >= 10 || m <= 1 ? ICON_SNOW : ICON_SUN, 20));
      const t = el('p');
      if (data.seasonTip.title) { t.appendChild(el('b', null, data.seasonTip.title + '.')); t.appendChild(document.createTextNode(' ')); }
      t.appendChild(document.createTextNode(data.seasonTip.text || ''));
      tip.appendChild(t);
      card.appendChild(tip);
    }

    container.replaceChildren(card);
    const row = card.querySelector('.z-greet__row');
    if (row) row.scrollLeft = scroll;
    return card;
  }

  global.renderGreetingCard = renderGreetingCard;
})(typeof window !== 'undefined' ? window : globalThis);
