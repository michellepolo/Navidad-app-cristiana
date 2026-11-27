/*
 * Camino a Belén — hojas imprimibles (SVG tamaño carta/A4, 760 × 1000).
 */
window.CB = window.CB || {};

(function () {
  const P = CB.P;
  const T = '#2b2540';
  const SERIF = "'Playfair Display', Georgia, serif";
  const SANS = 'Andika, Verdana, sans-serif';

  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function lineas(texto, max) {
    const palabras = texto.split(' ');
    const out = [];
    let l = '';
    palabras.forEach((p) => {
      if ((l + ' ' + p).trim().length > max) { out.push(l.trim()); l = p; } else l += ' ' + p;
    });
    if (l.trim()) out.push(l.trim());
    return out;
  }

  function texto(x, y, t, o) {
    o = o || {};
    const attrs = `x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}" font-family="${o.fam || SANS}" font-size="${o.size || 20}"` +
      (o.weight ? ` font-weight="${o.weight}"` : '') + (o.italic ? ' font-style="italic"' : '');
    if (o.contorno) return `<text ${attrs} fill="#fff" stroke="${T}" stroke-width="${o.trazo || 2}" stroke-linejoin="round">${esc(t)}</text>`;
    return `<text ${attrs} fill="${o.color || T}">${esc(t)}</text>`;
  }

  function marco() {
    let s = `<rect width="760" height="1000" fill="#fff"/>`;
    s += `<rect x="22" y="22" width="716" height="956" rx="26" fill="none" stroke="${T}" stroke-width="2.5"/>`;
    s += `<rect x="34" y="34" width="692" height="932" rx="18" fill="none" stroke="${T}" stroke-width="1" stroke-dasharray="2 7" stroke-linecap="round"/>`;
    [[50, 50], [710, 50], [50, 950], [710, 950]].forEach((c) => {
      s += `<path d="${CB.estrellaD(c[0], c[1], 13, 6)}" fill="#fff" stroke="${T}" stroke-width="1.8" stroke-linejoin="round"/>`;
    });
    return s;
  }

  function hoja(titulo, instruccion, cuerpo, pie) {
    let s = marco();
    s += texto(380, 102, titulo, { fam: SERIF, size: 44, weight: 600 });
    if (instruccion) lineas(instruccion, 62).forEach((l, i) => (s += texto(380, 140 + i * 26, l, { size: 20 })));
    s += cuerpo;
    s += texto(380, 940, 'Camino a Belén: 24 días para descubrir a Jesús' + (pie ? '   ·   ' + pie : ''), { size: 14, color: '#6b6580' });
    return `<svg class="hoja" viewBox="0 0 760 1000" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(titulo)}">${s}</svg>`;
  }

  function escenaGrande(key, y) {
    const sc = 1.85, w = 360 * sc, h = 220 * sc, x = (760 - w) / 2;
    return `<g class="lineart"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice">${CB.escenas[key]()}</svg></g>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="none" stroke="${T}" stroke-width="2.5"/>`;
  }

  function filaEstrellas(y, n) {
    let s = '';
    const paso = 600 / (n - 1);
    for (let i = 0; i < n; i++) s += `<path d="${CB.estrellaD(80 + i * paso, y, 26 - (i % 2) * 8, 12 - (i % 2) * 4)}" fill="#fff" stroke="${T}" stroke-width="2" stroke-linejoin="round"/>`;
    return s;
  }

  function colorear(key, titulo, instruccion, frase, ref) {
    let cuerpo = escenaGrande(key, 196);
    cuerpo += texto(380, 720, frase, { fam: SERIF, size: frase.length > 24 ? 50 : 64, weight: 700, contorno: true, trazo: 2.2 });
    if (ref) cuerpo += texto(380, 766, ref, { size: 20, color: '#6b6580' });
    cuerpo += filaEstrellas(850, 7);
    return hoja(titulo, instruccion, cuerpo, ref);
  }

  const H = {};

  H.calendario = () => {
    let s = '';
    const pos = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        const col = r % 2 === 0 ? c : 5 - c;
        pos.push([110 + col * 108, 290 + r * 160]);
      }
    }
    let d = `M60,236L${pos[0][0]},${pos[0][1]}`;
    for (let i = 1; i < pos.length; i++) {
      const a = pos[i - 1], b = pos[i];
      if (a[1] !== b[1]) {
        const lado = a[0] > 380 ? 1 : -1;
        d += `C${a[0] + lado * 90},${a[1]} ${b[0] + lado * 90},${b[1]} ${b[0]},${b[1]}`;
      } else d += `L${b[0]},${b[1]}`;
    }
    s += `<path d="${d}" fill="none" stroke="${T}" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round"/>`;
    s += texto(60, 222, 'Nazaret', { anchor: 'start', size: 18 });
    pos.forEach((p, i) => {
      const n = i + 1, grande = n === 24;
      const R = grande ? 52 : 40, r = grande ? 25 : 19;
      s += `<path d="${CB.estrellaD(p[0], p[1] + 3, R, r)}" fill="#fff" stroke="${T}" stroke-width="2.4" stroke-linejoin="round"/>`;
      s += texto(p[0], p[1] + 13, String(n), { fam: SERIF, size: grande ? 30 : 24, weight: 700 });
    });
    const bx = 120, by = 884;
    s += `<g transform="translate(${bx} ${by - 20}) scale(0.9)" class="lineart">${CB.casa(-30, 0, 30, 24, {})}${CB.casa(6, -4, 34, 34, { cupula: true })}${CB.casa(42, 0, 28, 22, {})}</g>`;
    s += texto(bx + 90, by - 14, '¡Belén!', { anchor: 'start', fam: SERIF, size: 28, weight: 600 });
    return hoja('Calendario de estrellas', 'Cada día, después de su momento en familia, colorea una estrella. ¡Llega hasta Belén!', s, 'Lucas 2:4');
  };

  H.anunciacion = () => colorear('anunciacion', 'María y el ángel', 'Colorea la escena. ¿Qué le dijo el ángel Gabriel a María?', 'Nada es imposible para Dios', 'Lucas 1:37');
  H.belen = () => colorear('belen', 'Belén de noche', 'Colorea el pueblo de Belén. ¿Cuántas estrellas puedes contar?', 'Belén', 'Mateo 2:6');
  H.pesebre = () => colorear('pesebre', 'Jesús en el pesebre', 'Colorea a María, a José y al niño Jesús.', '¡Hoy nació Jesús!', 'Lucas 2:7–11');
  H.pastores = () => colorear('anuncio', 'Los pastores y el ángel', 'Colorea a los pastores, al ángel y a las ovejas.', '¡Gloria a Dios!', 'Lucas 2:8–14');

  H.corona = () => {
    let s = '';
    const base = 560, top = 300;
    s += `<path d="M70,${base}L70,${top + 70}L170,${top + 150}L250,${top}L330,${top + 150}L380,${top - 30}L430,${top + 150}L510,${top}L590,${top + 150}L690,${top + 70}L690,${base}Z" fill="#fff" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>`;
    [[70, top + 70], [250, top], [380, top - 30], [510, top], [690, top + 70]].forEach((c) => (s += `<circle cx="${c[0]}" cy="${c[1]}" r="16" fill="#fff" stroke="${T}" stroke-width="2.5"/>`));
    s += `<path d="M70,${base - 80}L690,${base - 80}" stroke="${T}" stroke-width="2"/>`;
    s += texto(380, base - 24, 'Jesús es Rey', { fam: SERIF, size: 54, weight: 700, contorno: true });
    s += `<path d="${CB.estrellaD(380, top + 130, 34, 15)}" fill="#fff" stroke="${T}" stroke-width="2.4" stroke-linejoin="round"/>`;
    s += `<path d="${CB.corazonD(250, top + 120, 18)}" fill="#fff" stroke="${T}" stroke-width="2.4"/><path d="${CB.corazonD(510, top + 120, 18)}" fill="#fff" stroke="${T}" stroke-width="2.4"/>`;
    [650, 760].forEach((y, i) => {
      s += `<rect x="70" y="${y}" width="620" height="70" rx="6" fill="#fff" stroke="${T}" stroke-width="2" stroke-dasharray="10 6"/>`;
      s += texto(380, y + 44, i ? 'Tira 2: pega aquí' : 'Tira 1: pega aquí', { size: 20, color: '#6b6580' });
    });
    return hoja('Corona «Jesús es Rey»', 'Colorea y recorta la corona y las dos tiras. Pega las tiras a los lados para ajustarla a tu cabeza.', s, 'Lucas 1:32–33');
  };

  H.bondad = () => {
    let s = '';
    CB.CUPONES.forEach((c, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = 52 + col * 336, y = 186 + row * 184;
      s += `<rect x="${x}" y="${y}" width="320" height="168" rx="16" fill="#fff" stroke="${T}" stroke-width="2" stroke-dasharray="10 7"/>`;
      s += `<g transform="translate(${x + 22} ${y + 26}) scale(1.6)" fill="none" stroke="${T}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${CB.iconoInterno(c[1])}</g>`;
      s += texto(x + 72, y + 46, 'Cupón de bondad', { anchor: 'start', fam: SERIF, size: 20, weight: 600 });
      lineas(c[0], 24).forEach((l, k) => (s += texto(x + 24, y + 92 + k * 28, l, { anchor: 'start', size: 22 })));
      s += texto(x + 24, y + 152, 'Para: __________  De: __________', { anchor: 'start', size: 15, color: '#6b6580' });
    });
    return hoja('Cupones de bondad', 'Recorta los cupones. Regala uno a alguien y cúmplelo con alegría.', s, 'Lucas 1:38');
  };

  H.gratitud = () => {
    let s = '';
    s += `<path d="M250,260L510,260L510,300C580,330 610,390 610,470L610,820Q610,880 550,880L210,880Q150,880 150,820L150,470C150,390 180,330 250,300Z" fill="#fff" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>`;
    s += `<rect x="232" y="214" width="296" height="50" rx="12" fill="#fff" stroke="${T}" stroke-width="3"/>`;
    s += `<path d="M232,240L528,240" stroke="${T}" stroke-width="1.5" stroke-dasharray="2 6"/>`;
    s += `<path d="M178,520C182,460 198,422 222,396" fill="none" stroke="${T}" stroke-width="2" stroke-linecap="round"/>`;
    s += `<rect x="230" y="360" width="300" height="70" rx="14" fill="#fff" stroke="${T}" stroke-width="2.2"/>`;
    s += texto(380, 405, 'Doy gracias por…', { fam: SERIF, size: 30, weight: 600 });
    const R = CB.rng(9);
    for (let i = 0; i < 7; i++) {
      const x = 205 + i * 58 + (R() - 0.5) * 12, y = 838 - (i % 2) * 24 - R() * 6;
      s += i % 2 ? `<path d="${CB.corazonD(x, y, 12)}" fill="#fff" stroke="${T}" stroke-width="1.8"/>` : `<path d="${CB.estrellaD(x, y, 13, 6)}" fill="#fff" stroke="${T}" stroke-width="1.8" stroke-linejoin="round"/>`;
    }
    return hoja('Mi frasco de gratitud', 'Cada día, escribe o dibuja dentro del frasco algo por lo que das gracias a Dios.', s, 'Lucas 1:46–49');
  };

  H.emanuel = () => {
    let s = '';
    [196, 576].forEach((y, i) => {
      s += `<rect x="60" y="${y}" width="640" height="340" rx="20" fill="#fff" stroke="${T}" stroke-width="2" stroke-dasharray="10 7"/>`;
      if (i === 0) {
        s += `<path d="${CB.estrellaD(380, y + 70, 40, 17)}" fill="#fff" stroke="${T}" stroke-width="2.5" stroke-linejoin="round"/>`;
        s += texto(380, y + 196, 'Emanuel', { fam: SERIF, size: 96, weight: 700, contorno: true, trazo: 2.4 });
        s += texto(380, y + 250, 'quiere decir «Dios con nosotros»', { fam: SERIF, size: 30, italic: true });
        s += texto(380, y + 300, 'Mateo 1:23', { size: 20, color: '#6b6580' });
      } else {
        s += texto(100, y + 64, 'Dios está conmigo cuando…', { anchor: 'start', fam: SERIF, size: 32, weight: 600 });
        [130, 190, 250].forEach((dy) => (s += `<path d="M100,${y + dy}L660,${y + dy}" stroke="${T}" stroke-width="1.5" stroke-dasharray="3 6"/>`));
        s += `<path d="${CB.corazonD(620, y + 70, 22)}" fill="#fff" stroke="${T}" stroke-width="2"/>`;
      }
    });
    return hoja('Tarjetas «Dios con nosotros»', 'Colorea y recorta las tarjetas. Ponlas donde las veas cada día.', s, 'Mateo 1:22–23');
  };

  H.laberinto = () => {
    const C = 8, F = 9, t = 68, x0 = (760 - C * t) / 2, y0 = 228;
    const R = CB.rng(2412);
    const vis = Array.from({ length: F }, () => Array(C).fill(false));
    const muros = [];
    for (let r = 0; r < F; r++) for (let c = 0; c < C; c++) muros.push({ r, c, n: true, s: true, e: true, o: true });
    const celda = (r, c) => muros[r * C + c];
    const pila = [[F - 1, 0]];
    vis[F - 1][0] = true;
    while (pila.length) {
      const [r, c] = pila[pila.length - 1];
      const v = [[r - 1, c, 'n', 's'], [r + 1, c, 's', 'n'], [r, c + 1, 'e', 'o'], [r, c - 1, 'o', 'e']].filter((q) => q[0] >= 0 && q[0] < F && q[1] >= 0 && q[1] < C && !vis[q[0]][q[1]]);
      if (!v.length) { pila.pop(); continue; }
      const q = v[Math.floor(R() * v.length)];
      celda(r, c)[q[2]] = false;
      celda(q[0], q[1])[q[3]] = false;
      vis[q[0]][q[1]] = true;
      pila.push([q[0], q[1]]);
    }
    celda(F - 1, 0).s = false;
    celda(0, C - 1).n = false;
    let d = '';
    muros.forEach((m) => {
      const x = x0 + m.c * t, y = y0 + m.r * t;
      if (m.n) d += `M${x},${y}h${t}`;
      if (m.o) d += `M${x},${y}v${t}`;
      if (m.r === F - 1 && m.s) d += `M${x},${y + t}h${t}`;
      if (m.c === C - 1 && m.e) d += `M${x + t},${y}v${t}`;
    });
    let s = `<path d="${d}" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"/>`;
    s += `<g class="lineart" transform="translate(${x0 + 36} ${y0 + F * t + 52}) scale(0.9)">${CB.casa(0, 0, 40, 30, { cupula: true })}</g>`;
    s += texto(x0 + 90, y0 + F * t + 50, 'Nazaret (salida)', { anchor: 'start', size: 20 });
    s += `<path d="${CB.estrellaD(x0 + C * t - 36, y0 - 40, 22, 10)}" fill="#fff" stroke="${T}" stroke-width="2.4" stroke-linejoin="round"/>`;
    s += texto(x0 + C * t - 70, y0 - 32, 'Belén (llegada)', { anchor: 'end', size: 20 });
    return hoja('Laberinto a Belén', 'Lleva a María y a José de Nazaret a Belén.', s, 'Lucas 2:4–5');
  };

  H.adorno = () => {
    let s = `<path d="${CB.estrellaD(380, 520, 290, 170)}" fill="#fff" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>`;
    s += `<circle cx="380" cy="258" r="10" fill="#fff" stroke="${T}" stroke-width="2.5"/>`;
    s += texto(380, 470, 'Jesus is', { fam: SERIF, size: 40, weight: 700, contorno: true });
    s += texto(380, 524, 'the reason', { fam: SERIF, size: 40, weight: 700, contorno: true });
    s += texto(380, 578, 'for the season', { fam: SERIF, size: 40, weight: 700, contorno: true });
    s += texto(380, 616, 'Jesús es la razón de la Navidad', { size: 18 });
    s += `<path d="${CB.estrellaD(140, 860, 64, 28)}" fill="#fff" stroke="${T}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="140" cy="806" r="5" fill="#fff" stroke="${T}" stroke-width="2"/>`;
    s += `<path d="${CB.estrellaD(620, 860, 64, 28)}" fill="#fff" stroke="${T}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="620" cy="806" r="5" fill="#fff" stroke="${T}" stroke-width="2"/>`;
    return hoja('Adorno de estrella', 'Colorea, recorta y cuelga la estrella en su árbol o junto al nacimiento.', s, 'Lucas 2:11');
  };

  H.certificado = (estado) => {
    const familia = (estado && estado.familia && estado.familia.nombre) || 'Nuestra familia';
    const n = estado ? Object.keys(estado.completados || {}).filter((k) => +k <= 24).length : 0;
    const anio = new Date().getFullYear();
    let s = `<rect width="760" height="1000" fill="${P.papel}"/>`;
    s += `<rect x="22" y="22" width="716" height="956" rx="26" fill="none" stroke="${P.oroOsc}" stroke-width="4"/>`;
    s += `<rect x="40" y="40" width="680" height="920" rx="18" fill="none" stroke="${P.oliva}" stroke-width="1.5" stroke-dasharray="2 8" stroke-linecap="round"/>`;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      s += `<path d="${CB.estrellaD(380 + Math.cos(a) * 64, 190 + Math.sin(a) * 64, 9, 4)}" fill="${P.oro}"/>`;
    }
    s += `<path d="${CB.estrellaD(380, 194, 40, 18)}" fill="${P.oro}" stroke="${P.oroOsc}" stroke-width="2" stroke-linejoin="round"/>`;
    s += texto(380, 330, 'Certificado del Camino a Belén', { fam: SERIF, size: 42, weight: 600, color: P.noche });
    s += texto(380, 400, 'Este certificado es para', { size: 22, color: '#5a5470' });
    s += texto(380, 480, familia, { fam: SERIF, size: familia.length > 22 ? 44 : 60, italic: true, weight: 600, color: P.noche });
    s += `<path d="M150,506L610,506" stroke="${P.oroOsc}" stroke-width="2"/>`;
    s += texto(380, 556, 'por caminar juntos hacia Belén para descubrir a Jesús.', { size: 22, color: '#3e3856' });
    s += texto(380, 592, n > 0 ? `Encendieron ${n} de 24 estrellas.` : 'Cada estrella fue un paso más cerca de Jesús.', { size: 22, color: '#3e3856' });
    s += texto(380, 690, 'Jesus is the reason for the season', { fam: SERIF, size: 36, italic: true, color: P.oliva });
    s += texto(380, 728, 'Jesús es la razón de la Navidad', { size: 20, color: '#5a5470' });
    s += texto(380, 820, '«Hoy les ha nacido un Salvador, que es Cristo el Señor.»', { fam: SERIF, size: 22, italic: true, color: P.noche });
    s += texto(380, 852, 'Lucas 2:11 (en palabras sencillas)', { size: 16, color: '#5a5470' });
    s += texto(380, 920, `Navidad ${anio}`, { size: 18, color: '#5a5470' });
    return `<svg class="hoja" viewBox="0 0 760 1000" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Certificado del Camino a Belén">${s}</svg>`;
  };

  CB.hojas = H;
  CB.hoja = (id, estado) => (H[id] ? H[id](estado) : '');
})();
