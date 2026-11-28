/*
 * Camino a Belén — lógica de la app.
 * Sin dependencias. El progreso se guarda en localStorage de este dispositivo.
 * Para probar otra fecha: index.html?hoy=2026-12-24
 */
(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const I = CB.icono;
  const CLAVE = 'camino-a-belen:v1';
  const TODOS = CB.DIAS.concat(CB.EXTRAS);
  const diaN = (n) => TODOS.find((d) => d.n === n);
  const BIBLIAS = [['NVI', 'Nueva Versión Internacional'], ['RVR1960', 'Reina-Valera 1960'], ['NTV', 'Nueva Traducción Viviente'], ['TLA', 'Traducción en Lenguaje Actual']];

  /* ---------- Estado ---------- */
  function porDefecto() {
    return {
      version: 1, bienvenida: false, familia: { nombre: '' }, modo: 'diciembre', inicio: null,
      completados: {}, notas: {}, cartas: {}, firma: '',
      regalo: null,
      envio: { para: '', de: '', firma: '', cartas: {} },
      ajustes: { sonido: true, movimiento: 'auto', letraGrande: false, biblia: 'NVI', vistaPrevia: false }
    };
  }
  const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const txt = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
  function limpiarCartas(c) {
    const r = {};
    Object.keys(obj(c)).forEach((k) => {
      const n = Number(k), v = c[k];
      if (Number.isInteger(n) && n >= 1 && n <= 24 && typeof v === 'string' && v.trim()) r[n] = v.trim().slice(0, 400);
    });
    return r;
  }
  function normalizar(o) {
    const d = porDefecto();
    if (!o || typeof o !== 'object') return d;
    const e = obj(o.envio), r = o.regalo && typeof o.regalo === 'object' ? o.regalo : null;
    return Object.assign(d, o, {
      familia: Object.assign(d.familia, obj(o.familia)),
      ajustes: Object.assign(d.ajustes, obj(o.ajustes)),
      completados: obj(o.completados),
      notas: obj(o.notas),
      cartas: limpiarCartas(o.cartas),
      firma: txt(o.firma, 60),
      regalo: r ? { de: txt(r.de, 60), para: txt(r.para, 60), fecha: txt(r.fecha, 30) } : null,
      envio: { para: txt(e.para, 60), de: txt(e.de, 60), firma: txt(e.firma, 60), cartas: limpiarCartas(e.cartas) },
      modo: o.modo === 'hoy' ? 'hoy' : 'diciembre'
    });
  }
  let almacenOk = true;
  function cargar() {
    try {
      const raw = localStorage.getItem(CLAVE);
      return raw ? normalizar(JSON.parse(raw)) : porDefecto();
    } catch (e) {
      almacenOk = false;
      return porDefecto();
    }
  }
  function guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(estado));
      almacenOk = true;
    } catch (e) {
      if (almacenOk) avisar('Este navegador no deja guardar el progreso. Pueden seguir, pero se borrará al cerrar.', 6000);
      almacenOk = false;
    }
  }
  let estado = cargar();
  /* Mientras se ve la vista previa de un regalo, las cartas salen del borrador en vez del camino propio. */
  let previa = null;

  /* ---------- Fechas ---------- */
  const params = new URLSearchParams(location.search);
  const fechaParam = params.get('hoy') || window.CB_FECHA_PRUEBA || '';
  const fechaPrueba = /^\d{4}-\d{2}-\d{2}$/.test(fechaParam) ? fechaParam : null;
  const deIso = (s) => { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); };
  const aIso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  function hoy() {
    if (fechaPrueba) return deIso(fechaPrueba);
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }
  const diasEntre = (a, b) => Math.round((b - a) / 86400000);
  const fmtCorto = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long' });
  const fmtLargo = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' });

  function calendario() {
    if (estado.ajustes.vistaPrevia) return { abiertos: 24, extras: true, faltan: 0 };
    const h = hoy();
    if (estado.modo === 'hoy' && estado.inicio) {
      const k = diasEntre(deIso(estado.inicio), h) + 1;
      return { abiertos: Math.max(0, Math.min(24, k)), extras: k >= 25 || !!estado.completados[24], faltan: k < 1 ? 1 - k : 0 };
    }
    const m = h.getMonth(), d = h.getDate();
    if (m === 11) return { abiertos: Math.min(d, 24), extras: d >= 25 || !!estado.completados[24], faltan: 0 };
    if (m <= 5) return { abiertos: 24, extras: true, faltan: 0 };
    return { abiertos: 0, extras: false, faltan: diasEntre(h, new Date(h.getFullYear(), 11, 1)) };
  }
  const abierto = (n) => { const c = calendario(); return n <= 24 ? n <= c.abiertos : c.extras; };
  function fechaDe(n) {
    if (n > 24) return 'Estrella sorpresa';
    if (!previa && estado.modo === 'hoy' && estado.inicio) {
      const d = deIso(estado.inicio);
      d.setDate(d.getDate() + n - 1);
      return fmtLargo.format(d);
    }
    return `${n} de diciembre`;
  }
  const hechos24 = () => CB.DIAS.filter((d) => estado.completados[d.n]).length;
  function maxHecho() { let m = 0; for (let n = 1; n <= 24; n++) if (estado.completados[n]) m = n; return m; }
  const nombreFamilia = () => {
    const n = (estado.familia.nombre || '').trim();
    if (!n) return 'Nuestra familia';
    return /^familia\s/i.test(n) ? n : 'Familia ' + n;
  };
  const urlBiblia = (ref) => `https://www.biblegateway.com/passage/?search=${encodeURIComponent(ref.replace(/–/g, '-'))}&version=${encodeURIComponent(estado.ajustes.biblia || 'NVI')}`;

  /* ---------- Preferencias ---------- */
  const mqMovimiento = matchMedia('(prefers-reduced-motion: reduce)');
  const reducido = () => estado.ajustes.movimiento === 'reducido' || mqMovimiento.matches;
  function aplicarAjustes() {
    const html = document.documentElement;
    html.classList.toggle('movimiento-reducido', estado.ajustes.movimiento === 'reducido');
    html.classList.toggle('letra-grande', !!estado.ajustes.letraGrande);
    const b = $('#btn-sonido');
    b.setAttribute('aria-pressed', String(!!estado.ajustes.sonido));
    b.innerHTML = I(estado.ajustes.sonido ? 'altavoz' : 'silencio');
  }

  /* ---------- Sonido (campanitas generadas, sin archivos) ---------- */
  const NOTAS = { abrir: [1046.5, 1568], hecho: [784, 987.8, 1174.7, 1568], cerrada: [392], gloria: [523.3, 659.3, 784, 1046.5, 1318.5, 1568, 2093] };
  const Sonido = {
    ctx: null,
    tocar(nombre, o) {
      if (!estado.ajustes.sonido) return;
      o = o || {};
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = this.ctx || new AC();
        const c = this.ctx;
        if (c.state === 'suspended') c.resume();
        const t0 = c.currentTime + 0.02, dur = o.dur || 1.3;
        NOTAS[nombre].forEach((fq, i) => {
          const t = t0 + i * (o.paso || 0.11);
          [1, 2.01].forEach((mult, k) => {
            const osc = c.createOscillator(), g = c.createGain();
            osc.type = k ? 'sine' : 'triangle';
            osc.frequency.value = fq * mult;
            const v = (o.vol || 0.05) * (k ? 0.3 : 1);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(v, t + 0.015);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            osc.connect(g).connect(c.destination);
            osc.start(t);
            osc.stop(t + dur + 0.05);
          });
        });
      } catch (e) { /* sin sonido */ }
    }
  };

  /* ---------- Lectura en voz alta ---------- */
  const Voz = {
    ok: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
    boton: null,
    voz() {
      const vs = speechSynthesis.getVoices();
      return vs.find((v) => /^es[-_](MX|US|419|CO|AR|CL|PE)/i.test(v.lang)) || vs.find((v) => /^es/i.test(v.lang)) || null;
    },
    leer(texto, boton) {
      if (!this.ok) return;
      if (this.boton === boton) { this.parar(); return; }
      this.parar();
      const u = new SpeechSynthesisUtterance(texto.replace(/—/g, ', ').replace(/[«»]/g, ''));
      const v = this.voz();
      if (v) u.voice = v;
      u.lang = v ? v.lang : 'es-MX';
      u.rate = 0.9;
      u.pitch = 1.05;
      u.onend = u.onerror = () => { if (this.boton === boton) this.marcar(null); };
      this.marcar(boton);
      speechSynthesis.speak(u);
    },
    parar() { if (this.ok) speechSynthesis.cancel(); this.marcar(null); },
    marcar(b) {
      if (this.boton && this.boton.isConnected) {
        this.boton.setAttribute('aria-pressed', 'false');
        this.boton.innerHTML = contenidoVoz(false);
      }
      this.boton = b;
      if (b) { b.setAttribute('aria-pressed', 'true'); b.innerHTML = contenidoVoz(true); }
    }
  };
  const contenidoVoz = (activo) => `${I(activo ? 'detener' : 'escuchar')}<span>${activo ? 'Detener' : 'Escuchar'}</span>`;
  const botonVoz = () => (Voz.ok ? `<button class="btn-voz" type="button" data-accion="escuchar" aria-pressed="false">${contenidoVoz(false)}</button>` : '');

  /* ---------- Avisos ---------- */
  let tAviso;
  function avisar(msg, ms) {
    const a = $('#aviso');
    a.textContent = msg;
    a.classList.add('visible');
    clearTimeout(tAviso);
    tAviso = setTimeout(() => a.classList.remove('visible'), ms || 3400);
  }

  /* ---------- Cielo ---------- */
  function pintarCielo() {
    const R = CB.rng(2024);
    let h = '';
    for (let i = 0; i < 90; i++) {
      const s = R() < 0.12 ? 3 : 1 + R() * 1.6;
      h += `<i style="left:${(R() * 100).toFixed(2)}%;top:${(R() * 100).toFixed(2)}%;--s:${s.toFixed(1)}px;--t:${(2.5 + R() * 5).toFixed(1)}s;--d:${(-R() * 6).toFixed(1)}s"></i>`;
    }
    $('.cielo-estrellas').innerHTML = h;
  }

  /* ---------- Mapa ---------- */
  let ruta, L, tFarol = null;
  const T0 = 0.035;
  const tDe = (n) => T0 + ((n - 1) * (1 - T0)) / 23;
  /* Estrellas sorpresa: los pastores junto al olivo y los sabios en el cielo (coordenadas de la pintura). */
  const EXTRAS_IMG = [{ x: 175, y: 345 }, { x: 600, y: 150 }];

  function farolSVG() {
    return `<svg viewBox="-20 -30 40 54" aria-hidden="true" focusable="false">` +
      `<circle cx="0" cy="-6" r="22" fill="url(#g-calido)"/>` +
      `<path d="M-4.5,-21a4.5,4.5 0 0,1 9,0" fill="none" stroke="#b5832a" stroke-width="2"/>` +
      `<path d="M-7,-21h14l2.5,4v13l-3.5,5h-12l-3.5-5v-13z" fill="#5f4129"/>` +
      `<path d="M-4.5,-16h9v11l-2,3h-5l-2-3z" fill="#f3d48a"/>` +
      `<path d="M0,-13c2.2,2.2 2.2,4.4 0,6.6c-2.2-2.2-2.2-4.4 0-6.6z" fill="#e3ad45"/>` +
      `<path d="M-10,1.5h20" stroke="#5f4129" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  }

  function montarMapa() {
    $('#mapa').innerHTML = CB.mapa() + '<ol class="estrellas" id="estrellas"></ol>' +
      `<div class="farolito" id="farolito" aria-hidden="true">${farolSVG()}</div>`;
    ruta = $('#ruta');
    L = ruta.getTotalLength();
    const luz = $('#ruta-luz');
    luz.style.strokeDasharray = `${L} ${L}`;
    luz.style.strokeDashoffset = String(L);
  }
  function punto(t) {
    const p = ruta.getPointAtLength(L * Math.max(0, Math.min(1, t)));
    return aPorcentaje(p);
  }
  function aPorcentaje(p) {
    const M = CB.MAPA;
    return { x: ((p.x - M.x) / M.w) * 100, y: ((p.y - M.y) / M.h) * 100 };
  }
  function estadoEstrella(n) {
    if (estado.completados[n]) return 'hecha';
    return abierto(n) ? 'lista' : 'bloqueada';
  }
  function etiquetaEstrella(d, st) {
    if (d.extra) {
      if (st === 'bloqueada') return 'Estrella sorpresa. Se enciende al completar el día 24.';
      return `Estrella sorpresa: ${d.titulo}. ${st === 'hecha' ? 'Completada.' : 'Lista para abrir.'}`;
    }
    if (st === 'bloqueada') return `Día ${d.n}. Se enciende el ${fechaDe(d.n)}.`;
    return `Día ${d.n}: ${d.titulo}. ${st === 'hecha' ? 'Completado.' : 'Listo para abrir.'}`;
  }
  function pintarEstrellas() {
    const c = calendario();
    let h = '';
    TODOS.forEach((d) => {
      const pos = d.extra ? aPorcentaje(EXTRAS_IMG[d.n - 25]) : punto(tDe(d.n));
      const st = estadoEstrella(d.n);
      const esHoy = !d.extra && d.n === c.abiertos && !estado.ajustes.vistaPrevia && st !== 'bloqueada';
      const cls = ['estrella', 'e-' + st, esHoy ? 'e-hoy' : '', d.n === 24 ? 'e-meta' : '', d.extra ? 'e-extra' : ''].join(' ');
      const num = d.extra ? I('estrella') : d.n;
      h += `<li class="paso-mapa" style="left:${pos.x.toFixed(2)}%;top:${pos.y.toFixed(2)}%">` +
        `<button type="button" class="${cls}" data-dia="${d.n}" aria-label="${esc(etiquetaEstrella(d, st))}">${CB.estrellaBoton()}<span class="estrella-num" aria-hidden="true">${num}</span></button>` +
        (esHoy ? '<span class="etiqueta-hoy" aria-hidden="true">Hoy</span>' : '') + '</li>';
    });
    $('#estrellas').innerHTML = h;
  }
  function colocar(el, t) { const p = punto(t); el.style.left = p.x + '%'; el.style.top = p.y + '%'; }
  function moverFarol(animar) {
    const m = maxHecho();
    const destino = m ? Math.max(0.006, tDe(m) - 0.013) : 0.006;
    $('#ruta-luz').style.strokeDashoffset = String(L * (1 - (m ? tDe(m) : 0)));
    const far = $('#farolito');
    if (!animar || reducido() || tFarol === null) { tFarol = destino; colocar(far, destino); return; }
    const desde = tFarol, inicio = performance.now(), dur = 1600;
    const paso = (ahora) => {
      const k = Math.min(1, (ahora - inicio) / dur);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      colocar(far, desde + (destino - desde) * e);
      if (k < 1) requestAnimationFrame(paso); else tFarol = destino;
    };
    requestAnimationFrame(paso);
  }
  function siguienteN() {
    const p = CB.DIAS.find((d) => abierto(d.n) && !estado.completados[d.n]);
    if (p) return p.n;
    return Math.max(1, calendario().abiertos);
  }
  function enfocarEstrella(n, suave) {
    const b = $(`.estrella[data-dia="${n}"]`);
    if (b) b.scrollIntoView({ block: 'center', behavior: suave && !reducido() ? 'smooth' : 'auto' });
  }

  function pintarContador() {
    $('#contador').innerHTML = `${I('estrella')}<span>${hechos24()}</span><span class="contador-de" aria-hidden="true">/24</span><span class="sr"> de 24 estrellas encendidas</span>`;
  }

  function pintarGuia() {
    const g = $('#guia');
    const vistaCamino = vistaActual === 'camino';
    g.hidden = !vistaCamino;
    if (!vistaCamino) return;
    const c = calendario();
    const pendientes = CB.DIAS.filter((d) => abierto(d.n) && !estado.completados[d.n]).map((d) => d.n);
    const prueba = fechaPrueba ? `<small>Fecha de prueba: ${fmtCorto.format(hoy())}</small>` : '';
    let texto, boton = '';
    if (hechos24() === 24) {
      texto = '¡Llegaron a Belén! <small>Jesus is the reason for the season.</small>';
      boton = `<button class="btn-principal" type="button" data-abrir="24">Celebrar</button>`;
    } else if (c.abiertos === 0) {
      texto = c.faltan === 1 ? 'El camino empieza mañana.' : `El camino empieza el 1 de diciembre. <small>Faltan ${c.faltan} días.</small>`;
      boton = `<button class="btn-principal" type="button" data-accion="empezar-hoy">Empezar hoy</button>`;
    } else if (!pendientes.length) {
      texto = c.abiertos < 24 ? '¡Estrella de hoy encendida! <small>Mañana se enciende otra.</small>' : '¡Todas las estrellas abiertas!';
    } else if (pendientes.length === 1) {
      texto = pendientes[0] === 24 ? '¡Hoy es Nochebuena! <small>La última estrella los espera en Belén.</small>' : `La estrella ${pendientes[0]} los espera.`;
      boton = `<button class="btn-principal" type="button" data-abrir="${pendientes[0]}">Abrir</button>`;
    } else {
      texto = `Tienen ${pendientes.length} estrellas listas para abrir.`;
      boton = `<button class="btn-principal" type="button" data-abrir="${pendientes[0]}">Abrir la ${pendientes[0]}</button>`;
    }
    g.innerHTML = `<p class="guia-texto">${texto}${prueba}</p>${boton}`;
  }

  /* ---------- Día ---------- */
  function htmlPasos(d, desde) {
    desde = desde || 1;
    const tipo = CB.TIPOS[d.actividad.tipo];
    const imp = d.actividad.imprimible ? CB.IMPRIMIBLES.find((x) => x.id === d.actividad.imprimible) : null;
    const pasos = [];
    if (desde <= 1) {
      pasos.push(`<li><h3 class="paso-titulo"><span class="paso-num">1</span>Leemos la historia</h3>
        <div class="relato">
          <p class="relato-etiqueta">${I('libro')}Relato de la Biblia, contado con palabras sencillas</p>
          <p class="relato-texto">${esc(d.historia)}</p>
          <p class="relato-cita"><span class="cita">${esc(d.ref)}</span><a href="${urlBiblia(d.ref)}" target="_blank" rel="noopener">Leer en la Biblia ${I('externo')}<span class="sr"> (se abre en otra pestaña)</span></a></p>
        </div></li>`);
    }
    pasos.push(`<li><h3 class="paso-titulo"><span class="paso-num">2</span>Pensamos</h3><p class="paso-texto">${esc(d.pensar)}</p></li>`);
    pasos.push(`<li><h3 class="paso-titulo"><span class="paso-num">3</span>Conversamos</h3><p class="pregunta">${esc(d.pregunta)}</p></li>`);
    pasos.push(`<li><h3 class="paso-titulo"><span class="paso-num">4</span>Hacemos</h3>
      <div class="actividad"><p class="actividad-etiqueta">${I(tipo.icono)}${tipo.nombre}: idea para hacer en casa</p><p>${esc(d.actividad.texto)}</p>
      ${imp ? `<button class="btn-secundario" type="button" data-imprimir="${imp.id}">${I('imprimir')}Imprimir «${esc(imp.titulo)}»</button>` : ''}</div></li>`);
    pasos.push(`<li><h3 class="paso-titulo"><span class="paso-num">5</span>Oramos</h3><p class="oracion">${esc(d.oracion)}</p></li>`);
    const nota = d.nota ? `<aside class="nota" aria-label="¿Lo dice la Biblia?"><h3>${I('pregunta')}¿Lo dice la Biblia?</h3><p>${esc(d.nota)}</p></aside>` : '';
    if (previa) {
      return `<ol class="pasos">${pasos.join('')}</ol>` + htmlCarta(d.n) + nota +
        `<div class="previa-fin"><p>Aquí la familia escribe su tesoro del día y enciende la estrella.</p>
          <button class="btn-principal" type="button" data-accion="cerrar">${I('izquierda')}Volver a escribir cartas</button></div>`;
    }
    return `<ol class="pasos">${pasos.join('')}</ol>` + htmlCarta(d.n) + nota +
      `<div class="tesoro"><label for="nota-${d.n}">Nuestro tesoro de hoy <span>(opcional)</span></label>
        <p class="ayuda" id="ayuda-nota-${d.n}">Escriban su respuesta o algo por lo que dan gracias. Se guardará como una estrella en «Nuestro cielo».</p>
        <textarea id="nota-${d.n}" data-nota="${d.n}" maxlength="160" rows="2" aria-describedby="ayuda-nota-${d.n}">${esc(estado.notas[d.n] || '')}</textarea></div>
      <div class="completar" data-completar="${d.n}">${htmlCompletar(d.n)}</div>`;
  }
  /* «de los abuelos», «de la tía Ana», «del abuelo Juan», «de Michelle» */
  const ARTICULO = /^(el|la|los|las|tu|tus|su|sus|mi|mis)\s/i;
  /* «Los abuelos» → «los abuelos» dentro de una frase; los nombres propios quedan igual. */
  const minusArticulo = (nombre) => {
    const t = (nombre || '').trim();
    return ARTICULO.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t;
  };
  function conDe(nombre) {
    const t = minusArticulo(nombre);
    if (!t) return '';
    if (/^el\s/.test(t)) return 'del ' + t.slice(3);
    return 'de ' + t;
  }
  const fuenteCartas = () => previa || { cartas: estado.cartas, firma: estado.firma, de: estado.regalo ? estado.regalo.de : '' };
  const cartaDe = (n) => (fuenteCartas().cartas[n] || '').trim();
  const cartaPropia = (n) => (estado.cartas[n] || '').trim();
  function firmaCartas() {
    const f = fuenteCartas();
    return f.firma.trim() || (f.de.trim() ? 'Con amor, ' + minusArticulo(f.de) : 'Con amor, su familia');
  }
  function htmlCarta(n) {
    const t = cartaDe(n);
    if (!t) return '';
    return `<aside class="carta" aria-label="Carta de la familia"><p class="carta-etiqueta">Una carta para hoy</p>` +
      `<p class="carta-texto">${esc(t)}</p><p class="carta-firma">${esc(firmaCartas())}</p></aside>`;
  }
  function htmlCompletar(n) {
    if (estado.completados[n]) {
      return `<p class="completada">${I('check')}¡Estrella encendida!</p><button class="btn-texto" type="button" data-accion="desmarcar" data-n="${n}">Desmarcar este día</button>`;
    }
    return `<button class="btn-principal btn-encender" type="button" data-accion="completar" data-n="${n}">${I('estrella')}Encender la estrella</button>` +
      `<p class="completar-ayuda">Tóquenla cuando terminen su momento en familia.</p>`;
  }
  function textoVoz(d) {
    const carta = d.n ? cartaDe(d.n) : '';
    return `${d.titulo}. ${d.historia} Para pensar: ${d.pensar} Conversemos: ${d.pregunta} Para hacer: ${d.actividad.texto} Oremos: ${d.oracion}` +
      (carta ? ` Una carta para hoy: ${carta} ${firmaCartas()}.` : '');
  }

  let ultimoFoco = null;
  let animarAlCerrar = null;
  let navegoDesdeApp = false;

  function abrirDialogo(dlg) {
    Voz.parar();
    if (!dlg.open) {
      ultimoFoco = document.activeElement;
      dlg.showModal();
    }
    document.documentElement.classList.add('con-dialogo');
  }
  function cerrarDialogo(dlg) {
    if (!dlg.open || dlg.classList.contains('cerrando')) return;
    if (reducido()) { dlg.close(); return; }
    dlg.classList.add('cerrando');
    setTimeout(() => { dlg.classList.remove('cerrando'); if (dlg.open) dlg.close(); }, 170);
  }
  function alCerrar() {
    Voz.parar();
    previa = null;
    if (!$$('dialog').some((d) => d.open)) document.documentElement.classList.remove('con-dialogo');
    if (/^#dia-/.test(location.hash)) {
      if (navegoDesdeApp) history.back();
      else history.replaceState(null, '', '#camino');
    }
    navegoDesdeApp = false;
    refrescar(animarAlCerrar);
    animarAlCerrar = null;
    const n = ultimoFoco && ultimoFoco.dataset ? ultimoFoco.dataset.dia || ultimoFoco.dataset.abrir : null;
    const destino = n ? $(`.estrella[data-dia="${n}"]`) : ultimoFoco;
    if (destino && destino.isConnected) destino.focus({ preventScroll: true });
  }

  const etiquetaCerrar = () => (previa ? 'Cerrar la vista previa' : 'Cerrar y volver al camino');

  /* Vista previa de un día del regalo que se está preparando: no exige que el día esté abierto ni guarda nada. */
  function verPrevia(n) {
    const e = estado.envio;
    previa = { cartas: e.cartas, firma: e.firma, de: e.de };
    abrirDia(n, true);
  }

  function abrirDia(n, enPrevia) {
    const d = diaN(n);
    if (!d) return;
    if (!enPrevia && !abierto(n)) {
      Sonido.tocar('cerrada', { dur: 0.5, vol: 0.04 });
      avisar(d.extra ? 'Esta estrella sorpresa se enciende al completar el día 24.' : `Esta estrella se enciende el ${fechaDe(n)}. ¡Falta poquito!`);
      const b = $(`.estrella[data-dia="${n}"]`);
      if (b && !reducido()) { b.classList.remove('sacudir'); void b.offsetWidth; b.classList.add('sacudir'); }
      if (/^#dia-/.test(location.hash)) history.replaceState(null, '', '#camino');
      return;
    }
    if (d.celebracion) { abrirCelebracion(enPrevia ? totalPaginas() - 1 : 0); return; }
    const dlg = $('#dlg-dia');
    dlg.dataset.n = n;
    if (enPrevia || !estado.completados[n]) {
      Sonido.tocar('abrir', { vol: 0.025, dur: 0.8 });
      dlg.classList.add('en-sobre');
      dlg.innerHTML = `<div class="sobre">
        <div class="sobre-barra"><button class="btn-icono" type="button" data-accion="cerrar" aria-label="${etiquetaCerrar()}">${I('cerrar')}</button>
          ${previa ? `<p class="previa-aviso">Vista previa: así verán el día ${d.n}</p>` : ''}</div>
        <div class="sobre-centro">
          <p class="sobre-fecha">${d.extra ? 'Después de Navidad' : esc(fechaDe(d.n))}</p>
          <h2 class="sobre-titulo" id="dia-titulo">${d.extra ? 'Estrella sorpresa' : 'Día ' + d.n}</h2>
          <button class="sobre-pergamino" type="button" data-accion="abrir-pergamino" aria-label="Romper el sello y leer la historia"><img src="img/pergamino.jpg" alt="" width="760" height="495"></button>
          <p class="sobre-ayuda" aria-hidden="true">Toquen el sello para abrir</p>
          ${cartaDe(n) ? `<p class="sobre-carta">Hoy hay una carta ${esc(conDe(fuenteCartas().de) || 'de su familia')} adentro</p>` : ''}
        </div></div>`;
      abrirDialogo(dlg);
      dlg.scrollTop = 0;
      $('.sobre-pergamino', dlg).focus({ preventScroll: true });
      return;
    }
    Sonido.tocar('abrir', { vol: 0.035 });
    pintarHojaDia(d, false);
    abrirDialogo(dlg);
    dlg.scrollTop = 0;
  }

  function abrirPergamino() {
    const dlg = $('#dlg-dia');
    const sobre = $('.sobre', dlg);
    if (!sobre || sobre.classList.contains('abriendo')) return;
    const d = diaN(Number(dlg.dataset.n));
    Sonido.tocar('hecho', { vol: 0.03, paso: 0.07, dur: 1 });
    const mostrar = () => {
      pintarHojaDia(d, true);
      dlg.scrollTop = 0;
      const t = $('#dia-titulo', dlg);
      t.setAttribute('tabindex', '-1');
      t.focus({ preventScroll: true });
    };
    if (reducido()) { mostrar(); return; }
    sobre.classList.add('abriendo');
    setTimeout(mostrar, 680);
  }

  function pintarHojaDia(d, entra) {
    const dlg = $('#dlg-dia');
    dlg.classList.remove('en-sobre');
    dlg.innerHTML = `<div class="hd${entra && !reducido() ? ' entra' : ''}">
      <div class="hd-barra">
        <button class="btn-icono" type="button" data-accion="cerrar" aria-label="${etiquetaCerrar()}">${I('cerrar')}</button>
        <p class="hd-fecha">${d.extra ? 'Estrella sorpresa' : 'Día ' + d.n}<span>${d.extra ? 'Después de Navidad' : esc(fechaDe(d.n))}</span></p>
        ${botonVoz()}
      </div>
      <div class="hd-cuerpo">
        <figure class="hd-escena">${CB.escena(d.escena)}<figcaption>Ilustración imaginada</figcaption></figure>
        <h2 class="hd-titulo" id="dia-titulo">${esc(d.titulo)}</h2>
        <p class="hd-tiempo">${I('reloj')}De 3 a 5 minutos en familia</p>
        ${htmlPasos(d, 1)}
      </div></div>`;
  }

  function completar(n, contenedor) {
    estado.completados[n] = new Date().toISOString();
    guardar();
    Sonido.tocar('hecho');
    contenedor.innerHTML = htmlCompletar(n);
    const p = $('.completada', contenedor);
    if (p && !reducido()) p.classList.add('estalla');
    pintarContador();
    const pieza = n <= 24 ? CB.NACIMIENTO[n - 1].id : null;
    if (pieza) { piezaNueva = pieza; marcarPestanaNueva(true); }
    if (n === 24) { mostrarFinal(); return; }
    avisar(pieza ? `¡Estrella ${n} encendida! ${textoLlegada(pieza)}` : '¡Estrella sorpresa encendida!', 4200);
    animarAlCerrar = n;
    setTimeout(() => cerrarDialogo($('#dlg-dia')), reducido() ? 400 : 1000);
  }
  function desmarcar(n, contenedor) {
    delete estado.completados[n];
    guardar();
    contenedor.innerHTML = htmlCompletar(n);
    pintarContador();
    avisar(`Día ${n} desmarcado.`);
  }

  /* ---------- Celebración del día 24 ---------- */
  let celPagina = 0;
  const DIA24 = () => diaN(24);
  const totalPaginas = () => DIA24().paginas.length + 2;

  function lluviaHTML() {
    const R = CB.rng(Date.now() % 1000);
    const colores = ['#f3d48a', '#e3ad45', '#fff6df', '#f6ecd6'];
    let h = '';
    for (let i = 0; i < 26; i++) {
      h += `<i style="--x:${(R() * 100).toFixed(1)}%;--s:${(8 + R() * 14).toFixed(0)}px;--t:${(6 + R() * 6).toFixed(1)}s;--d:${(-R() * 10).toFixed(1)}s;--c:${colores[i % 4]}"></i>`;
    }
    return `<div class="lluvia" aria-hidden="true">${h}</div>`;
  }

  function abrirCelebracion(pagina) {
    const dlg = $('#dlg-celebracion');
    celPagina = pagina || 0;
    pintarCelebracion(true);
    abrirDialogo(dlg);
    Sonido.tocar('gloria', { paso: 0.14, dur: 1.8, vol: 0.04 });
  }

  function pintarCelebracion(entra) {
    const d = DIA24();
    const dlg = $('#dlg-celebracion');
    const total = totalPaginas();
    const i = celPagina;
    let cuerpo, lectura = '';
    if (i < d.paginas.length) {
      const p = d.paginas[i];
      lectura = p.texto;
      cuerpo = `<figure class="cel-escena">${CB.escena(p.escena)}</figure>
        <p class="cel-texto">${esc(p.texto)}</p>
        <p class="cel-cita"><span class="cita">${esc(p.ref)}</span>Relato de la Biblia en palabras sencillas <a href="${urlBiblia(p.ref)}" target="_blank" rel="noopener">Leer ${I('externo')}<span class="sr"> en la Biblia (se abre en otra pestaña)</span></a></p>`;
    } else if (i === d.paginas.length) {
      lectura = 'Jesus is the reason for the season. Jesús es la razón de la Navidad.';
      cuerpo = `<div class="razon">
        <div class="razon-estrella" aria-hidden="true"><svg viewBox="-50 -50 100 100"><path d="${CB.estrellaD(0, 0, 48, 20, 8)}" fill="#fff6df"/><path d="${CB.estrellaD(0, 0, 30, 13)}" fill="#f3d48a"/></svg></div>
        <p class="razon-en" lang="en">Jesus is the reason for the season</p>
        <p class="razon-es">Jesús es la razón de la Navidad.</p>
        <p class="razon-ref">«Hoy les ha nacido un Salvador» (Lucas 2:11)</p>
      </div>`;
    } else {
      lectura = textoVoz(d);
      cuerpo = estado.completados[24] && !previa ? htmlFinal() : `<section class="cel-familia" aria-labelledby="cel-fam-t"><h2 id="cel-fam-t">Ahora, en familia</h2>${htmlPasos(d, 2)}</section>`;
    }
    dlg.classList.toggle('gloria', i >= 1 && i <= d.paginas.length);
    const puntos = Array.from({ length: total }, (_, k) => `<span ${k === i ? 'aria-current="step"' : ''}></span>`).join('');
    dlg.innerHTML = `<div class="cel">
      ${i === d.paginas.length ? lluviaHTML() : ''}
      <div class="cel-barra">
        <button class="btn-icono" type="button" data-accion="cerrar" aria-label="${etiquetaCerrar()}">${I('cerrar')}</button>
        <p class="hd-fecha">Día 24: ¡Jesús nació!<span>${previa ? 'Vista previa, ' : ''}Página ${i + 1} de ${total}</span></p>
        ${botonVoz()}
      </div>
      <div class="cel-pagina" ${entra ? 'data-entra' : ''} data-lectura="${esc(lectura)}">${cuerpo}</div>
      <div class="cel-nav">
        <button class="btn-secundario" type="button" data-accion="anterior" ${i === 0 ? 'disabled' : ''}>${I('izquierda')}<span class="nav-txt">Anterior</span></button>
        <div class="puntos" aria-hidden="true">${puntos}</div>
        ${i === total - 1 ? '<span></span>' : `<button class="btn-principal" type="button" data-accion="siguiente">Siguiente${I('derecha')}</button>`}
      </div></div>`;
    dlg.scrollTop = 0;
    const foco = $('.cel-pagina', dlg);
    foco.setAttribute('tabindex', '-1');
  }

  function irPagina(delta) {
    const nueva = Math.max(0, Math.min(totalPaginas() - 1, celPagina + delta));
    if (nueva === celPagina) return;
    Voz.parar();
    celPagina = nueva;
    pintarCelebracion(true);
    if (celPagina === DIA24().paginas.length) Sonido.tocar('gloria', { paso: 0.12, dur: 1.6, vol: 0.035 });
    else Sonido.tocar('abrir', { vol: 0.025 });
    $('.cel-pagina', $('#dlg-celebracion')).focus({ preventScroll: true });
  }

  function htmlCieloFamilia() {
    const notas = Object.keys(estado.notas).map(Number).filter((n) => (estado.notas[n] || '').trim()).sort((a, b) => a - b);
    if (!notas.length) return `<div class="cielo-familia"><p class="cielo-vacio">Cuando escriban algo en «Nuestro tesoro de hoy», aparecerá aquí como una estrella.</p></div>`;
    const botones = notas.map((n) => {
      const R = CB.rng(n * 97 + 13);
      const x = 8 + ((n - 1) / 25) * 84 + (R() - 0.5) * 6, y = 14 + R() * 70;
      const d = diaN(n);
      return `<button type="button" data-tesoro="${n}" aria-pressed="false" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%" aria-label="Tesoro del ${d.extra ? 'día sorpresa' : 'día ' + n}"></button>`;
    }).join('');
    return `<div class="cielo-familia">${botones}</div><p class="cielo-lectura" aria-live="polite">Toquen una estrella para leer su tesoro.</p>`;
  }

  function htmlFinal() {
    return `<div class="final">
      <h2>¡Llegaron a Belén!</h2>
      <p>${esc(nombreFamilia())} caminó hasta Belén para descubrir a Jesús. Encendieron ${hechos24()} de 24 estrellas.</p>
      <figure class="nac-escena">${CB.nacimiento(piezasTiene(), { titulo: 'El nacimiento que armaron en familia' })}</figure>
      <p lang="en"><strong>Jesus is the reason for the season.</strong></p>
      <section class="panel panel--noche" aria-labelledby="cielo-final-t" style="text-align:left">
        <h2 id="cielo-final-t">Nuestro cielo</h2>
        <p>Estos son los tesoros que guardaron en el camino.</p>
        ${htmlCieloFamilia()}
      </section>
      <div class="acciones">
        <button class="btn-principal" type="button" data-imprimir="certificado">${I('imprimir')}Imprimir certificado</button>
        <button class="btn-secundario" type="button" data-accion="ver-sorpresas">${I('estrella')}Ver estrellas sorpresa</button>
        <button class="btn-secundario" type="button" data-accion="ir-preparar">${I('corazon')}Regalar este camino a otra familia</button>
        <button class="btn-secundario" type="button" data-accion="cerrar">Volver al camino</button>
      </div></div>`;
  }

  function mostrarFinal() {
    const pag = $('.cel-pagina', $('#dlg-celebracion'));
    if (!pag) return;
    setTimeout(() => {
      pag.innerHTML = htmlFinal();
      pag.dataset.lectura = `¡Llegaron a Belén! Jesus is the reason for the season.`;
      Sonido.tocar('gloria', { paso: 0.1, dur: 2, vol: 0.04 });
      pag.focus({ preventScroll: true });
      $('#dlg-celebracion').scrollTop = 0;
    }, reducido() ? 200 : 900);
    animarAlCerrar = 24;
  }

  /* ---------- Nuestro nacimiento ---------- */
  let piezaNueva = null;
  const esLuz = (id) => /^luz/.test(id);
  const piezasTiene = () => CB.NACIMIENTO.filter((p) => estado.completados[p.n]).map((p) => p.id);
  function textoLlegada(id) {
    if (esLuz(id)) return 'Se encendió una luz en el nacimiento.';
    if (id === 'jesus') return '¡El niño Jesús llegó al pesebre!';
    const f = CB.FIGURAS[id];
    return `${f.nombre} llegó al nacimiento.`;
  }
  function marcarPestanaNueva(si) {
    const a = $('.pestanas a[data-vista="nacimiento"]');
    if (a) a.classList.toggle('con-nuevo', si);
  }
  function pintarNacimiento() {
    const tiene = piezasTiene();
    const set = new Set(tiene);
    const nueva = piezaNueva;
    piezaNueva = null;
    marcarPestanaNueva(false);
    const luces = CB.NACIMIENTO.filter((p) => esLuz(p.id));
    const lucesTiene = luces.filter((p) => set.has(p.id)).length;
    const figuras = CB.NACIMIENTO.filter((p) => !esLuz(p.id));
    const nombres = figuras.filter((p) => set.has(p.id)).map((p) => CB.FIGURAS[p.id].nombre.toLowerCase());
    const desc = tiene.length
      ? `Nuestro nacimiento: ${lucesTiene} ${lucesTiene === 1 ? 'luz' : 'luces'} en la ventana${nombres.length ? ', ' + nombres.join(', ') : ''}.`
      : 'Nuestro nacimiento: un cuarto vacío con un pesebre, esperando.';
    const item = (llega, mini, titulo, detalle, idVer) => {
      const dentro = `<span class="pieza-mini" aria-hidden="true">${mini}</span><span><strong>${titulo}</strong><small>${detalle}</small></span>`;
      return idVer ? `<li><button type="button" class="pieza si" data-ver-pieza="${idVer}">${dentro}</button></li>` : `<li><div class="pieza${llega ? ' si' : ''}">${dentro}</div></li>`;
    };
    let lis = item(false, CB.piezaMini('luz1'), 'Luces en la ventana', `${lucesTiene} de ${luces.length} encendidas`, lucesTiene ? 'luces' : null);
    figuras.forEach((p) => {
      const f = CB.FIGURAS[p.id];
      lis += set.has(p.id)
        ? item(true, CB.piezaMini(p.id), esc(f.nombre), `Día ${p.n}, ${f.ref}`, p.id)
        : item(false, CB.piezaMini(p.id), 'Sorpresa', `Llega el día ${p.n}`, null);
    });
    const total = tiene.length;
    $('#vista-nacimiento').innerHTML = `<div class="libro">
      <header class="vista-cabecera nac-cabecera"><h1 id="titulo-nacimiento">Nuestro nacimiento</h1>
        <p>Cada estrella que encienden trae algo al pesebre: una luz, una oveja, un ángel, María, José. La noche del 24 llega el niño Jesús.</p></header>
      <div class="nac-cuerpo">
        <figure class="nac-escena" id="nac-escena">${CB.nacimiento(tiene, { nueva: reducido() ? null : nueva, titulo: desc })}</figure>
        <div class="nac-lado">
          <p class="nac-cuenta">${total === 24 ? '¡Está completo!' : total === 0 ? 'Todavía está vacío' : `${total} de 24`}<small>${total === 0 ? 'Enciendan la primera estrella para empezar a armarlo.' : total === 24 ? 'Las 24 piezas están en el pesebre.' : 'piezas en el pesebre'}</small></p>
          <ul class="nac-piezas" aria-label="Piezas del nacimiento">${lis}</ul>
          <p class="nac-nota"><strong>¿Lo dice la Biblia?</strong> Lucas 2 cuenta que María y José estaban en Belén, que María envolvió a Jesús en pañales y lo acostó en un pesebre, y que los ángeles dieron la noticia a unos pastores que cuidaban sus rebaños en el campo. Las luces de la ventana y la forma de las figuras son imaginadas. Las ovejas recuerdan esos rebaños: la Biblia no dice qué animales había junto al pesebre.</p>
        </div>
      </div></div>`;
  }
  function verPieza(id) {
    const esc_ = $('#nac-escena');
    if (!esc_) return;
    const gs = id === 'luces' ? $$('[data-pieza^="luz"]', esc_) : $$(`[data-pieza="${id}"]`, esc_);
    $$('.pieza-marcada', esc_).forEach((g) => g.classList.remove('pieza-marcada'));
    void esc_.offsetWidth;
    gs.forEach((g) => g.classList.add('pieza-marcada'));
    const r = esc_.getBoundingClientRect();
    if (r.bottom < 80 || r.top > innerHeight - 80) esc_.scrollIntoView({ block: 'center', behavior: reducido() ? 'auto' : 'smooth' });
    Sonido.tocar('abrir', { vol: 0.02, dur: 0.8 });
    setTimeout(() => gs.forEach((g) => g.classList.remove('pieza-marcada')), 2600);
  }

  /* ---------- Imprimir ---------- */
  function imprimir(id) {
    const zona = $('#zona-impresion');
    const est = Object.assign({}, estado, { familia: { nombre: nombreFamilia() } });
    zona.innerHTML = CB.hoja(id, est);
    document.body.classList.add('con-hoja');
    const limpiar = () => { document.body.classList.remove('con-hoja'); window.removeEventListener('afterprint', limpiar); };
    window.addEventListener('afterprint', limpiar);
    setTimeout(() => window.print(), 60);
  }

  /* ---------- Imprimibles ---------- */
  let imprimiblesPintados = false;
  function pintarImprimibles() {
    const est = Object.assign({}, estado, { familia: { nombre: nombreFamilia() } });
    const lis = CB.IMPRIMIBLES.map((p) => `<li class="tarjeta-hoja">
      <div class="miniatura" aria-hidden="true">${CB.hoja(p.id, est)}</div>
      <h2>${esc(p.titulo)}</h2>
      <p>${esc(p.desc)} ${p.id === 'certificado' ? 'Para el final del camino.' : p.dia > 24 ? 'Para después de Navidad.' : 'Para el día ' + p.dia + '.'}</p>
      <button class="btn-principal" type="button" data-imprimir="${p.id}" aria-label="Imprimir ${esc(p.titulo)}">${I('imprimir')}Imprimir</button>
    </li>`).join('');
    $('#vista-imprimibles').innerHTML = `<div class="libro">
      <header class="vista-cabecera"><h1 id="titulo-imprimibles">Para imprimir</h1>
      <p>Hojas para colorear, recortar y jugar. Se imprimen en tamaño carta o A4.</p></header>
      <ul class="rejilla-hojas">${lis}</ul></div>`;
    imprimiblesPintados = true;
  }

  /* ---------- Familia ---------- */
  function interruptor(id, activo, etiqueta, ayuda) {
    return `<div class="ajuste ajuste-fila"><span id="${id}-t">${etiqueta}${ayuda ? `<small>${ayuda}</small>` : ''}</span>
      <button class="interruptor" type="button" role="switch" id="${id}" aria-checked="${activo}" aria-labelledby="${id}-t"></button></div>`;
  }
  let diaCarta = null;
  let verCartasRegalo = false;
  function htmlCartasDias() {
    const con = CB.DIAS.filter((d) => cartaPropia(d.n));
    if (!con.length) return '<li>Ninguno todavía</li>';
    return con.map((d) => `<li class="si">${d.n}</li>`).join('');
  }
  function htmlPanelCartas() {
    const r = estado.regalo;
    const total = CB.DIAS.filter((d) => cartaPropia(d.n)).length;
    if (r && !verCartasRegalo) {
      return `<section class="panel" aria-labelledby="cartas-t">
        <h2 id="cartas-t">Cartas para los niños</h2>
        <p>${total ? `${total === 1 ? 'Una carta' : total + ' cartas'} ${esc(conDe(r.de) || 'de su familia')} ${total === 1 ? 'los espera' : 'los esperan'} en el camino. Cada una se abre en su día, dentro del pergamino.` : 'Este camino llegó como regalo, sin cartas.'}</p>
        <button class="btn-texto" type="button" data-accion="ver-cartas-regalo">Leer y cambiar las cartas</button>
      </section>`;
    }
    return `<section class="panel" aria-labelledby="cartas-t">
        <h2 id="cartas-t">Cartas para los niños</h2>
        <p>Escriban una nota corta para un día: un ánimo, un recuerdo o una promesa. Aparece escrita a mano al final de la historia, y el pergamino les avisa que hay carta adentro.</p>
        <div class="cartas-editor">
          <div class="ajuste"><label for="carta-dia">¿Para qué día?</label>
            <select id="carta-dia">${CB.DIAS.map((d) => `<option value="${d.n}" ${d.n === diaCarta ? 'selected' : ''}>Día ${d.n}: ${esc(d.titulo)}${cartaPropia(d.n) ? ' (con carta)' : ''}</option>`).join('')}</select></div>
          <div class="ajuste"><label for="carta-texto">La carta</label>
            <textarea id="carta-texto" maxlength="400" rows="4" placeholder="Hoy pensé en ustedes cuando…">${esc(estado.cartas[diaCarta] || '')}</textarea></div>
          <div class="ajuste"><label for="carta-firma">Firma para todas las cartas</label>
            <input id="carta-firma" type="text" maxlength="60" autocomplete="off" placeholder="Con amor, mamá y papá" value="${esc(estado.firma)}"></div>
          <p class="ajuste-ayuda">Se guarda sola mientras escriben. Días con carta:</p>
          <ul class="cartas-dias" id="cartas-dias">${htmlCartasDias()}</ul>
        </div>
      </section>`;
  }
  function htmlPanelRegalar() {
    const e = estado.envio;
    const n = CB.DIAS.filter((d) => (e.cartas[d.n] || '').trim()).length;
    const enCurso = n || e.para.trim();
    return `<section class="panel panel--regalo" aria-labelledby="regalar-t">
        <h2 id="regalar-t">Regalen este camino</h2>
        <p>${enCurso
          ? `Están preparando un camino${e.para.trim() ? ' para ' + esc(e.para.trim()) : ''}${n ? `, con ${n === 1 ? 'una carta' : n + ' cartas'}` : ''}.`
          : 'Preparen un camino con cartas para otra familia, como nietos, sobrinos o ahijados, y envíenselo con un link.'}</p>
        <a class="btn-principal" href="#preparar">${I('corazon')}${enCurso ? 'Seguir preparando' : 'Preparar un regalo'}</a>
      </section>`;
  }
  function pintarFamilia() {
    if (diaCarta === null) diaCarta = Math.min(24, siguienteN());
    const a = estado.ajustes;
    const hechos = hechos24();
    const fila = CB.DIAS.map((d) => `<li class="${estado.completados[d.n] ? 'si' : ''}"><span>${d.n}</span></li>`).join('');
    const inicioTxt = estado.modo === 'hoy' && estado.inicio ? `Empezaron el ${fmtLargo.format(deIso(estado.inicio))}.` : '';
    $('#vista-familia').innerHTML = `<div class="libro">
      <header class="vista-cabecera"><h1 id="titulo-familia">${esc(nombreFamilia())}</h1>
        <p>${hechos === 0 ? 'Todavía no encienden ninguna estrella.' : hechos === 24 ? '¡Encendieron las 24 estrellas!' : `Llevan ${hechos} de 24 estrellas encendidas.`}</p></header>

      <section class="panel" aria-label="Estrellas encendidas"><ul class="fila-estrellas">${fila}</ul></section>

      <section class="panel panel--noche" aria-labelledby="cielo-t">
        <h2 id="cielo-t">Nuestro cielo</h2>
        <p>Cada tesoro que escriben al final de un día se convierte en una estrella.</p>
        ${htmlCieloFamilia()}
      </section>

      ${htmlPanelCartas()}

      ${htmlPanelRegalar()}

      <section class="panel" aria-labelledby="adultos-t">
        <h2 id="adultos-t">Para los adultos</h2>
        <ul class="para-adultos">
          <li>Cada día toma de 3 a 5 minutos: lean la historia, piensen, conversen, hagan la actividad y oren juntos.</li>
          <li><strong>La historia</strong> es un relato de la Biblia contado con palabras sencillas, con su cita para leerlo completo en su Biblia. Se basa sobre todo en Lucas 1–2 y Mateo 1–2.</li>
          <li><strong>Las preguntas, actividades y oraciones</strong> son ideas para aplicar la historia en casa. No son parte del relato bíblico.</li>
          <li><strong>Las ilustraciones son imaginadas.</strong> Las notas «¿Lo dice la Biblia?» separan lo que dice el texto de lo que viene de la tradición.</li>
          <li><strong>El nacimiento</strong> se arma con las figuras que menciona Lucas 2. Las luces de la ventana son un adorno imaginado.</li>
          <li>El progreso se guarda solo en este dispositivo y navegador. Pueden descargar una copia en los ajustes.</li>
        </ul>
      </section>

      <section class="panel" aria-labelledby="ajustes-t">
        <h2 id="ajustes-t">Ajustes</h2>
        <div class="ajuste"><label for="aj-nombre">Nombre de la familia</label>
          <input id="aj-nombre" type="text" maxlength="40" autocomplete="off" placeholder="Por ejemplo: Pérez" value="${esc(estado.familia.nombre)}"></div>
        <fieldset class="ajuste"><legend>¿Cómo se encienden las estrellas?</legend>
          <div class="opciones">
            <label class="opcion"><input type="radio" name="aj-modo" value="diciembre" ${estado.modo === 'diciembre' ? 'checked' : ''}><span><strong>Del 1 al 24 de diciembre</strong>Una estrella por día hasta Nochebuena.</span></label>
            <label class="opcion"><input type="radio" name="aj-modo" value="hoy" ${estado.modo === 'hoy' ? 'checked' : ''}><span><strong>Una por día desde que empezamos</strong>${inicioTxt || 'La primera estrella se enciende hoy.'}</span></label>
          </div>
          ${estado.modo === 'hoy' ? `<p class="ajuste-ayuda"><button class="btn-texto" type="button" data-accion="reiniciar-inicio">Empezar de nuevo hoy</button></p>` : ''}
        </fieldset>
        ${interruptor('aj-sonido', !!a.sonido, 'Sonidos', 'Campanitas al abrir y encender estrellas.')}
        <fieldset class="ajuste"><legend>Movimiento</legend>
          <div class="opciones">
            <label class="opcion"><input type="radio" name="aj-mov" value="auto" ${a.movimiento !== 'reducido' ? 'checked' : ''}><span><strong>Como el dispositivo</strong>Respeta la opción de movimiento reducido del sistema.</span></label>
            <label class="opcion"><input type="radio" name="aj-mov" value="reducido" ${a.movimiento === 'reducido' ? 'checked' : ''}><span><strong>Siempre reducido</strong>Sin estrellas que titilan ni animaciones.</span></label>
          </div></fieldset>
        ${interruptor('aj-letra', !!a.letraGrande, 'Letra grande')}
        <div class="ajuste"><label for="aj-biblia">Biblia para los enlaces «Leer en la Biblia»</label>
          <select id="aj-biblia">${BIBLIAS.map((b) => `<option value="${b[0]}" ${a.biblia === b[0] ? 'selected' : ''}>${b[1]}</option>`).join('')}</select>
          <p class="ajuste-ayuda">Los enlaces abren el pasaje completo en BibleGateway.</p></div>
        ${interruptor('aj-previa', !!a.vistaPrevia, 'Vista previa para adultos', 'Abre todos los días para prepararlos con anticipación.')}
        <div class="ajuste"><span class="ajuste-titulo"><strong>Copia de seguridad</strong></span>
          <p class="ajuste-ayuda">Guarden el progreso en un archivo o recupérenlo en otro dispositivo.</p>
          <div class="acciones-fila" style="margin-top:10px">
            <button class="btn-secundario" type="button" data-accion="exportar">${I('descargar')}Descargar copia</button>
            <button class="btn-secundario" type="button" data-accion="importar">${I('subir')}Recuperar copia</button>
            <input type="file" id="aj-archivo" accept="application/json,.json" hidden>
          </div></div>
        <div class="ajuste"><button class="btn-secundario" type="button" data-accion="borrar">${I('reiniciar')}Borrar todo el progreso</button></div>
      </section>
      <p class="creditos">Camino a Belén: 24 días para descubrir a Jesús</p>
    </div>`;
  }

  function enlazarFamilia() {
    const v = $('#vista-familia');
    let tCarta;
    v.addEventListener('input', (e) => {
      if (e.target.id === 'carta-texto' || e.target.id === 'carta-firma') {
        const t = e.target;
        clearTimeout(tCarta);
        tCarta = setTimeout(() => {
          if (t.id === 'carta-firma') estado.firma = t.value.slice(0, 60);
          else {
            const val = t.value.trim().slice(0, 400);
            if (val) estado.cartas[diaCarta] = val; else delete estado.cartas[diaCarta];
            $('#cartas-dias').innerHTML = htmlCartasDias();
            const op = $(`#carta-dia option[value="${diaCarta}"]`);
            const d = diaN(diaCarta);
            if (op) op.textContent = `Día ${d.n}: ${d.titulo}${val ? ' (con carta)' : ''}`;
          }
          guardar();
        }, 300);
        return;
      }
      if (e.target.id === 'aj-nombre') {
        estado.familia.nombre = e.target.value.slice(0, 40);
        guardar();
        $('#titulo-familia').textContent = nombreFamilia();
        imprimiblesPintados = false;
      }
    });
    v.addEventListener('change', (e) => {
      const t = e.target;
      if (t.id === 'carta-dia') {
        diaCarta = Number(t.value);
        $('#carta-texto').value = estado.cartas[diaCarta] || '';
      } else if (t.name === 'aj-modo') {
        estado.modo = t.value;
        if (t.value === 'hoy' && !estado.inicio) estado.inicio = aIso(hoy());
        if (t.value === 'hoy') estado.inicio = estado.inicio || aIso(hoy());
        guardar(); refrescar(); pintarFamilia();
        avisar(t.value === 'hoy' ? 'Las estrellas se encienden una por día desde que empezaron.' : 'Las estrellas siguen el calendario de diciembre.');
      } else if (t.name === 'aj-mov') {
        estado.ajustes.movimiento = t.value; guardar(); aplicarAjustes();
      } else if (t.id === 'aj-biblia') {
        estado.ajustes.biblia = t.value; guardar();
      } else if (t.id === 'aj-archivo' && t.files && t.files[0]) {
        const lector = new FileReader();
        lector.onload = () => {
          try {
            const datos = JSON.parse(lector.result);
            if (!datos || typeof datos.completados !== 'object') throw new Error('formato');
            if (!confirm('¿Reemplazar el progreso actual con esta copia?')) return;
            estado = normalizar(datos);
            estado.bienvenida = true;
            guardar(); aplicarAjustes(); refrescar(); pintarFamilia();
            avisar('Copia recuperada.');
          } catch (err) {
            avisar('Ese archivo no es una copia de Camino a Belén.');
          }
        };
        lector.readAsText(t.files[0]);
        t.value = '';
      }
    });
    v.addEventListener('click', (e) => {
      const sw = e.target.closest('.interruptor');
      if (sw) {
        const activo = sw.getAttribute('aria-checked') !== 'true';
        if (sw.id === 'aj-sonido') { estado.ajustes.sonido = activo; if (activo) Sonido.tocar('abrir', { vol: 0.03 }); }
        if (sw.id === 'aj-letra') estado.ajustes.letraGrande = activo;
        if (sw.id === 'aj-previa') {
          if (activo) {
            const x = 6 + Math.floor(Math.random() * 6), y = 7 + Math.floor(Math.random() * 6);
            const r = prompt(`Para adultos: ¿cuánto es ${x} + ${y}?`);
            if (r === null) return;
            if (Number(r) !== x + y) { avisar('Esa no es la respuesta. La vista previa sigue apagada.'); return; }
          }
          estado.ajustes.vistaPrevia = activo;
          refrescar();
          avisar(activo ? 'Vista previa: todos los días están abiertos.' : 'Vista previa apagada.');
        }
        sw.setAttribute('aria-checked', String(activo));
        guardar(); aplicarAjustes();
      }
    });
  }

  function exportar() {
    const blob = new Blob([JSON.stringify(estado, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'camino-a-belen-copia.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  function empezarHoy() {
    estado.modo = 'hoy';
    estado.inicio = aIso(hoy());
    guardar();
    refrescar();
    if (vistaActual === 'familia') pintarFamilia();
    avisar('¡Listo! La primera estrella ya está encendida.');
    setTimeout(() => enfocarEstrella(1, true), 200);
  }

  /* ---------- Regalar el camino ----------
   * Quien regala escribe las cartas aquí (estado.envio, separado de las cartas de su propio camino).
   * El link lleva todo dentro, comprimido, después de «#regalo=». Lo que va después de # nunca
   * llega a ningún servidor: se lee solo en el teléfono que abre el link. */
  let diaEnvio = 1;
  let tEnvio;
  let ultimoLink = '';
  const cartaEnvio = (n) => (estado.envio.cartas[n] || '').trim();
  const totalEnvio = () => CB.DIAS.filter((d) => cartaEnvio(d.n)).length;
  const textoCuentaEnvio = () => `${totalEnvio()} de 24 días con carta`;
  const firmaSugerida = () => (estado.envio.de.trim() ? 'Con amor, ' + minusArticulo(estado.envio.de) : 'Con amor, …');
  /* Guarda lo que quedó pendiente de escribir (también al cerrar la pestaña). */
  function guardarEnvio() {
    if (!tEnvio) return;
    clearTimeout(tEnvio);
    tEnvio = null;
    guardar();
  }

  function htmlDiasEnvio() {
    return CB.DIAS.map((d) => {
      const con = !!cartaEnvio(d.n);
      return `<li><button type="button" class="prep-dia${con ? ' con' : ''}" data-dia-envio="${d.n}" aria-pressed="${d.n === diaEnvio}" aria-label="Día ${d.n}${con ? ', con carta' : ''}">${d.n}</button></li>`;
    }).join('');
  }
  function htmlEditorEnvio() {
    const d = diaN(diaEnvio);
    const t = estado.envio.cartas[diaEnvio] || '';
    return `<div class="prep-dia-info">
        <p class="prep-num">Día ${d.n}</p>
        <h3 class="prep-titulo">${esc(d.titulo)}</h3>
        <p class="prep-ref">Ese día leen ${esc(d.ref)}</p>
      </div>
      <div class="carta carta--editable">
        <label class="carta-etiqueta" for="env-carta">Una carta para hoy</label>
        <textarea id="env-carta" maxlength="400" rows="5" placeholder="Hoy pensé en ustedes cuando…" aria-describedby="env-ayuda">${esc(t)}</textarea>
        <input class="carta-firma-campo" id="env-firma" type="text" maxlength="60" autocomplete="off" aria-label="Firma, la misma en todas las cartas" placeholder="${esc(firmaSugerida())}" value="${esc(estado.envio.firma)}">
      </div>
      <p class="ajuste-ayuda prep-ayuda" id="env-ayuda"><span id="env-letras">${t.length}</span> de 400 letras. La firma es la misma en todas las cartas. Todo se guarda solo.</p>
      <div class="prep-acciones">
        <button class="btn-secundario" type="button" data-previa="${d.n}">${I('ojo')}Ver cómo se ve</button>
        ${d.n < 24
          ? `<button class="btn-principal" type="button" data-accion="dia-envio-siguiente">Seguir con el día ${d.n + 1}${I('derecha')}</button>`
          : `<button class="btn-principal" type="button" data-accion="ir-enviar">Listo, crear el link${I('derecha')}</button>`}
      </div>`;
  }
  function pintarPreparar() {
    const e = estado.envio;
    $('#vista-preparar').innerHTML = `<div class="libro">
      <a class="volver" href="#familia">${I('izquierda')}Familia</a>
      <header class="vista-cabecera"><h1 id="titulo-preparar">Regalen este camino</h1>
        <p>Escriban cartas para los días que quieran y envíen el link. La familia que lo recibe abre cada carta en su día, dentro del pergamino y junto con la historia de la Biblia.</p></header>

      <section class="panel" aria-labelledby="prep-quien-t">
        <h2 id="prep-quien-t">¿Para quién es?</h2>
        <div class="prep-quien">
          <div class="ajuste"><label for="env-para">Para</label>
            <input id="env-para" type="text" maxlength="60" autocomplete="off" placeholder="Sofía y Mateo" value="${esc(e.para)}"></div>
          <div class="ajuste"><label for="env-de">De parte de</label>
            <input id="env-de" type="text" maxlength="60" autocomplete="off" placeholder="Los abuelos" value="${esc(e.de)}"></div>
        </div>
      </section>

      <section class="panel" aria-labelledby="prep-cartas-t">
        <div class="prep-cabeza"><h2 id="prep-cartas-t">Las cartas</h2><p class="prep-cuenta" id="prep-cuenta">${textoCuentaEnvio()}</p></div>
        <div class="prep-progreso" aria-hidden="true"><span id="prep-progreso" style="width:${(totalEnvio() / 24) * 100}%"></span></div>
        <p>Elijan un día. No hace falta escribir las 24: los días sin carta igual tienen su historia.</p>
        <ul class="prep-dias" id="prep-dias" aria-label="Días del camino">${htmlDiasEnvio()}</ul>
        <div class="prep-editor" id="prep-editor">${htmlEditorEnvio()}</div>
      </section>

      <section class="panel" aria-labelledby="prep-enviar-t" id="prep-enviar">
        <h2 id="prep-enviar-t">Enviar</h2>
        <p>Creen el link cuando quieran, aunque falten cartas. Si después cambian algo, creen uno nuevo.</p>
        <button class="btn-principal" type="button" data-accion="crear-link" id="btn-crear-link">${I('corazon')}Crear el link</button>
        <div class="prep-link" id="prep-link" aria-live="polite"></div>
        <p class="ajuste-ayuda">Las cartas viajan dentro del link y no se guardan en ningún servidor. Cualquiera que tenga el link puede leerlas.</p>
      </section>
    </div>`;
  }
  function elegirDiaEnvio(n, escribir) {
    diaEnvio = Math.max(1, Math.min(24, n));
    $$('#prep-dias [data-dia-envio]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.diaEnvio) === diaEnvio)));
    $('#prep-editor').innerHTML = htmlEditorEnvio();
    if (escribir) {
      const ed = $('#prep-editor');
      ed.scrollIntoView({ block: 'start', behavior: reducido() ? 'auto' : 'smooth' });
      $('#env-carta').focus({ preventScroll: true });
    }
  }
  function linkDesactualizado() {
    const c = $('#prep-link');
    if (!c || !c.dataset.listo) return;
    c.dataset.listo = '';
    ultimoLink = '';
    $('#btn-crear-link').hidden = false;
    c.innerHTML = '<p class="prep-nota">Cambiaron algo después de crear el link. Créenlo otra vez para que lleve los cambios.</p>';
  }
  function enlazarPreparar() {
    const v = $('#vista-preparar');
    v.addEventListener('input', (ev) => {
      const t = ev.target, e = estado.envio;
      if (t.id === 'env-para') e.para = t.value.slice(0, 60);
      else if (t.id === 'env-de') {
        e.de = t.value.slice(0, 60);
        const f = $('#env-firma');
        if (f) f.placeholder = firmaSugerida();
      } else if (t.id === 'env-firma') e.firma = t.value.slice(0, 60);
      else if (t.id === 'env-carta') {
        const val = t.value.slice(0, 400);
        if (val.trim()) e.cartas[diaEnvio] = val; else delete e.cartas[diaEnvio];
        $('#env-letras').textContent = val.length;
        const b = $(`#prep-dias [data-dia-envio="${diaEnvio}"]`);
        if (b) {
          b.classList.toggle('con', !!val.trim());
          b.setAttribute('aria-label', `Día ${diaEnvio}${val.trim() ? ', con carta' : ''}`);
        }
        $('#prep-cuenta').textContent = textoCuentaEnvio();
        $('#prep-progreso').style.width = (totalEnvio() / 24) * 100 + '%';
      } else return;
      linkDesactualizado();
      clearTimeout(tEnvio);
      tEnvio = setTimeout(guardarEnvio, 300);
    });
    v.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-dia-envio]');
      if (b) elegirDiaEnvio(Number(b.dataset.diaEnvio), false);
    });
  }

  const aB64 = (bytes) => {
    let s = '';
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  const deB64 = (t) => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  async function pasarPor(bytes, Corriente) {
    const flujo = new Blob([bytes]).stream().pipeThrough(new Corriente('deflate'));
    return new Uint8Array(await new Response(flujo).arrayBuffer());
  }
  /* «1» = comprimido; «0» = sin comprimir, para navegadores sin CompressionStream. */
  async function empacar(datos) {
    const bytes = new TextEncoder().encode(JSON.stringify(datos));
    if (window.CompressionStream) {
      try { return '1' + aB64(await pasarPor(bytes, CompressionStream)); } catch (e) { /* se envía sin comprimir */ }
    }
    return '0' + aB64(bytes);
  }
  async function desempacar(t) {
    const bytes = deB64(t.slice(1));
    const plano = t[0] === '1' ? await pasarPor(bytes, DecompressionStream) : bytes;
    return JSON.parse(new TextDecoder().decode(plano));
  }
  const baseApp = () => location.href.split('#')[0].split('?')[0];

  async function crearLink() {
    const e = estado.envio;
    const cartas = {};
    CB.DIAS.forEach((d) => { const t = cartaEnvio(d.n); if (t) cartas[d.n] = t; });
    const n = Object.keys(cartas).length;
    ultimoLink = baseApp() + '#regalo=' + await empacar({ v: 1, p: e.para.trim(), d: e.de.trim(), f: e.firma.trim(), c: cartas });
    const puedeCompartir = typeof navigator.share === 'function';
    const caja = $('#prep-link');
    caja.dataset.listo = '1';
    caja.innerHTML = `<label for="env-link">Link para ${esc(e.para.trim() || 'la familia')}</label>
      <input id="env-link" class="campo" type="text" readonly value="${esc(ultimoLink)}">
      <p class="ajuste-ayuda">Lleva ${n === 0 ? 'el camino sin cartas' : n === 1 ? 'una carta' : n + ' cartas'}.</p>
      <div class="acciones-fila">
        ${puedeCompartir ? `<button class="btn-principal" type="button" data-accion="compartir-link">${I('corazon')}Enviar</button>` : ''}
        <button class="${puedeCompartir ? 'btn-secundario' : 'btn-principal'}" type="button" data-accion="copiar-link">Copiar link</button>
      </div>
      ${location.protocol === 'file:' ? '<p class="prep-nota">Por ahora este link solo abre en esta computadora. Cuando la app esté publicada en internet, servirá en cualquier teléfono.</p>' : ''}`;
    $('#btn-crear-link').hidden = true;
    $('button', caja).focus();
    Sonido.tocar('hecho', { vol: 0.025, paso: 0.07, dur: 0.9 });
  }
  function textoCompartir() {
    const e = estado.envio;
    const para = e.para.trim(), de = conDe(e.de);
    return `${para ? 'Para ' + para + ': ' : ''}Camino a Belén, 24 días para descubrir a Jesús.${de ? ' Un regalo ' + de + ', con cartas escondidas en el camino.' : ''}`;
  }
  async function copiarLink() {
    if (!ultimoLink) return;
    let ok = false;
    try { await navigator.clipboard.writeText(ultimoLink); ok = true; } catch (e) {
      const i = $('#env-link');
      if (i) { i.select(); try { ok = document.execCommand('copy'); } catch (x) { ok = false; } }
    }
    avisar(ok ? 'Link copiado. Péguenlo en WhatsApp, en un correo o en un mensaje.' : 'No se pudo copiar. Mantengan presionado el link para copiarlo.', 4200);
  }
  async function compartirLink() {
    if (!ultimoLink) return;
    try { await navigator.share({ title: 'Camino a Belén', text: textoCompartir(), url: ultimoLink }); } catch (e) {
      if (e && e.name !== 'AbortError') copiarLink();
    }
  }
  function irAPreparar(dlg) {
    if (dlg && dlg.id === 'dlg-bienvenida') { estado.bienvenida = true; guardar(); dlg.close(); }
    if (/^#dia-/.test(location.hash)) { history.replaceState(null, '', '#preparar'); enrutar(); } else location.hash = '#preparar';
  }

  /* ---------- Recibir un regalo ---------- */
  function limpiarRegalo(o) {
    if (!o || o.v !== 1) return null;
    return { para: txt(o.p, 60).trim(), de: txt(o.d, 60).trim(), firma: txt(o.f, 60).trim(), cartas: limpiarCartas(o.c) };
  }
  async function recibirRegalo(t) {
    let r = null;
    try { r = limpiarRegalo(await desempacar(t)); } catch (e) { r = null; }
    if (!r) {
      history.replaceState(null, '', '#camino');
      avisar('Este link de regalo no se pudo abrir. Pidan que se lo envíen otra vez.', 6000);
      if (!estado.bienvenida) abrirBienvenida();
      return;
    }
    abrirRegalo(r);
  }

  /* ---------- Bienvenida ---------- */
  const htmlPasosBienvenida = () => `<ol class="bv-pasos">
        <li>Cada día se enciende una estrella en el camino de Nazaret a Belén.</li>
        <li>La tocan, rompen el sello del pergamino y leen juntos una historia corta de la Biblia.</li>
        <li>Conversan, hacen una actividad y oran. Son de 3 a 5 minutos.</li>
        <li>Con cada estrella llega algo nuevo a su nacimiento. La noche del 24, el niño Jesús.</li>
      </ol>`;
  function htmlCamposBienvenida() {
    const enDic = hoy().getMonth() === 11;
    return `<label>¿Cómo se llama su familia?
          <input class="campo" name="nombre" type="text" maxlength="40" autocomplete="off" placeholder="Por ejemplo: Pérez" value="${esc(estado.familia.nombre)}"></label>
        <fieldset><legend>¿Cuándo empiezan?</legend>
          <div class="opciones">
            <label class="opcion"><input type="radio" name="modo" value="diciembre" checked><span><strong>Del 1 al 24 de diciembre</strong>${enDic ? 'Las estrellas de los días que ya pasaron están listas para abrir.' : 'Una estrella por día hasta Nochebuena.'}</span></label>
            <label class="opcion"><input type="radio" name="modo" value="hoy"><span><strong>Desde hoy</strong>Una estrella por día, empezando hoy.</span></label>
          </div></fieldset>`;
  }
  function aplicarCamposBienvenida(form) {
    const f = new FormData(form);
    estado.familia.nombre = String(f.get('nombre') || '').trim().slice(0, 40);
    estado.modo = f.get('modo') === 'hoy' ? 'hoy' : 'diciembre';
    if (estado.modo === 'hoy') estado.inicio = aIso(hoy());
  }
  function abrirBienvenida() {
    const dlg = $('#dlg-bienvenida');
    dlg.innerHTML = `<div class="bv">
      <header class="bv-cabeza">
        <h1 class="bv-titulo" id="bv-titulo"><small>Camino a</small><em>Belén</em></h1>
        <p class="bv-sub">24 días para descubrir a Jesús</p>
      </header>
      <div class="bv-tarjeta">
      ${htmlPasosBienvenida()}
      <form class="bv-form" method="dialog">
        ${htmlCamposBienvenida()}
        <button class="btn-principal btn-encender" type="submit">${I('estrella')}Comenzar el camino</button>
        <p class="bv-nota">Su progreso se guarda solo en este dispositivo.</p>
      </form>
      <p class="bv-regalar">¿Quieren preparar este camino con cartas para otra familia?
        <button class="btn-texto" type="button" data-accion="ir-preparar">Preparar un regalo</button></p>
      </div></div>`;
    $('form', dlg).addEventListener('submit', (e) => {
      e.preventDefault();
      aplicarCamposBienvenida(e.target);
      estado.bienvenida = true;
      guardar();
      dlg.close();
      refrescar();
      setTimeout(() => enfocarEstrella(siguienteN(), true), 120);
    });
    dlg.oncancel = (e) => e.preventDefault();
    abrirDialogo(dlg);
    enfocarTituloBienvenida(dlg);
  }

  /* Lo que ve la familia que abre un link de regalo. */
  function abrirRegalo(r) {
    const dlg = $('#dlg-bienvenida');
    const n = Object.keys(r.cartas).length;
    const nuevo = !estado.bienvenida;
    const reemplaza = Object.keys(estado.cartas).length > 0 && JSON.stringify(estado.cartas) !== JSON.stringify(r.cartas);
    const desc = n
      ? `Hay ${n === 1 ? 'una carta escondida' : n + ' cartas escondidas'} en el camino. Cada una se abre en su día, junto con una historia de la Biblia.`
      : 'Cada día se abre una historia corta de la Biblia para leer en familia.';
    dlg.innerHTML = `<div class="bv">
      <header class="bv-cabeza">
        ${r.para ? `<p class="bv-para">Para ${esc(r.para)}</p>` : ''}
        <h1 class="bv-titulo" id="bv-titulo"><small>Camino a</small><em>Belén</em></h1>
        <p class="bv-sub">${r.de ? 'Un regalo ' + esc(conDe(r.de)) : '24 días para descubrir a Jesús'}</p>
      </header>
      <div class="bv-tarjeta">
        <p class="bv-regalo">${desc}</p>
        ${nuevo ? htmlPasosBienvenida() : ''}
        <form class="bv-form">
          ${nuevo ? htmlCamposBienvenida() : ''}
          <button class="btn-principal btn-encender" type="submit">${I('estrella')}${nuevo ? 'Comenzar el camino' : 'Guardar el regalo'}</button>
          ${nuevo ? '' : '<button class="btn-secundario" type="button" data-accion="cerrar-regalo">Ahora no</button>'}
          <p class="bv-nota">${reemplaza ? 'Estas cartas reemplazan las que tenían en este dispositivo. ' : ''}Todo se guarda solo en este dispositivo.</p>
        </form>
      </div></div>`;
    $('form', dlg).addEventListener('submit', (e) => {
      e.preventDefault();
      if (nuevo) aplicarCamposBienvenida(e.target);
      estado.cartas = r.cartas;
      estado.firma = r.firma;
      estado.regalo = { de: r.de, para: r.para, fecha: new Date().toISOString() };
      estado.bienvenida = true;
      verCartasRegalo = false;
      guardar();
      history.replaceState(null, '', '#camino');
      dlg.close();
      mostrarVista('camino');
      refrescar();
      avisar(n ? `¡Listo! ${n === 1 ? 'La carta ya está' : 'Las cartas ya están'} en su camino.` : '¡Listo! Su camino está preparado.', 4200);
      setTimeout(() => enfocarEstrella(siguienteN(), true), 120);
    });
    dlg.oncancel = (e) => { if (nuevo) e.preventDefault(); };
    abrirDialogo(dlg);
    enfocarTituloBienvenida(dlg);
  }
  /* showModal enfoca el primer campo y baja hasta él; la bienvenida debe empezar arriba, con la pintura. */
  function enfocarTituloBienvenida(dlg) {
    const t = $('#bv-titulo', dlg);
    t.setAttribute('tabindex', '-1');
    t.focus({ preventScroll: true });
    dlg.scrollTop = 0;
  }

  /* ---------- Navegación ---------- */
  let vistaActual = 'camino';
  const VISTAS = ['camino', 'nacimiento', 'imprimibles', 'familia', 'preparar'];
  function pintarPestanas() {
    const datos = { camino: ['camino', 'Camino'], nacimiento: ['pesebre', 'Nacimiento'], imprimibles: ['hoja', 'Imprimir'], familia: ['casa', 'Familia'] };
    const actual = vistaActual === 'preparar' ? 'familia' : vistaActual;
    $$('.pestanas a').forEach((a) => {
      const v = a.dataset.vista;
      a.innerHTML = `${I(datos[v][0])}<span>${datos[v][1]}</span>`;
      if (v === actual) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  function mostrarVista(v) {
    if (!VISTAS.includes(v)) v = 'camino';
    const cambio = v !== vistaActual;
    vistaActual = v;
    VISTAS.forEach((x) => { $('#vista-' + x).hidden = x !== v; });
    if (v === 'imprimibles' && !imprimiblesPintados) pintarImprimibles();
    if (v === 'familia') pintarFamilia();
    if (v === 'nacimiento') pintarNacimiento();
    if (v === 'preparar') pintarPreparar();
    pintarPestanas();
    pintarGuia();
    if (cambio) {
      if (v === 'camino') requestAnimationFrame(() => enfocarEstrella(siguienteN(), false));
      else window.scrollTo(0, 0);
    }
  }
  function enrutar() {
    const h = location.hash.replace('#', '') || 'camino';
    if (h.indexOf('regalo=') === 0) {
      mostrarVista('camino');
      recibirRegalo(h.slice(7));
      return;
    }
    const m = /^dia-(\d+)$/.exec(h);
    if (m) {
      mostrarVista('camino');
      abrirDia(Number(m[1]));
      return;
    }
    ['#dlg-dia', '#dlg-celebracion'].forEach((s) => { const d = $(s); if (d.open) d.close(); });
    mostrarVista(h);
  }
  function irADia(n) {
    if (!abierto(n)) { abrirDia(n); return; }
    navegoDesdeApp = true;
    if (location.hash === '#dia-' + n) abrirDia(n);
    else location.hash = 'dia-' + n;
  }

  function refrescar(animarN) {
    pintarEstrellas();
    pintarContador();
    pintarGuia();
    moverFarol(!!animarN);
    imprimiblesPintados = false;
    if (animarN && !reducido()) {
      const b = $(`.estrella[data-dia="${animarN}"]`);
      if (b) { b.classList.add('recien'); setTimeout(() => b.classList.remove('recien'), 1200); }
    }
  }

  /* ---------- Eventos ---------- */
  function enlazar() {
    document.addEventListener('click', (e) => {
      const estrella = e.target.closest('.estrella[data-dia]');
      if (estrella) { irADia(Number(estrella.dataset.dia)); return; }
      const abrir = e.target.closest('[data-abrir]');
      if (abrir) { const n = Number(abrir.dataset.abrir); enfocarEstrella(n, true); irADia(n); return; }
      const imp = e.target.closest('[data-imprimir]');
      if (imp) { imprimir(imp.dataset.imprimir); return; }
      const ver = e.target.closest('[data-ver-pieza]');
      if (ver) { verPieza(ver.dataset.verPieza); return; }
      const prev = e.target.closest('[data-previa]');
      if (prev) {
        prev.focus({ preventScroll: true }); /* Safari no enfoca botones al tocarlos: así el foco vuelve aquí al cerrar */
        verPrevia(Number(prev.dataset.previa));
        return;
      }
      const tesoro = e.target.closest('[data-tesoro]');
      if (tesoro) {
        const n = Number(tesoro.dataset.tesoro), d = diaN(n);
        const cont = tesoro.closest('.panel');
        $$('[data-tesoro]', cont).forEach((b) => b.setAttribute('aria-pressed', String(b === tesoro)));
        $('.cielo-lectura', cont).innerHTML = `${esc(estado.notas[n])}<small>${d.extra ? 'Estrella sorpresa' : 'Día ' + n}: ${esc(d.titulo)}</small>`;
        Sonido.tocar('abrir', { vol: 0.02, dur: 0.8 });
        return;
      }
      const acc = e.target.closest('[data-accion]');
      if (!acc) return;
      const dlg = acc.closest('dialog');
      switch (acc.dataset.accion) {
        case 'cerrar': if (dlg) cerrarDialogo(dlg); break;
        case 'escuchar': {
          const pag = dlg && $('.cel-pagina', dlg);
          const texto = pag ? pag.dataset.lectura : textoVoz(diaN(Number(dlg.dataset.n)));
          Voz.leer(texto, acc);
          break;
        }
        case 'abrir-pergamino': abrirPergamino(); break;
        case 'completar': completar(Number(acc.dataset.n), acc.closest('.completar')); break;
        case 'desmarcar': desmarcar(Number(acc.dataset.n), acc.closest('.completar')); break;
        case 'anterior': irPagina(-1); break;
        case 'siguiente': irPagina(1); break;
        case 'empezar-hoy': empezarHoy(); break;
        case 'reiniciar-inicio':
          if (confirm('¿Empezar de nuevo hoy? La estrella 1 se encenderá hoy. Las estrellas completadas se mantienen.')) { estado.inicio = aIso(hoy()); guardar(); refrescar(); pintarFamilia(); }
          break;
        case 'ver-sorpresas':
          if (dlg) cerrarDialogo(dlg);
          setTimeout(() => enfocarEstrella(25, true), 300);
          break;
        case 'ir-preparar': irAPreparar(dlg); break;
        case 'dia-envio-siguiente': elegirDiaEnvio(diaEnvio + 1, true); break;
        case 'ir-enviar': {
          $('#prep-enviar').scrollIntoView({ block: 'start', behavior: reducido() ? 'auto' : 'smooth' });
          $('#btn-crear-link').focus({ preventScroll: true });
          break;
        }
        case 'crear-link': crearLink(); break;
        case 'copiar-link': copiarLink(); break;
        case 'compartir-link': compartirLink(); break;
        case 'cerrar-regalo': if (dlg) dlg.close(); break;
        case 'ver-cartas-regalo':
          verCartasRegalo = true;
          pintarFamilia();
          $('#carta-dia').focus();
          break;
        case 'exportar': exportar(); break;
        case 'importar': $('#aj-archivo').click(); break;
        case 'borrar':
          if (confirm('¿Borrar todo el progreso? Se apagarán las estrellas y se borrarán los tesoros y las cartas.')) {
            estado = porDefecto();
            guardar(); aplicarAjustes(); refrescar();
            location.hash = '#camino';
            abrirBienvenida();
          }
          break;
      }
    });

    let tNota;
    document.addEventListener('input', (e) => {
      const t = e.target;
      if (!t.dataset || !t.dataset.nota) return;
      clearTimeout(tNota);
      tNota = setTimeout(() => {
        const v = t.value.trim();
        if (v) estado.notas[t.dataset.nota] = v.slice(0, 160); else delete estado.notas[t.dataset.nota];
        guardar();
      }, 350);
    });

    $('#btn-sonido').addEventListener('click', () => {
      estado.ajustes.sonido = !estado.ajustes.sonido;
      guardar(); aplicarAjustes();
      if (estado.ajustes.sonido) Sonido.tocar('abrir', { vol: 0.03 });
      avisar(estado.ajustes.sonido ? 'Sonidos encendidos.' : 'Sonidos apagados.');
      if (vistaActual === 'familia') pintarFamilia();
    });

    ['#dlg-dia', '#dlg-celebracion'].forEach((s) => $(s).addEventListener('close', alCerrar));
    $('#dlg-bienvenida').addEventListener('close', () => {
      if (!$$('dialog').some((d) => d.open)) document.documentElement.classList.remove('con-dialogo');
      if (/^#regalo=/.test(location.hash)) history.replaceState(null, '', '#camino');
    });
    window.addEventListener('pagehide', guardarEnvio);

    document.addEventListener('keydown', (e) => {
      const cel = $('#dlg-celebracion');
      if (!cel.open || /input|textarea|select/i.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') irPagina(1);
      if (e.key === 'ArrowLeft') irPagina(-1);
    });

    let x0 = null;
    const cel = $('#dlg-celebracion');
    cel.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    cel.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 60 && !e.target.closest('textarea, .cielo-familia')) irPagina(dx < 0 ? 1 : -1);
    });

    window.addEventListener('hashchange', enrutar);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refrescar(); });
    mqMovimiento.addEventListener && mqMovimiento.addEventListener('change', aplicarAjustes);
    if (Voz.ok) speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => {});
    enlazarFamilia();
    enlazarPreparar();
  }

  /* ---------- Inicio ---------- */
  function iniciar() {
    aplicarAjustes();
    pintarCielo();
    montarMapa();
    pintarPestanas();
    enlazar();
    refrescar();
    enrutar();
    requestAnimationFrame(() => {
      enfocarEstrella(siguienteN(), false);
      requestAnimationFrame(() => document.documentElement.classList.add('listo'));
    });
    if (!estado.bienvenida && !/^#regalo=/.test(location.hash)) abrirBienvenida();
    if (!almacenOk) avisar('Este navegador no deja guardar el progreso.', 6000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
