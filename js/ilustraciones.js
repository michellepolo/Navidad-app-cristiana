/*
 * Camino a Belén — ilustraciones en SVG.
 * Estilo: figuras de madera pintadas (tipo "peg doll"), noche azul, luz dorada.
 * Las mismas piezas sirven en color (app) y en línea (páginas para colorear):
 * la clase .lineart convierte cualquier escena en dibujo para colorear.
 */
window.CB = window.CB || {};

(function () {
  const P = {
    noche: '#14204a', noche2: '#1c2c5e', profunda: '#0c1533',
    crema: '#f6ecd6', crema2: '#eadbb8', papel: '#fbf5e6',
    oro: '#e3ad45', oro2: '#f3d48a', oroOsc: '#b5832a',
    oliva: '#6e7a3a', oliva2: '#8f9b55', olivaOsc: '#4a5429',
    muro: '#dccaa0', muroSombra: '#b9a57c', muroNoche: '#bfae8a',
    madera: '#8f6440', maderaOsc: '#5f4129',
    piel: ['#f0c6a2', '#dba47c', '#b67855', '#8a5638'],
    mejilla: '#e58f86', tinta: '#2b2540', lana: '#f6eedd', ovejaCara: '#3a3346',
    maria: '#5f80bd', mariaVelo: '#a9bde0', jose: '#8c6a48', joseVelo: '#c99a5b',
    eli: '#7b8746', eliVelo: '#cfc6b4', zac: '#efe6d3', zacAzul: '#5f80bd',
    pastor1: '#9b7b54', pastor2: '#6e7a3a', angel: '#fdf6e2', angelPelo: '#e9c37c'
  };
  CB.P = P;

  const f = (n) => Math.round(n * 10) / 10;

  function rng(seed) {
    let s = seed | 0;
    return function () {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  CB.rng = rng;

  function estrellaD(cx, cy, R, r, n) {
    n = n || 5;
    let d = '';
    for (let i = 0; i < n * 2; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / n;
      const rad = i % 2 ? r : R;
      d += (i ? 'L' : 'M') + f(cx + Math.cos(a) * rad) + ',' + f(cy + Math.sin(a) * rad);
    }
    return d + 'Z';
  }
  CB.estrellaD = estrellaD;

  function destelloD(cx, cy, s) {
    const k = s * 0.16;
    return `M${f(cx)},${f(cy - s)}Q${f(cx + k)},${f(cy - k)} ${f(cx + s)},${f(cy)}Q${f(cx + k)},${f(cy + k)} ${f(cx)},${f(cy + s)}Q${f(cx - k)},${f(cy + k)} ${f(cx - s)},${f(cy)}Q${f(cx - k)},${f(cy - k)} ${f(cx)},${f(cy - s)}Z`;
  }
  CB.destelloD = destelloD;

  function corazonD(cx, cy, s) {
    return `M${f(cx)},${f(cy + s * 0.9)}C${f(cx - s * 1.3)},${f(cy + s * 0.1)} ${f(cx - s * 1.1)},${f(cy - s * 1.05)} ${f(cx - s * 0.45)},${f(cy - s * 0.95)}C${f(cx - s * 0.15)},${f(cy - s * 0.9)} ${f(cx)},${f(cy - s * 0.65)} ${f(cx)},${f(cy - s * 0.5)}C${f(cx)},${f(cy - s * 0.65)} ${f(cx + s * 0.15)},${f(cy - s * 0.9)} ${f(cx + s * 0.45)},${f(cy - s * 0.95)}C${f(cx + s * 1.1)},${f(cy - s * 1.05)} ${f(cx + s * 1.3)},${f(cy + s * 0.1)} ${f(cx)},${f(cy + s * 0.9)}Z`;
  }
  CB.corazonD = corazonD;

  /* Línea ondulada de colinas que se cierra hacia abajo. */
  function onda(W, H, y, amp, seed, segs) {
    segs = segs || 6;
    const R = rng(seed);
    const pts = [];
    for (let i = 0; i <= segs; i++) pts.push([(i * W) / segs, y + (R() * 2 - 1) * amp]);
    let d = `M0,${H}L0,${f(pts[0][1])}`;
    for (let i = 1; i < segs; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      d += `Q${f(pts[i][0])},${f(pts[i][1])} ${f(mx)},${f(my)}`;
    }
    d += `L${W},${f(pts[segs][1])}L${W},${H}Z`;
    return d;
  }

  /* ---------- Piezas ---------- */

  function estrellasCielo(seed, n, W, H) {
    const R = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = f(R() * W), y = f(R() * H), r = 0.5 + R() * 1.3, o = f(0.35 + R() * 0.6);
      if (R() < 0.16) s += `<path d="${destelloD(x, y, 3 + R() * 3)}" fill="${P.crema}" opacity="${o}"/>`;
      else s += `<circle class="puntito" cx="${x}" cy="${y}" r="${f(r)}" fill="${P.crema}" opacity="${o}"/>`;
    }
    return s;
  }

  function luna(x, y, r) {
    return `<circle class="brillo" cx="${x}" cy="${y}" r="${r * 2.6}" fill="url(#g-halo-suave)"/>` +
      `<path d="M${x},${y - r}A${r},${r} 0 1,0 ${x},${y + r}A${f(r * 0.72)},${r} 0 1,1 ${x},${y - r}Z" fill="${P.crema}"/>`;
  }

  function halo(x, y, r, tipo) {
    return `<circle class="brillo" cx="${x}" cy="${y}" r="${r}" fill="url(#${tipo || 'g-halo'})"/>`;
  }

  function cielo(seed, o) {
    o = o || {};
    let s = `<rect class="fondo" width="360" height="220" fill="url(#g-cielo)"/>`;
    s += estrellasCielo(seed, o.n || 26, 360, o.h || 130);
    if (o.luna) s += luna(o.luna[0], o.luna[1], o.luna[2] || 12);
    return s;
  }

  function alba(seed) {
    return `<rect class="fondo" width="360" height="220" fill="url(#g-alba)"/>` + estrellasCielo(seed, 8, 360, 50);
  }

  function interior(o) {
    o = o || {};
    let s = `<rect class="fondo" width="360" height="220" fill="url(#g-interior)"/>`;
    const wx = o.ventana == null ? 280 : o.ventana;
    if (wx !== false) {
      s += `<path d="M${wx - 26},150L${wx - 26},70A26,26 0 0,1 ${wx + 26},70L${wx + 26},150Z" fill="${P.muroSombra}" opacity=".55"/>`;
      s += `<path d="M${wx - 20},146L${wx - 20},72A20,20 0 0,1 ${wx + 20},72L${wx + 20},146Z" fill="url(#g-cielo)"/>`;
      s += `<path d="${destelloD(wx + 4, 84, 6)}" fill="${P.oro2}"/>`;
      s += `<circle class="puntito" cx="${wx - 9}" cy="104" r="1" fill="${P.crema}"/><circle class="puntito" cx="${wx + 11}" cy="118" r="1.2" fill="${P.crema}"/>`;
    }
    s += `<path d="M0,176Q180,168 360,176L360,220L0,220Z" fill="#5a3f2e"/>`;
    s += `<path d="M0,176Q180,168 360,176" fill="none" stroke="${P.oroOsc}" stroke-opacity=".35" stroke-width="2"/>`;
    return s;
  }

  function campo(y, seed, dia) {
    const c1 = dia ? P.oliva2 : '#2f4a43';
    const c2 = dia ? P.oliva : '#3b5436';
    return `<path d="${onda(360, 220, y, 9, seed)}" fill="${c1}"/><path d="${onda(360, 220, y + 24, 7, seed + 7)}" fill="${c2}"/>`;
  }

  function alas() {
    const ala = 'M-9,-57C-26,-76 -52,-68 -47,-38C-43,-43 -38,-43 -34.5,-38.5C-31.5,-45 -25.5,-45 -22.5,-40.5C-20,-47.5 -14,-49.5 -9,-46Z';
    return `<path d="${ala}" fill="#fff7e3"/><path d="${ala}" transform="scale(-1 1)" fill="#fff7e3"/>` +
      `<path d="M-14,-58C-24,-62 -34,-58 -40,-48M14,-58C24,-62 34,-58 40,-48" fill="none" stroke="${P.oro}" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round"/>`;
  }

  function brazos(tipo, manto, piel) {
    const pliegue = (d) => `<path d="${d}" fill="none" stroke="#141030" stroke-opacity=".22" stroke-width="1.8" stroke-linecap="round"/>`;
    switch (tipo) {
      case 'arriba':
        return `<path d="M-12,-53C-16,-58 -19,-63 -21,-68L-15.5,-71C-13.5,-66 -10.5,-61 -6.5,-56Z" fill="${manto}"/>` +
          `<path d="M12,-53C16,-58 19,-63 21,-68L15.5,-71C13.5,-66 10.5,-61 6.5,-56Z" fill="${manto}"/>` +
          `<circle cx="-19.5" cy="-72.5" r="4.2" fill="${piel}"/><circle cx="19.5" cy="-72.5" r="4.2" fill="${piel}"/>`;
      case 'senal':
        return pliegue('M-12.5,-50Q-10,-38 -3.5,-37.5') +
          `<path d="M11,-53C15,-57 18,-60 20,-64L25,-61C22,-56 18,-52 13,-48Z" fill="${manto}"/>` +
          `<circle cx="-1" cy="-38.5" r="4.4" fill="${piel}"/><circle cx="23.5" cy="-65" r="4.2" fill="${piel}"/>`;
      case 'adelante':
        return pliegue('M-12.5,-50Q-10,-38 -3.5,-37.5') +
          `<path d="M8,-52C14,-49 18,-47 22,-45L20,-39.5C15,-41 10,-43 5,-46Z" fill="${manto}"/>` +
          `<circle cx="-1" cy="-38.5" r="4.4" fill="${piel}"/><circle cx="23.5" cy="-42" r="4.2" fill="${piel}"/>`;
      case 'bebe':
        return `<ellipse cx="2" cy="-40" rx="12" ry="6.8" transform="rotate(-12 2 -40)" fill="${P.lana}"/>` +
          `<path d="M-4,-44Q2,-37 9,-41" fill="none" stroke="#c9b893" stroke-width="1.2"/>` +
          `<circle cx="-8.5" cy="-43" r="5.2" fill="${piel}"/>` +
          `<path d="M-10.5,-43.5q1.2,1.1 2.4,0" fill="none" stroke="${P.tinta}" stroke-width="1" stroke-linecap="round"/>` +
          `<circle cx="-12" cy="-37" r="4" fill="${piel}"/><circle cx="12" cy="-37.5" r="4" fill="${piel}"/>`;
      case 'baculo':
        return pliegue('M-12.5,-50Q-10,-38 -3.5,-37.5') +
          `<path d="M18,1L18,-84C18,-97 31,-97 31,-87" fill="none" stroke="${P.madera}" stroke-width="3.2" stroke-linecap="round"/>` +
          `<path d="M9,-52C13,-50 15,-48 17,-46L15,-41C12,-43 9,-45 6,-47Z" fill="${manto}"/>` +
          `<circle cx="-1" cy="-38.5" r="4.4" fill="${piel}"/><circle cx="17.5" cy="-44" r="4.3" fill="${piel}"/>`;
      default:
        return pliegue('M-12.5,-50Q-10,-38 -3.5,-37.5') + pliegue('M12.5,-50Q10,-38 3.5,-37.5') +
          `<circle cx="0" cy="-38.5" r="4.6" fill="${piel}"/>`;
    }
  }

  /* Figura de madera pintada. y = pies. */
  function persona(o) {
    const s = o.s || 1, fl = o.flip ? -1 : 1;
    const piel = P.piel[o.piel || 0];
    const manto = o.manto || P.crema;
    let g = `<g transform="translate(${o.x} ${o.y}) scale(${fl * s} ${s})">`;
    if (!o.sinSombra) g += `<ellipse class="sombra" cx="0" cy="1" rx="24" ry="4" fill="#000" opacity=".2"/>`;
    if (o.alas) g += alas();
    if (o.velo) g += `<path d="M-17,-50C-21,-62 -19,-89 0,-90C19,-89 21,-62 17,-50C10,-55 -10,-55 -17,-50Z" fill="${o.velo}"/>`;
    g += `<path d="M-22,0C-22,-18 -17,-46 -12,-54C-7,-60 7,-60 12,-54C17,-46 22,-18 22,0Q0,4 -22,0Z" fill="${manto}"/>`;
    if (o.ropa) g += `<path d="M-6,-53C-7,-32 -9,-14 -10,0.6Q0,2.6 10,0.6C9,-14 7,-32 6,-53Z" fill="${o.ropa}"/>`;
    g += `<path class="sombra" d="M2,-58C8,-58 12,-54 12,-54C17,-46 22,-18 22,0Q12,2.6 6,2.4C10,-20 9,-44 2,-58Z" fill="#141030" opacity=".14"/>`;
    if (o.cinto) g += `<path d="M-15.6,-30Q0,-26 15.6,-30L16,-25.6Q0,-21.6 -16,-25.6Z" fill="${o.cinto}"/>`;
    g += `<circle cx="0" cy="-70" r="12" fill="${piel}"/>`;
    if (o.velo) g += `<path d="M-12.6,-72C-12.5,-86 12.5,-86 12.6,-72C8,-79 -8,-79 -12.6,-72Z" fill="${o.velo}"/>`;
    if (o.banda) g += `<path d="M-12.4,-75.5Q0,-81 12.4,-75.5L12.1,-72.6Q0,-77.8 -12.1,-72.6Z" fill="${o.banda}"/>`;
    if (o.ojos === 'abiertos') {
      g += `<circle class="tinta" cx="-4.6" cy="-69" r="1.5" fill="${P.tinta}"/><circle class="tinta" cx="4.6" cy="-69" r="1.5" fill="${P.tinta}"/>`;
    } else {
      g += `<path d="M-7,-69.5q2.4,2.3 4.8,0M2.2,-69.5q2.4,2.3 4.8,0" fill="none" stroke="${P.tinta}" stroke-width="1.3" stroke-linecap="round"/>`;
    }
    g += `<circle class="mejilla" cx="-7.6" cy="-64.8" r="2.4" fill="${P.mejilla}" opacity=".55"/><circle class="mejilla" cx="7.6" cy="-64.8" r="2.4" fill="${P.mejilla}" opacity=".55"/>`;
    if (o.barba) {
      g += `<path d="M-11.4,-68C-11,-56 -5,-53 0,-53C5,-53 11,-56 11.4,-68C8,-62.5 4,-61.5 0,-61.5C-4,-61.5 -8,-62.5 -11.4,-68Z" fill="${o.barba}"/>`;
    } else {
      g += `<path d="M-2.4,-64q2.4,2 4.8,0" fill="none" stroke="${P.tinta}" stroke-width="1.1" stroke-linecap="round"/>`;
    }
    g += brazos(o.brazos, manto, piel);
    return g + '</g>';
  }

  const gente = {
    maria: (x, y, s, extra) => persona(Object.assign({ x, y, s, manto: P.maria, ropa: P.crema, velo: P.mariaVelo, piel: 1 }, extra)),
    jose: (x, y, s, extra) => persona(Object.assign({ x, y, s, manto: P.jose, ropa: '#b89466', velo: P.joseVelo, banda: P.maderaOsc, barba: '#5b3d27', piel: 2, cinto: P.maderaOsc }, extra)),
    elisabet: (x, y, s, extra) => persona(Object.assign({ x, y, s, manto: P.eli, ropa: P.crema2, velo: P.eliVelo, piel: 1 }, extra)),
    zacarias: (x, y, s, extra) => persona(Object.assign({ x, y, s, manto: P.zac, ropa: P.zacAzul, velo: '#e6dcc6', banda: P.zacAzul, barba: '#e4ddd0', piel: 1 }, extra)),
    pastor: (x, y, s, extra) => persona(Object.assign({ x, y, s, manto: P.pastor1, ropa: P.crema2, velo: '#d9c39a', banda: P.olivaOsc, barba: '#3b2a1e', piel: 3, brazos: 'baculo', cinto: P.olivaOsc }, extra)),
    pastora: (x, y, s, extra) => persona(Object.assign({ x, y, s, manto: P.pastor2, ropa: '#d9c39a', velo: '#c46b4b', piel: 2, brazos: 'baculo' }, extra)),
    angel: (x, y, s, extra) => halo(x, y - 46 * s, 70 * s) + persona(Object.assign({ x, y, s, manto: P.angel, ropa: P.oro2, velo: P.angelPelo, piel: 0, alas: true, sinSombra: true }, extra))
  };
  CB.gente = gente;

  function oveja(x, y, s, flip) {
    s = s || 1;
    const k = flip ? -1 : 1;
    return `<g transform="translate(${x} ${y}) scale(${k * s} ${s})">` +
      `<ellipse class="sombra" cx="0" cy="1" rx="16" ry="3" fill="#000" opacity=".18"/>` +
      `<path d="M-9,-6L-9,0M-4,-6L-4,0M4,-6L4,0M9,-6L9,0" fill="none" stroke="${P.ovejaCara}" stroke-width="2.6" stroke-linecap="round"/>` +
      `<circle cx="-8" cy="-12" r="7" fill="${P.lana}"/><circle cx="8" cy="-12" r="7" fill="${P.lana}"/>` +
      `<circle cx="-4" cy="-18" r="7" fill="${P.lana}"/><circle cx="5" cy="-18" r="7" fill="${P.lana}"/><circle cx="0" cy="-12" r="8.5" fill="${P.lana}"/>` +
      `<ellipse cx="14" cy="-15" rx="5.4" ry="6.4" fill="${P.ovejaCara}"/>` +
      `<ellipse cx="10.5" cy="-19.5" rx="3.2" ry="1.6" transform="rotate(-25 10.5 -19.5)" fill="${P.ovejaCara}"/>` +
      `<circle cx="14" cy="-21" r="3.2" fill="${P.lana}"/>` +
      `<path d="M13.5,-15q1.3,1.2 2.6,0" fill="none" stroke="${P.lana}" stroke-width="1" stroke-linecap="round"/>` +
      `</g>`;
  }
  CB.oveja = oveja;

  function bebe(x, y, s) {
    s = s || 1;
    return `<g transform="translate(${x} ${y}) scale(${s})">` +
      `<ellipse cx="3" cy="0" rx="17" ry="8.5" fill="${P.lana}"/>` +
      `<path d="M-6,-6Q-1,2 -6,8M2,-8Q7,0 2,8.5M10,-7Q15,0 10,7" fill="none" stroke="#cdbb95" stroke-width="1.3"/>` +
      `<circle cx="-13" cy="-1" r="7" fill="${P.piel[1]}"/>` +
      `<path d="M-16.5,-1.5q1.4,1.3 2.8,0M-12.5,-1.5q1.4,1.3 2.8,0" fill="none" stroke="${P.tinta}" stroke-width="1" stroke-linecap="round"/>` +
      `<circle class="mejilla" cx="-11" cy="2" r="1.6" fill="${P.mejilla}" opacity=".6"/>` +
      `</g>`;
  }

  function pesebre(x, y, s, conBebe) {
    s = s || 1;
    const R = rng(7);
    let paja = '';
    for (let i = 0; i < 16; i++) {
      const px = -30 + i * 4 + R() * 2, a = (R() - 0.5) * 1.4, l = 5 + R() * 5;
      paja += `M${f(px)},-28l${f(Math.sin(a) * l)},${f(-Math.cos(a) * l)}`;
    }
    return `<g transform="translate(${x} ${y}) scale(${s})">` +
      (conBebe ? halo(0, -34, 62) : '') +
      `<ellipse class="sombra" cx="0" cy="1" rx="34" ry="4" fill="#000" opacity=".2"/>` +
      `<path d="M-27,-18L-17,0M-17,-18L-27,0M27,-18L17,0M17,-18L27,0" fill="none" stroke="${P.maderaOsc}" stroke-width="3.4" stroke-linecap="round"/>` +
      `<path d="M-31,-29L31,-29L24,-12L-24,-12Z" fill="${P.madera}"/>` +
      `<path d="M-29,-23.5L29,-23.5M-26.5,-17.5L26.5,-17.5" fill="none" stroke="${P.maderaOsc}" stroke-opacity=".6" stroke-width="1.2"/>` +
      `<path d="${paja}" fill="none" stroke="${P.oro}" stroke-width="1.6" stroke-linecap="round"/>` +
      (conBebe ? bebe(1, -33, 1) : '') +
      `</g>`;
  }

  function casa(x, y, w, h, o) {
    o = o || {};
    const muro = o.muro || P.muro;
    let s = `<g>`;
    s += `<rect x="${f(x - w / 2)}" y="${f(y - h)}" width="${w}" height="${h}" rx="3" fill="${muro}"/>`;
    s += `<rect class="sombra" x="${f(x + w / 2 - w * 0.26)}" y="${f(y - h)}" width="${f(w * 0.26)}" height="${h}" fill="#141030" opacity=".16"/>`;
    s += `<rect x="${f(x - w / 2 - 2)}" y="${f(y - h - 4)}" width="${w + 4}" height="5" rx="2" fill="${o.borde || P.muroSombra}"/>`;
    if (o.cupula) s += `<path d="M${f(x - w * 0.26)},${f(y - h - 3)}A${f(w * 0.26)},${f(w * 0.25)} 0 0,1 ${f(x + w * 0.26)},${f(y - h - 3)}Z" fill="${muro}"/>`;
    const luz = o.luz ? P.oro2 : '#3b3550';
    const dx = o.puerta == null ? x - w * 0.18 : o.puerta;
    if (o.puerta !== false) s += `<path d="M${f(dx - 4.5)},${y}L${f(dx - 4.5)},${f(y - 10)}A4.5,4.5 0 0,1 ${f(dx + 4.5)},${f(y - 10)}L${f(dx + 4.5)},${y}Z" fill="${o.luzPuerta ? P.oro2 : P.maderaOsc}"/>`;
    const nv = o.ventanas == null ? 1 : o.ventanas;
    for (let i = 0; i < nv; i++) {
      const vx = x + w * 0.12 + i * 9 - (nv - 1) * 2, vy = y - h * 0.62;
      if (o.luz) s += halo(vx, vy, 12, 'g-calido');
      s += `<path d="M${f(vx - 2.6)},${f(vy + 4)}L${f(vx - 2.6)},${f(vy - 1)}A2.6,2.6 0 0,1 ${f(vx + 2.6)},${f(vy - 1)}L${f(vx + 2.6)},${f(vy + 4)}Z" fill="${luz}"/>`;
    }
    return s + `</g>`;
  }
  CB.casa = casa;

  function palmera(x, y, s) {
    s = s || 1;
    const hoja = (dx, dy, c) => `<path d="M0,-58Q${f(dx * 0.5)},${f(-58 + dy * 0.5 - 9)} ${dx},${f(-58 + dy)}Q${f(dx * 0.5)},${f(-58 + dy * 0.5 - 1)} 0,-58Z" fill="${c}"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">` +
      `<path d="M0,0C2,-20 -5,-40 0,-58" fill="none" stroke="#6f5236" stroke-width="5.5" stroke-linecap="round"/>` +
      `<path d="M-2,-12l4,-1M-2.5,-24l4,-1M-2.6,-36l4,-1M-1.5,-47l4,-1" fill="none" stroke="#4e3824" stroke-width="1.2"/>` +
      hoja(-30, 10, P.olivaOsc) + hoja(30, 10, P.olivaOsc) + hoja(-24, -6, P.oliva) + hoja(24, -6, P.oliva) + hoja(-8, -16, P.oliva2) + hoja(10, -15, P.oliva2) +
      `</g>`;
  }

  function olivo(x, y, s, buho) {
    s = s || 1;
    let g = `<g transform="translate(${x} ${y}) scale(${s})">` +
      `<path d="M-4,0C-2,-10 -7,-16 -3,-26C-1,-30 3,-30 4,-26C7,-17 2,-10 5,0Z" fill="#6b5034"/>` +
      `<circle cx="-14" cy="-36" r="13" fill="${P.olivaOsc}"/><circle cx="12" cy="-37" r="14" fill="${P.olivaOsc}"/>` +
      `<circle cx="-2" cy="-48" r="15" fill="${P.oliva}"/><circle cx="-16" cy="-44" r="10" fill="${P.oliva}"/><circle cx="16" cy="-46" r="10" fill="${P.oliva2}" opacity=".9"/>` +
      `<circle class="puntito" cx="-6" cy="-40" r="1.6" fill="#2d3420"/><circle class="puntito" cx="8" cy="-50" r="1.6" fill="#2d3420"/><circle class="puntito" cx="-12" cy="-52" r="1.6" fill="#2d3420"/>`;
    if (buho) {
      g += `<g transform="translate(9 -30)"><ellipse cx="0" cy="0" rx="6" ry="7.5" fill="#8a6a4e"/>` +
        `<path d="M-5,-5L-6,-10L-2,-7M5,-5L6,-10L2,-7" fill="#8a6a4e"/>` +
        `<circle cx="-2.4" cy="-2.5" r="2.4" fill="${P.oro2}"/><circle cx="2.4" cy="-2.5" r="2.4" fill="${P.oro2}"/>` +
        `<circle class="tinta" cx="-2.4" cy="-2.5" r="1" fill="${P.tinta}"/><circle class="tinta" cx="2.4" cy="-2.5" r="1" fill="${P.tinta}"/>` +
        `<path d="M-1,0L0,1.6L1,0Z" fill="${P.oro}"/></g>`;
    }
    return g + `</g>`;
  }

  function fogata(x, y) {
    return `<g transform="translate(${x} ${y})">` + halo(0, -8, 40, 'g-calido') +
      `<path d="M-12,0L12,-4M-12,-4L12,0" stroke="${P.maderaOsc}" stroke-width="3.4" stroke-linecap="round"/>` +
      `<path d="M0,-3C-8,-6 -6,-14 -2,-20C-1,-14 3,-14 2,-22C8,-16 9,-7 0,-3Z" fill="${P.oro}"/>` +
      `<path d="M0,-4C-3,-6 -3,-10 -1,-13C0,-10 2,-10 2,-13C4,-9 3,-6 0,-4Z" fill="${P.oro2}"/></g>`;
  }

  function lampara(x, y, s) {
    s = s || 1;
    return `<g transform="translate(${x} ${y}) scale(${s})">` + halo(14, -26, 90, 'g-calido') +
      `<path d="M-26,-6C-26,-20 26,-22 30,-10C34,-14 40,-14 42,-12C38,-6 30,-2 22,0L-18,0C-23,0 -26,-3 -26,-6Z" fill="${P.oroOsc}"/>` +
      `<path d="M-20,-10C-10,-15 14,-16 26,-10" fill="none" stroke="${P.oro2}" stroke-opacity=".6" stroke-width="1.5"/>` +
      `<ellipse cx="-4" cy="-15" rx="6" ry="2.2" fill="#6b4a2f"/>` +
      `<path d="M38,-14C34,-20 36,-30 41,-37C42,-30 47,-27 45,-19C44,-15 41,-13 38,-14Z" fill="${P.oro}"/>` +
      `<path d="M39.5,-16C38,-19 39,-24 41,-27C42,-24 44,-22 43,-18C42.5,-16.5 41,-15.5 39.5,-16Z" fill="${P.papel}"/>` +
      `<ellipse class="sombra" cx="6" cy="1" rx="34" ry="3.2" fill="#000" opacity=".25"/></g>`;
  }

  function corona(x, y, s) {
    s = s || 1;
    return `<g transform="translate(${x} ${y}) scale(${s})">` + halo(0, -30, 80) +
      `<path d="M-40,0L-46,-46L-24,-24L0,-58L24,-24L46,-46L40,0Z" fill="${P.oro}" stroke="${P.oroOsc}" stroke-width="2" stroke-linejoin="round"/>` +
      `<rect x="-42" y="-10" width="84" height="12" rx="3" fill="${P.oroOsc}"/>` +
      `<circle cx="-46" cy="-48" r="4.5" fill="${P.crema}"/><circle cx="0" cy="-61" r="5" fill="${P.crema}"/><circle cx="46" cy="-48" r="4.5" fill="${P.crema}"/>` +
      `<circle cx="-20" cy="-4" r="3.4" fill="${P.maria}"/><circle cx="0" cy="-4" r="3.8" fill="#c46b4b"/><circle cx="20" cy="-4" r="3.4" fill="${P.oliva2}"/>` +
      `<path d="${destelloD(0, -32, 8)}" fill="${P.papel}"/></g>`;
  }

  function pergamino(x, y, s) {
    s = s || 1;
    return `<g transform="translate(${x} ${y}) scale(${s})">` + halo(0, -20, 80, 'g-halo-suave') +
      `<path d="M-50,-34L50,-34L50,6L-50,6Z" fill="${P.papel}"/>` +
      `<rect x="-58" y="-40" width="10" height="52" rx="5" fill="${P.crema2}"/><rect x="48" y="-40" width="10" height="52" rx="5" fill="${P.crema2}"/>` +
      `<rect x="-55" y="-44" width="4" height="60" rx="2" fill="${P.madera}"/><rect x="51" y="-44" width="4" height="60" rx="2" fill="${P.madera}"/>` +
      `<path d="M-38,-22L-6,-22M-38,-14L-12,-14M-38,-6L-8,-6" fill="none" stroke="${P.muroSombra}" stroke-width="2" stroke-linecap="round"/>` +
      `<path d="${estrellaD(22, -14, 13, 6)}" fill="${P.oro}" stroke="${P.oroOsc}" stroke-width="1.4" stroke-linejoin="round"/></g>`;
  }

  function notaMusical(x, y, s, c) {
    s = s || 1; c = c || P.oro2;
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-4" cy="0" rx="5" ry="3.8" transform="rotate(-20 -4 0)" fill="${c}"/>` +
      `<path d="M0,-1L0,-20Q6,-16 10,-18" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/></g>`;
  }

  function regalo(x, y, w, h, c, cinta) {
    return `<g><rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="3" fill="${c}"/>` +
      `<rect x="${x - 3}" y="${y - h}" width="6" height="${h}" fill="${cinta}"/>` +
      `<path d="M${x},${y - h}C${x - 14},${y - h - 14} ${x - 16},${y - h - 2} ${x},${y - h}C${x + 14},${y - h - 14} ${x + 16},${y - h - 2} ${x},${y - h}Z" fill="${cinta}"/></g>`;
  }

  function colina(x, y, w, c) {
    return `<path d="M${x - w / 2},${y}C${x - w / 4},${y - w * 0.32} ${x + w / 4},${y - w * 0.32} ${x + w / 2},${y}Z" fill="${c}"/>`;
  }

  function pueblo(cx, y, s, luz) {
    s = s || 1;
    let g = `<g transform="translate(${cx} ${y}) scale(${s})">`;
    g += colina(0, 6, 260, '#233258');
    const atras = [[-46, -22, 22, 20], [8, -30, 26, 26, 1], [46, -22, 20, 18]];
    const frente = [[-80, 0, 30, 22], [-50, -6, 28, 30, 1], [-18, -10, 34, 26], [20, -8, 28, 34, 1], [52, -4, 30, 24], [84, 2, 26, 18]];
    atras.forEach((c) => (g += casa(c[0], c[1], c[2], c[3], { muro: '#a89878', borde: '#8f8166', cupula: c[4], luz, ventanas: 1 })));
    frente.forEach((c, i) => (g += casa(c[0], c[1], c[2], c[3], { muro: P.muroNoche, cupula: c[4], luz: luz && i % 2 === 0, ventanas: i % 3 === 1 ? 2 : 1 })));
    return g + `</g>`;
  }
  CB.pueblo = pueblo;

  /* ---------- Escenas (360 × 220) ---------- */
  const E = {};

  E.promesa = () => cielo(11, { luna: [300, 44], n: 34 }) + campo(160, 2) +
    olivo(56, 182, 1.15) + pergamino(196, 168, 1.15);

  E.templo = () => {
    let s = cielo(3, { n: 20, h: 70 }) + `<rect x="0" y="182" width="360" height="38" fill="#3a3a4f"/>`;
    s += `<path d="M58,182L58,64L302,64L302,182Z" fill="${P.muro}"/><path d="M50,64L310,64L300,52L60,52Z" fill="${P.muroSombra}"/>`;
    for (let i = 0; i < 6; i++) s += `<rect x="${72 + i * 40}" y="70" width="9" height="112" rx="2" fill="${P.crema}"/>`;
    s += `<path d="M156,182L156,110A24,24 0 0,1 204,110L204,182Z" fill="#4a3424"/>` + halo(180, 140, 50, 'g-calido');
    s += `<path d="M50,182L310,182L316,190L44,190Z" fill="${P.muroSombra}"/>`;
    s += `<rect x="112" y="158" width="26" height="24" rx="2" fill="${P.oroOsc}"/><rect x="108" y="154" width="34" height="6" rx="2" fill="${P.oro}"/>`;
    s += `<path d="M125,150C118,138 132,130 124,118C118,108 130,100 126,90" fill="none" stroke="${P.crema}" stroke-opacity=".7" stroke-width="2.4" stroke-linecap="round"/>`;
    s += gente.zacarias(84, 200, 0.95, { brazos: 'juntos' }) + gente.angel(256, 198, 1, { brazos: 'arriba' });
    return s;
  };

  E.silencio = () => interior({ ventana: 290 }) + gente.zacarias(150, 200, 1.35, { brazos: 'senal', ojos: 'abiertos' }) +
    `<path d="M196,52Q196,32 226,32L268,32Q296,32 296,52L296,66Q296,86 268,86L232,86L214,100L218,86Q196,84 196,66Z" fill="${P.papel}"/>` +
    `<circle class="tinta" cx="226" cy="59" r="5" fill="${P.tinta}"/><circle class="tinta" cx="246" cy="59" r="5" fill="${P.tinta}"/><circle class="tinta" cx="266" cy="59" r="5" fill="${P.tinta}"/>`;

  E.anunciacion = () => interior({ ventana: 180 }) + `<path d="${destelloD(60, 60, 7)}" fill="${P.oro2}" opacity=".7"/>` +
    gente.maria(108, 200, 1.3, { ojos: 'abiertos' }) + gente.angel(260, 196, 1.25, { brazos: 'adelante', flip: true });

  E.corona = () => cielo(5, { n: 30 }) + campo(170, 9) + corona(180, 150, 1.3) +
    `<path d="${destelloD(70, 80, 8)}" fill="${P.oro2}"/><path d="${destelloD(292, 64, 10)}" fill="${P.oro2}"/>`;

  E.imposible = () => cielo(8, { n: 24 }) + halo(180, 46, 70) +
    `<path d="M40,220L168,52Q180,40 192,52L320,220Z" fill="#3d4f6e"/><path d="M168,52Q180,40 192,52L206,72Q194,66 186,76Q178,64 168,74L156,68Z" fill="${P.crema}"/>` +
    `<path d="M40,220L168,52L150,220Z" fill="#141030" opacity=".15" class="sombra"/>` +
    `<path d="${estrellaD(180, 32, 15, 7)}" fill="${P.oro}" stroke="${P.oroOsc}" stroke-width="1.4" stroke-linejoin="round"/>` +
    campo(188, 4) +
    `<g transform="translate(68 196)"><path d="M0,0L0,-20" stroke="${P.oliva2}" stroke-width="2.4"/><circle cx="0" cy="-24" r="6" fill="${P.crema}"/><circle cx="0" cy="-24" r="2.6" fill="${P.oro}"/></g>`;

  E.mariaSi = () => cielo(14, { luna: [70, 46], n: 28 }) + campo(176, 6) +
    gente.maria(180, 204, 1.45, { brazos: 'juntos' }) + halo(180, 120, 46) +
    `<path d="${corazonD(180, 46, 11)}" fill="${P.oro}"/>`;

  E.visita = () => alba(4) + campo(150, 12, true) + casa(290, 160, 46, 36, { cupula: true, ventanas: 1 }) +
    gente.maria(140, 204, 1.25, { brazos: 'adelante', ojos: 'abiertos' }) +
    gente.elisabet(218, 204, 1.25, { brazos: 'adelante', flip: true, ojos: 'abiertos' });

  E.alegria = () => cielo(21, { n: 30 }) + campo(178, 3) + halo(180, 100, 90) +
    `<path d="${corazonD(180, 104, 40)}" fill="${P.oro}" stroke="${P.oroOsc}" stroke-width="2"/>` +
    `<path d="${corazonD(170, 92, 12)}" fill="${P.oro2}" opacity=".7"/>` +
    notaMusical(90, 96, 1.4) + notaMusical(272, 80, 1.6) + notaMusical(246, 150, 1.1, P.crema) +
    `<path d="${destelloD(108, 150, 9)}" fill="${P.crema}"/><path d="${destelloD(262, 128, 6)}" fill="${P.crema}"/>`;

  E.cancion = () => alba(9) + campo(158, 5, true) + gente.maria(160, 206, 1.4, { brazos: 'arriba' }) +
    notaMusical(232, 92, 1.5, P.papel) + notaMusical(262, 60, 1.2, P.papel) + notaMusical(96, 74, 1.3, P.papel) +
    `<path d="${destelloD(282, 108, 7)}" fill="${P.papel}"/>`;

  E.pan = () => interior({ ventana: 290 }) + halo(160, 130, 90, 'g-calido') +
    `<path d="M60,176L260,176L252,186L68,186Z" fill="${P.maderaOsc}"/>` +
    `<path d="M100,170C100,140 220,140 220,170Z" fill="${P.madera}"/><path d="M96,170L224,170L214,178L106,178Z" fill="${P.maderaOsc}"/>` +
    `<path d="M104,150C112,128 150,126 160,146Z" fill="${P.oro}"/><path d="M152,146C162,122 202,124 212,148Z" fill="${P.oroOsc}"/><path d="M128,154C138,134 176,132 184,152Z" fill="${P.oro2}"/>` +
    `<path d="M118,142l8,-6M134,140l8,-6M170,138l8,-6M186,138l8,-6M146,146l8,-6M160,144l8,-6" fill="none" stroke="${P.crema}" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>` +
    `<path d="M236,176L232,140Q244,132 256,140L252,176Z" fill="#c46b4b"/><ellipse cx="244" cy="140" rx="12" ry="3.4" fill="#9c4f36"/>`;

  E.bebeJuan = () => interior({ ventana: 70 }) + halo(196, 130, 80, 'g-calido') +
    gente.elisabet(180, 204, 1.35, { brazos: 'bebe' }) + gente.zacarias(262, 204, 1.2, { brazos: 'juntos' }) +
    `<path d="${destelloD(140, 70, 8)}" fill="${P.oro2}"/><path d="${destelloD(226, 58, 6)}" fill="${P.oro2}"/>`;

  E.tablilla = () => interior({ ventana: false }) + halo(180, 110, 100, 'g-calido') +
    `<g transform="rotate(-4 180 110)"><rect x="96" y="54" width="168" height="112" rx="8" fill="${P.madera}"/>` +
    `<rect x="108" y="66" width="144" height="88" rx="4" fill="#3b2c2a"/>` +
    `<text x="180" y="126" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-style="italic" font-size="46" fill="${P.oro2}">Juan</text></g>` +
    `<path d="M262,172L300,118" stroke="${P.crema2}" stroke-width="4" stroke-linecap="round"/>` +
    notaMusical(70, 80, 1.3) + notaMusical(300, 70, 1.1) + `<path d="${destelloD(66, 140, 7)}" fill="${P.oro2}"/>`;

  E.camino = () => {
    let s = alba(2) + halo(180, 120, 110) + `<circle cx="180" cy="122" r="22" fill="${P.oro2}"/>`;
    s += `<path d="${onda(360, 220, 122, 6, 31)}" fill="#7d8a4c"/>` + campo(146, 18, true);
    s += `<path d="M150,220C170,196 120,186 160,168C186,156 168,140 178,124L184,124C182,140 204,154 182,170C150,186 206,198 214,220Z" fill="${P.crema2}"/>`;
    for (let i = 0; i < 5; i++) {
      const y = 206 - i * 18, x = 180 + (i % 2 ? -8 : 8) - i * 0.5;
      s += `<ellipse cx="${x}" cy="${y}" rx="${3 - i * 0.35}" ry="${5 - i * 0.6}" fill="${P.madera}" opacity=".55"/>`;
    }
    return s + palmera(52, 196, 1) + palmera(310, 190, 0.8);
  };

  E.sueno = () => cielo(17, { luna: [300, 40], n: 30 }) + campo(176, 8) +
    `<rect x="120" y="204" width="130" height="10" rx="5" fill="${P.muroSombra}"/>` +
    `<ellipse cx="230" cy="200" rx="17" ry="8" fill="${P.crema}"/>` +
    `<g transform="translate(148 190) rotate(90)">${gente.jose(0, 0, 1.0, { sinSombra: true })}</g>` +
    `<path d="M136,212Q146,168 206,174L208,212Z" fill="${P.crema2}"/><path d="M136,212Q146,168 206,174" fill="none" stroke="${P.muroSombra}" stroke-width="2"/>` +
    gente.angel(196, 112, 0.66, { brazos: 'arriba' }) +
    `<path d="${destelloD(110, 110, 6)}" fill="${P.oro2}"/><path d="${destelloD(268, 96, 5)}" fill="${P.oro2}"/>`;

  E.nombre = () => cielo(19, { n: 36 }) + campo(172, 15) + halo(180, 104, 120) +
    `<text x="180" y="124" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-weight="600" font-size="62" fill="${P.oro2}" stroke="${P.oroOsc}" stroke-width="1.2">Jesús</text>` +
    `<path d="${destelloD(76, 70, 9)}" fill="${P.crema}"/><path d="${destelloD(290, 82, 7)}" fill="${P.crema}"/><path d="${destelloD(262, 40, 5)}" fill="${P.crema}"/>`;

  E.emanuel = () => cielo(23, { n: 30 }) + campo(170, 21) + halo(180, 54, 70) +
    `<path d="${estrellaD(180, 52, 20, 9)}" fill="${P.oro}" stroke="${P.oroOsc}" stroke-width="1.5" stroke-linejoin="round"/>` +
    casa(260, 186, 70, 54, { luz: true, ventanas: 2, cupula: true, luzPuerta: true, puerta: 242 }) +
    persona({ x: 98, y: 204, s: 1, manto: P.oliva, ropa: P.crema2, piel: 3, ojos: 'abiertos' }) +
    persona({ x: 140, y: 204, s: 0.72, manto: '#c46b4b', piel: 2, ojos: 'abiertos' }) +
    persona({ x: 176, y: 204, s: 0.95, manto: P.maria, velo: P.oro2, piel: 1, ojos: 'abiertos' });

  E.obedece = () => alba(6) + campo(154, 26, true) + casa(70, 170, 52, 42, { cupula: false, ventanas: 2 }) +
    gente.jose(168, 206, 1.3, { brazos: 'juntos' }) + gente.maria(234, 206, 1.25, { brazos: 'juntos' }) +
    `<path d="${corazonD(201, 94, 9)}" fill="#c46b4b"/>`;

  E.viaje = () => cielo(29, { n: 30 }) + pueblo(292, 150, 0.42, true) + campo(160, 33) +
    `<path d="M0,204C100,194 220,196 360,182L360,194C220,206 100,208 0,216Z" fill="${P.crema2}" opacity=".5"/>` +
    gente.jose(160, 204, 1.15, { brazos: 'baculo' }) + gente.maria(206, 202, 1.1) + palmera(48, 194, 0.9);

  E.belen = () => cielo(31, { luna: [64, 42], n: 40 }) + pueblo(186, 186, 1.05, true) +
    `<path d="${onda(360, 220, 194, 5, 3)}" fill="#2f4a43"/>`;

  E.luz = () => `<rect class="fondo" width="360" height="220" fill="${P.profunda}"/>` + estrellasCielo(41, 16, 360, 120) +
    `<path d="M0,220L0,190Q180,176 360,190L360,220Z" fill="#1d2a35"/>` + lampara(170, 184, 1.5) +
    `<path d="M120,220C150,206 180,206 230,220" fill="none" stroke="${P.oro2}" stroke-opacity=".35" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>`;

  E.posada = () => {
    let s = cielo(37, { n: 24 }) + `<rect x="0" y="186" width="360" height="34" fill="#2c3b38"/>`;
    s += casa(236, 188, 150, 96, { luz: true, ventanas: 0, puerta: 236, luzPuerta: true });
    [[186, 120], [216, 120], [256, 120], [286, 120], [186, 150], [286, 150]].forEach((v) => {
      s += halo(v[0], v[1], 14, 'g-calido') + `<rect x="${v[0] - 7}" y="${v[1] - 9}" width="14" height="16" rx="7" fill="${P.oro2}"/>`;
    });
    return s + gente.jose(70, 206, 1.1, { brazos: 'baculo' }) + gente.maria(118, 206, 1.05, { ojos: 'abiertos' });
  };

  E.corazon = () => cielo(43, { n: 34 }) + campo(184, 13) + halo(180, 104, 110) +
    `<path d="${corazonD(180, 110, 52)}" fill="#c4554b" stroke="#9c3f37" stroke-width="2"/>` +
    `<rect x="173" y="56" width="14" height="104" fill="${P.oro}"/><path d="M118,98L242,98L242,112L118,112Z" fill="${P.oro}" opacity=".95"/>` +
    `<path d="M180,62C160,36 140,46 160,62C140,64 150,80 180,62ZM180,62C200,36 220,46 200,62C220,64 210,80 180,62Z" fill="${P.oro2}"/>`;

  E.pesebre = () => cielo(47, { n: 30, h: 100 }) +
    `<path d="M14,196L14,154Q180,124 346,154L346,196Z" fill="#43373a"/>` +
    `<path d="M14,154Q180,124 346,154" fill="none" stroke="${P.muroSombra}" stroke-opacity=".5" stroke-width="3"/>` +
    halo(180, 150, 130, 'g-calido') + `<path d="M0,220L0,190Q180,180 360,190L360,220Z" fill="#5a4030"/>` +
    gente.maria(110, 206, 1.15, { brazos: 'juntos' }) + gente.jose(256, 206, 1.2, { brazos: 'baculo', flip: true }) +
    pesebre(182, 202, 1.05, true) + oveja(310, 210, 0.8, true);

  E.pastoresNoche = () => cielo(53, { n: 42, h: 120 }) + halo(300, 30, 90) + campo(168, 41) +
    fogata(170, 200) + gente.pastor(120, 204, 1, { ojos: 'abiertos' }) + gente.pastora(220, 204, 0.95, { flip: true, ojos: 'abiertos' }) +
    oveja(60, 206, 0.9) + oveja(290, 206, 0.95, true) + oveja(326, 196, 0.75, true);

  E.anuncio = () => `<rect class="fondo" width="360" height="220" fill="url(#g-gloria)"/>` + estrellasCielo(59, 18, 360, 100) +
    gente.angel(180, 124, 1.05, { brazos: 'arriba' }) + campo(178, 43) +
    gente.pastor(90, 210, 0.9, { brazos: 'arriba', ojos: 'abiertos' }) + gente.pastora(272, 210, 0.85, { flip: true, ojos: 'abiertos' }) +
    oveja(140, 212, 0.8) + oveja(318, 212, 0.7, true);

  E.coro = () => {
    let s = `<rect class="fondo" width="360" height="220" fill="url(#g-gloria)"/>` + estrellasCielo(61, 20, 360, 140);
    [[60, 92, 0.42], [120, 64, 0.46], [180, 52, 0.52], [240, 64, 0.46], [300, 92, 0.42], [92, 132, 0.36], [268, 132, 0.36], [180, 116, 0.4]].forEach((a) => {
      s += gente.angel(a[0], a[1], a[2], { brazos: 'arriba' });
    });
    s += campo(186, 47) + gente.pastor(150, 214, 0.6, { brazos: 'arriba', ojos: 'abiertos' }) + oveja(196, 214, 0.6);
    return s;
  };

  E.encuentran = () => cielo(67, { n: 30, h: 100 }) + halo(180, 150, 130, 'g-calido') +
    `<path d="M0,220L0,190Q180,180 360,190L360,220Z" fill="#5a4030"/>` +
    gente.maria(132, 206, 1, { brazos: 'juntos' }) + gente.jose(232, 206, 1.05, { brazos: 'juntos', flip: true }) +
    pesebre(182, 204, 0.95, true) + gente.pastor(56, 210, 0.95, { ojos: 'abiertos' }) + gente.pastora(306, 210, 0.9, { flip: true, ojos: 'abiertos' }) +
    oveja(92, 214, 0.7);

  E.cuentan = () => alba(71) + pueblo(276, 160, 0.4, false) + campo(164, 51, true) +
    gente.pastor(120, 206, 1.1, { brazos: 'arriba', ojos: 'abiertos' }) + gente.pastora(186, 206, 1, { brazos: 'arriba', ojos: 'abiertos' }) +
    oveja(250, 208, 0.9, true) + notaMusical(96, 72, 1.2, P.papel) + notaMusical(220, 58, 1.3, P.papel);

  E.sabios = () => cielo(73, { n: 34 }) + halo(196, 46, 90) +
    `<path d="M196,46L170,170M196,46L222,170" stroke="${P.oro2}" stroke-opacity=".25" stroke-width="10"/>` +
    `<path d="${estrellaD(196, 46, 22, 9, 8)}" fill="${P.oro2}" stroke="${P.oro}" stroke-width="1.5" stroke-linejoin="round"/>` +
    campo(170, 57) + casa(196, 184, 72, 52, { luz: true, ventanas: 2, cupula: true, luzPuerta: true, puerta: 180 }) +
    `<rect x="56" y="186" width="40" height="24" rx="3" fill="${P.oroOsc}"/><path d="M56,186Q76,170 96,186Z" fill="${P.oro}"/><rect x="72" y="184" width="8" height="10" rx="2" fill="${P.oro2}"/>` +
    `<path d="M282,210L280,186Q292,176 304,186L302,210Z" fill="${P.crema2}"/><ellipse cx="292" cy="182" rx="8" ry="3" fill="${P.muroSombra}"/><path d="M292,178C288,170 296,166 292,158" fill="none" stroke="${P.crema}" stroke-opacity=".7" stroke-width="2"/>` +
    `<path d="M318,210L318,196Q318,190 324,188L324,182L330,182L330,188Q336,190 336,196L336,210Z" fill="#8a6aa8"/>`;

  CB.escenas = E;

  CB.escena = function (key, o) {
    o = o || {};
    const fn = E[key] || E.belen;
    const cls = o.lineart ? 'escena lineart' : 'escena';
    const etiqueta = o.titulo ? `role="img" aria-label="${o.titulo}"` : 'aria-hidden="true" focusable="false"';
    return `<svg class="${cls}" viewBox="0 0 360 220" ${etiqueta} preserveAspectRatio="xMidYMid slice">${fn()}</svg>`;
  };

  /* ---------- Mapa del camino (400 × 1640) ---------- */
  /* El mapa es la pintura img/belen-noche.jpg (752 × 1344). Se ve la franja central (x 70–682)
     y encima va el camino: de Nazaret (abajo a la izquierda) a Belén (arriba, en la colina). */
  CB.MAPA = { x: 70, y: 0, w: 612, h: 1344 };
  CB.RUTA_D = 'M190,1215C300,1200 480,1195 590,1185C650,1180 650,1075 590,1075C450,1075 300,1080 170,1070C105,1065 105,955 170,955C280,955 380,960 470,950C530,945 530,835 470,835C380,835 280,840 175,835C105,830 105,715 175,715C300,715 440,720 555,712C625,708 625,595 555,595C430,595 300,600 190,595C115,590 120,480 230,470C320,462 380,450 430,440';

  CB.mapa = function () {
    const M = CB.MAPA;
    let s = `<image href="img/belen-noche.jpg" x="0" y="0" width="752" height="1344" preserveAspectRatio="none"/>`;
    s += `<rect x="0" y="0" width="752" height="1344" fill="url(#g-velo)"/>`;
    s += `<text class="mapa-rotulo" x="378" y="200" text-anchor="middle">Belén</text>`;
    s += `<text class="mapa-rotulo mapa-rotulo--chico" x="142" y="1312" text-anchor="middle">Nazaret</text>`;
    s += `<path d="${CB.RUTA_D}" fill="none" stroke="#fff3d6" stroke-opacity=".16" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<path id="ruta" d="${CB.RUTA_D}" fill="none" stroke="${P.crema}" stroke-opacity=".75" stroke-width="4.5" stroke-dasharray="1 15" stroke-linecap="round"/>`;
    s += `<path id="ruta-luz" class="ruta-luz" d="${CB.RUTA_D}" fill="none" stroke="${P.oro}" stroke-width="7" stroke-linecap="round"/>`;
    return `<svg class="mapa-svg" viewBox="${M.x} ${M.y} ${M.w} ${M.h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${s}</svg>`;
  };

  /* ---------- Nuestro nacimiento ----------
     Figuras de madera sobre la pintura img/pesebre.jpg (880 × 1168).
     Las «luces» son estrellas que se van encendiendo en la ventana. */
  CB.bebe = bebe;
  CB.lampara = lampara;
  const VENTANA = [[162, 168], [318, 146], [366, 252], [186, 300], [286, 322], [374, 376], [144, 410], [252, 424], [340, 456], [198, 470], [300, 214], [150, 238], [236, 130]];
  function estrellita(x, y, r) {
    return `<circle cx="${x}" cy="${y}" r="${r * 3.2}" fill="url(#g-estrellita)"/><path d="${estrellaD(x, y, r, r * 0.42)}" fill="#fff6df"/>`;
  }
  /* Los pañales: una pila de telas dobladas sobre la paja. */
  const panales = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k}) rotate(-4)">` +
    `<rect x="-30" y="-15" width="60" height="14" rx="5" fill="#efe3c8" stroke="#c9b283" stroke-width="1.6"/>` +
    `<rect x="-25" y="-28" width="50" height="14" rx="5" fill="#fbf5e8" stroke="#c9b283" stroke-width="1.6"/>` +
    `<path d="M-19,-21h38M-24,-8h48" stroke="#dccaa2" stroke-width="1.4" stroke-dasharray="3 4" fill="none"/></g>`;
  const DIBUJO = {
    angel1: () => gente.angel(604, 480, 2.3, { brazos: 'arriba' }),
    angel2: () => gente.angel(768, 300, 1.6, { flip: true, brazos: 'senal' }),
    maria: () => gente.maria(112, 1012, 3.9, { brazos: 'juntos' }),
    jose: () => gente.jose(780, 1008, 4, { flip: true, brazos: 'baculo' }),
    panales: () => panales(440, 706, 1.9),
    jesus: () => halo(440, 700, 250) + bebe(440, 714, 4.2),
    pastora: () => gente.pastora(318, 1080, 2.9, { flip: true }),
    pastor: () => gente.pastor(574, 1080, 3, { ojos: 'abiertos' }),
    oveja2: () => oveja(200, 1150, 3, true),
    oveja1: () => oveja(446, 1152, 3.8),
    oveja3: () => oveja(704, 1156, 3.6, true)
  };
  for (let i = 0; i < VENTANA.length; i++) DIBUJO['luz' + (i + 1)] = () => estrellita(VENTANA[i][0], VENTANA[i][1], 15);
  const ORDEN = VENTANA.map((_, i) => 'luz' + (i + 1)).concat(['angel1', 'angel2', 'maria', 'jose', 'panales', 'jesus', 'pastora', 'pastor', 'oveja2', 'oveja1', 'oveja3']);

  /* tiene: lista de ids de piezas que ya llegaron. o.nueva: id recién llegado. */
  CB.nacimiento = function (tiene, o) {
    o = o || {};
    const set = new Set(tiene);
    let s = `<image href="img/pesebre.jpg" x="0" y="0" width="880" height="1168" preserveAspectRatio="none"/>`;
    s += `<rect width="880" height="1168" fill="#0c1533" opacity="${(0.46 * (1 - set.size / 24)).toFixed(3)}"/>`;
    ORDEN.forEach((id) => {
      if (!set.has(id) || (id === 'panales' && set.has('jesus'))) return;
      s += `<g data-pieza="${id}"${id === o.nueva ? ' class="pieza-nueva"' : ''}>${DIBUJO[id]()}</g>`;
    });
    return `<svg viewBox="0 0 880 1168" role="img" aria-label="${o.titulo || 'Nuestro nacimiento'}">${s}</svg>`;
  };

  /* Miniatura de cada pieza para la lista. */
  CB.piezaMini = function (id) {
    let vb = '-46 -100 92 104', g;
    if (/^luz/.test(id)) { vb = '-20 -20 40 40'; g = `<path d="${estrellaD(0, 0, 16, 7)}" fill="${P.oro}" stroke="${P.oro2}" stroke-width="2"/>`; }
    else if (/^oveja/.test(id)) { vb = '-24 -30 48 34'; g = oveja(0, 0, 1, id === 'oveja2'); }
    else if (id === 'panales') { vb = '-34 -34 68 40'; g = panales(0, 0, 1); }
    else if (id === 'jesus') { vb = '-38 -64 76 68'; g = pesebre(0, 0, 1, true); }
    else {
      const k = { angel1: ['angel', { brazos: 'arriba' }], angel2: ['angel', { brazos: 'senal' }], maria: ['maria', { brazos: 'juntos' }], jose: ['jose', { brazos: 'baculo' }], pastor: ['pastor', { ojos: 'abiertos' }], pastora: ['pastora', {}] }[id];
      if (k[0] === 'angel') vb = '-64 -128 128 132';
      g = gente[k[0]](0, 0, 1, Object.assign({ sinSombra: true }, k[1]));
    }
    return `<svg viewBox="${vb}" aria-hidden="true" focusable="false">${g}</svg>`;
  };

  /* ---------- Íconos (24 × 24) ---------- */
  const I = {
    libro: '<path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5Z"/><path d="M12 6.5V19"/>',
    farol: '<path d="M10 3h4M12 3v2"/><path d="M8.5 5h7l1.5 4v8l-2 3H9l-2-3V9Z"/><path d="M12 10.5c1 1.2 1 2.6 0 3.6-1-1-1-2.4 0-3.6Z"/>',
    dialogo: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/>',
    vela: '<path d="M10 10h4v10h-4Z"/><path d="M12 3.5c1.5 2 1.5 3.5 0 5-1.5-1.5-1.5-3 0-5Z"/><path d="M7 20h10"/>',
    estrella: '<path d="M12 3.5l2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 16.4l-5.1 2.8L8 13.5l-4.3-4 5.8-.7Z"/>',
    candado: '<path d="M7 11V8a5 5 0 0 1 10 0v3"/><rect x="5" y="11" width="14" height="10" rx="2"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    cerrar: '<path d="M6 6l12 12M18 6L6 18"/>',
    altavoz: '<path d="M4 9h4l5-4v14l-5-4H4Z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
    silencio: '<path d="M4 9h4l5-4v14l-5-4H4Z"/><path d="M17 9.5l5 5M22 9.5l-5 5"/>',
    escuchar: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
    detener: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    imprimir: '<path d="M7 9V3h10v6"/><path d="M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><path d="M7 14h10v7H7Z"/>',
    camino: '<path d="M5 21c2-4 9-3 9-7s-6-3-6-7"/><path d="M15.5 3l1 2.2 2.4.3-1.8 1.6.5 2.4-2.1-1.2-2.1 1.2.5-2.4-1.8-1.6 2.4-.3Z"/>',
    hoja: '<path d="M6 3h9l4 4v14H6Z"/><path d="M15 3v4h4M9 12h7M9 16h5"/>',
    casa: '<path d="M4 11l8-7 8 7v9H4Z"/><path d="M10 20v-5h4v5"/>',
    izquierda: '<path d="M15 5l-7 7 7 7"/>',
    derecha: '<path d="M9 5l7 7-7 7"/>',
    externo: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    pregunta: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.4M12 17h.01"/>',
    crayon: '<path d="M15 3.5l5.5 5.5L10 19.5H4.5V14Z"/><path d="M12.5 6l5.5 5.5"/>',
    lapiz: '<path d="M4 20l1-4L16 5l3 3L8 19Z"/><path d="M14 7l3 3"/>',
    corazon: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
    nota: '<path d="M9 17.5V5l10-2v12.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>',
    manos: '<path d="M12 9.5S9 7.6 9 5.6A1.8 1.8 0 0 1 12 4.3a1.8 1.8 0 0 1 3 1.3c0 2-3 3.9-3 3.9Z"/><path d="M3 14.5l3-1.2c1.6-.6 3-.2 4.2.9H14a1.5 1.5 0 0 1 0 3h-3.5"/><path d="M6.5 20.5l2-1.2h6l5-4.2a1.5 1.5 0 0 0-2-2.2l-3.3 2.4"/>',
    juego: '<circle cx="12" cy="12" r="9"/><path d="M12 3c-3 3-3 15 0 18M12 3c3 3 3 15 0 18M3.5 9h17M3.5 15h17"/>',
    tijeras: '<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.5 8.8L20 18M8.5 15.2L20 6"/>',
    plato: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/>',
    caja: '<path d="M4 8l8-4 8 4v9l-8 4-8-4Z"/><path d="M4 8l8 4 8-4M12 12v9"/>',
    descargar: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    subir: '<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    ajustes: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    ojo: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    reiniciar: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
    pesebre: '<path d="M3.5 10.5h17l-2.6 4.5H6.1Z"/><path d="M7 15l-2.4 5M17 15l2.4 5"/><circle cx="12" cy="7.2" r="2.2"/><path d="M5.5 10.5c1.5-1 3-1 4.5 0M14 10.5c1.5-1 3-1 4.5 0"/>'
  };

  CB.icono = function (nombre, clase) {
    if (nombre === 'estrella') clase = (clase || '') + ' relleno';
    return `<svg class="ico ${clase || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${I[nombre] || I.estrella}</svg>`;
  };
  CB.iconoInterno = (nombre) => I[nombre] || I.estrella;

  /* Estrella de la ruta (botón del mapa). */
  CB.estrellaBoton = function () {
    return `<svg class="estrella-svg" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false">` +
      `<path class="estrella-halo" d="${estrellaD(0, 0, 47, 24)}"/>` +
      `<path class="estrella-forma" d="${estrellaD(0, 2, 40, 19)}" stroke-linejoin="round"/>` +
      `</svg>`;
  };
})();
