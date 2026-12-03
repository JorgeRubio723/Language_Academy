/* ========== 1. DATOS DE LAS LECCIONES ========== */
const $ = (id) => document.getElementById(id);
const XP_POR_LECCION = 10;
const XP_POR_NIVEL = 100;
const ABECEDARIO = './imagenes/Abecedario-lsm.jpeg';
const ICONOS = { letras: '🔤', palabras: '💬', conversacion: '🗣️' };

// Mapeo de letras a sus archivos individuales en ./imagenes/
const CODIGOS_LETRAS = {
  A: 'a', B: 'b', C: 'c', D: 'd', E: 'e', F: 'f', G: 'g', H: 'h', I: 'i', J: 'j',
  K: 'k', L: 'l', LL: 'll', M: 'm', N: 'n', Ñ: 'ñ', O: 'o', P: 'p', Q: 'q',
  R: 'r', S: 's', T: 't', U: 'u', V: 'v', W: 'w', X: 'x', Y: 'y', Z: 'z'
};
const rutaLetra = (letra) => letra === 'LL' ? './imagenes/LL.PNG' : `./imagenes/${(CODIGOS_LETRAS[letra] || letra.toLowerCase())}.png`;

// Letras que requieren movimiento además de postura
const LETRAS_CON_MOVIMIENTO = new Set(['J', 'K', 'LL', 'Ñ', 'Q', 'X', 'Z']);

// Lista de lecciones
const LECCIONES = [
  // ---------- Ruta ALFABETO ----------
  { id: 'alfabeto-a-e', ruta: 'alfabeto', tipo: 'letras', titulo: 'Letras A-E', descripcion: 'Las primeras letras del alfabeto manual.', letras: ['A', 'B', 'C', 'D', 'E'] },
  { id: 'alfabeto-f-j', ruta: 'alfabeto', tipo: 'letras', titulo: 'Letras F-J', descripcion: 'Continúa con la F, G, H, I y J.', letras: ['F', 'G', 'H', 'I', 'J'] },
  { id: 'alfabeto-k-o', ruta: 'alfabeto', tipo: 'letras', titulo: 'Letras K-O (con LL y Ñ)', descripcion: 'De la K a la O, incluyendo la LL y la Ñ.', letras: ['K', 'L', 'LL', 'M', 'N', 'Ñ', 'O'] },
  { id: 'alfabeto-p-t', ruta: 'alfabeto', tipo: 'letras', titulo: 'Letras P-T', descripcion: 'De la P a la T.', letras: ['P', 'Q', 'R', 'S', 'T'] },
  { id: 'alfabeto-u-z', ruta: 'alfabeto', tipo: 'letras', titulo: 'Letras U-Z', descripcion: 'Completa el abecedario.', letras: ['U', 'V', 'W', 'X', 'Y', 'Z'] },

  // ---------- Ruta PALABRAS Y ORACIONES ----------
  { id: 'saludos-y-cortesia', ruta: 'palabras', nivel: 'Nivel 1 · Básico', tipo: 'palabras', titulo: 'Saludos y cortesía', descripcion: 'Para empezar y cerrar cualquier conversación.',
    items: ['Hola', 'Adiós', 'Buenos días', 'Buenas tardes', 'Buenas noches', 'Por favor', 'Gracias', 'De nada', 'Perdón', 'Con permiso'] },
  { id: 'presentarse', ruta: 'palabras', tipo: 'palabras', titulo: 'Presentarte', descripcion: 'Di quién eres y pregunta quién es la otra persona.',
    items: ['Yo', 'Tú', 'Nombre|Sirve para decir y preguntar el nombre', 'Mucho gusto|Al conocer a alguien', '¿Cómo te llamas?', 'Me llamo…|Después de la seña, deletrea tu nombre', '¿De dónde eres?', 'Soy de México', 'Sordo', 'Oyente'] },
  { id: 'numeros-del-1-al-10', ruta: 'palabras', tipo: 'palabras', titulo: 'Números del 1 al 10', descripcion: 'Cuenta y di cantidades.',
    items: ['Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez'] },
  { id: 'la-familia', ruta: 'palabras', tipo: 'palabras', titulo: 'La familia', descripcion: 'Habla de las personas que quieres.',
    items: ['Mamá', 'Papá', 'Hermano', 'Hermana', 'Abuelo', 'Abuela', 'Hijo', 'Hija', 'Familia', 'Amigo'] },
  { id: 'preguntas', ruta: 'palabras', nivel: 'Nivel 2 · Intermedio', tipo: 'palabras', titulo: 'Palabras para preguntar', descripcion: 'Las preguntas básicas para entender y participar.',
    items: ['¿Qué?', '¿Quién?', '¿Dónde?', '¿Cuándo?', '¿Por qué?', '¿Cómo?', '¿Cuánto?', '¿Cuál?'] },
  { id: 'dias-y-tiempo', ruta: 'palabras', tipo: 'palabras', titulo: 'Días y tiempo', descripcion: 'Ubica lo que pasa en el tiempo.',
    items: ['Hoy', 'Mañana', 'Ayer', 'Ahora', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'] },
  { id: 'comida-y-bebida', ruta: 'palabras', tipo: 'palabras', titulo: 'Comida y bebida', descripcion: 'Pide y habla de lo que te gusta comer.',
    items: ['Agua', 'Comida', 'Pan', 'Leche', 'Café', 'Tengo hambre', 'Tengo sed', 'Quiero…', 'Me gusta'] },
  { id: 'emociones', ruta: 'palabras', tipo: 'palabras', titulo: 'Emociones y estados', descripcion: 'Cuenta cómo te sientes.',
    items: ['Feliz', 'Triste', 'Enojado', 'Cansado', 'Enfermo', 'Asustado', 'Bien', 'Mal'] },
  { id: 'oraciones-utiles', ruta: 'palabras', nivel: 'Nivel 3 · Oraciones y conversación', tipo: 'palabras', titulo: 'Oraciones útiles', descripcion: 'Frases completas para entender y hacerte entender.',
    items: ['No entiendo', 'Más despacio, por favor', 'Otra vez, por favor', '¿Me ayudas?', 'No sé', 'Ya entendí', 'Estoy aprendiendo LSM', '¿Puedes deletrearlo?', 'Necesito ayuda', '¿Cuánto cuesta?'] },
  { id: 'conversacion-conocerse', ruta: 'palabras', tipo: 'conversacion', titulo: 'Conversación: conocerse', descripcion: 'Practica tu parte de un primer encuentro.',
    pares: [['Hola, ¿cómo te llamas?', 'Hola, me llamo… Mucho gusto'], ['Mucho gusto. ¿De dónde eres?', 'Soy de México. ¿Y tú?'],
            ['Yo también. ¿Estás aprendiendo LSM?', 'Sí. Más despacio, por favor'], ['Claro. ¡Qué bueno conocerte!', 'Gracias, adiós']] },
  { id: 'conversacion-pedir-ayuda', ruta: 'palabras', tipo: 'conversacion', titulo: 'Conversación: pedir ayuda', descripcion: 'Pide ayuda y asegúrate de entender la respuesta.',
    pares: [['Hola, ¿en qué te ayudo?', 'Perdón, necesito ayuda'], ['¿Qué necesitas?', '¿Cuánto cuesta?'],
            ['Son cincuenta pesos.', 'No entendí. Otra vez, por favor'], ['Cincuenta pesos.', 'Ya entendí. Gracias']] }
];

const nombreImagen = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function ejerciciosDe(l) {
  if (l.tipo === 'letras') {
    return l.letras.map((x) => ({
      nombre: x,
      descripcion: LETRAS_CON_MOVIMIENTO.has(x)
        ? 'Mantén la postura y realiza el movimiento indicado en la seña.'
        : 'Observa la seña de referencia y mantén la forma con tu mano.',
      imagenSrc: rutaLetra(x),
      respaldoSrc: ABECEDARIO,
      abecedario: true
    }));
  }
  if (l.tipo === 'conversacion') {
    return l.pares.map(([ellos, tu]) => ({
      nombre: tu,
      descripcion: 'La otra persona te dice: «' + ellos + '» — realiza la seña con expresión y movimiento claro.',
      imagenSrc: `./imagenes/lsm/palabras/${nombreImagen(tu)}.PNG`,
      respaldoSrc: ABECEDARIO
    }));
  }
  return l.items.map((s) => {
    const [nombre, nota] = s.split('|');
    return {
      nombre,
      descripcion: nota || 'Observa la referencia y realiza la seña con movimiento claro.',
      imagenSrc: `./imagenes/lsm/palabras/${nombreImagen(nombre)}.PNG`,
      respaldoSrc: ABECEDARIO
    };
  });
}

/* ========== 2. ESTADO Y UTILIDADES ========== */
let usuario = null, ruta = '', leccion = null;
let ejercicios = [], indice = 0, bloqueado = false;
let manos = null, camara = null, manosListas = null, vigilante = 0, sesionCamara = 0, temporizadorAviso;

// Estado de seguimiento temporal para postura y movimiento
let historialFrames = [];
let cuadrosEstables = 0;
const MAX_HISTORIAL = 18;
const CUADROS_REQUERIDOS = 6;

function mostrar(vista) {
  if (vista !== 'acceso' && !usuario) vista = 'acceso';
  document.querySelectorAll('.vista').forEach((v) => v.classList.toggle('activa', v.id === 'vista-' + vista));
  if (vista === 'lecciones') { pintarLecciones(); prepararManos().catch(() => {}); }
  window.scrollTo(0, 0);
}

function avisar(texto, fallo) {
  const a = $('aviso');
  a.textContent = texto;
  a.className = 'visible' + (fallo ? ' fallo' : '');
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => (a.className = ''), 3500);
}

const escribir = (id, texto) => ($(id).textContent = texto);

document.addEventListener('click', (e) => {
  const ir = e.target.closest('[data-ir]');
  if (ir) mostrar(ir.dataset.ir);
  const imagen = e.target.closest('.ampliable');
  if (imagen && imagen.getAttribute('src')) { $('visor-imagen').src = imagen.src; $('visor').hidden = false; }
});
$('visor').onclick = () => ($('visor').hidden = true);

/* ========== 3. DATOS DEL USUARIO (CONECTADO A MONGODB) ========== */
const API_URL = '/api';

async function cifrar(texto) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return [...new Uint8Array(bytes)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

async function registrar(nombre, correo, clave) {
  try {
    const claveCifrada = await cifrar(clave);
    const res = await fetch(`${API_URL}/registro`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, correo, claveCifrada })
    });
    const data = await res.json();
    if (!res.ok) return data.error || 'No se pudo registrar el usuario.';
    return '';
  } catch {
    return 'No se pudo conectar con el servidor (verifica que npm.cmd start esté corriendo).';
  }
}

async function iniciarSesion(correo, clave) {
  try {
    const claveCifrada = await cifrar(clave);
    const res = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ correo, claveCifrada })
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    avisar('No se pudo conectar con el servidor.', true);
    return null;
  }
}

async function guardarProgreso() {
  try {
    await fetch(`${API_URL}/progreso`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: usuario.id,
        xp: usuario.xp,
        nivel: usuario.nivel,
        completadas: usuario.completadas
      })
    });
  } catch {
    avisar('No se pudo guardar el progreso en MongoDB.', true);
  }
}

const yaCompletada = (id) => usuario.completadas.includes(id);

/* ========== 4. ACCESO ========== */
function cambiarPestana(nombre) {
  $('formulario-ingreso').hidden = nombre !== 'ingreso';
  $('formulario-registro').hidden = nombre !== 'registro';
  document.querySelectorAll('.pestana').forEach((b) => b.classList.toggle('activa', b.dataset.pestana === nombre));
}
document.querySelectorAll('.pestana').forEach((b) => b.addEventListener('click', () => cambiarPestana(b.dataset.pestana)));

$('formulario-ingreso').addEventListener('submit', async (e) => {
  e.preventDefault();
  escribir('mensaje-ingreso', '');
  const encontrado = await iniciarSesion($('ingreso-correo').value.trim(), $('ingreso-clave').value);
  if (encontrado) entrar(encontrado);
  else escribir('mensaje-ingreso', 'Correo o contraseña incorrectos.');
});

$('formulario-registro').addEventListener('submit', async (e) => {
  e.preventDefault();
  const correo = $('registro-correo').value.trim();
  const error = await registrar($('registro-nombre').value.trim(), correo, $('registro-clave').value);
  escribir('mensaje-registro', error);
  if (error) return;
  avisar('⚡ Cuenta creada en MongoDB. Inicia sesión.');
  cambiarPestana('ingreso');
  $('ingreso-correo').value = correo;
});

function entrar(datos) {
  const { claveCifrada, ...publico } = datos;
  usuario = { xp: 0, nivel: 1, completadas: [], ...publico };
  document.querySelector('.aplicacion').classList.add('con-sesion');
  pintarJugador();
  mostrar('ruta');
}

function pintarJugador() {
  escribir('nombre-saludo', usuario.nombre);
  escribir('jugador-nombre', usuario.nombre);
  escribir('jugador-nivel', usuario.nivel);
  escribir('jugador-xp', usuario.xp);
  $('jugador-barra').style.width = Math.min(100, usuario.xp) + '%';
}

$('boton-cerrar-sesion').onclick = () => {
  pararCamara();
  usuario = null;
  document.querySelector('.aplicacion').classList.remove('con-sesion');
  mostrar('acceso');
};

/* ========== 5. ELEGIR TEMA Y LECCIONES ========== */
document.querySelectorAll('[data-ruta]').forEach((b) => b.addEventListener('click', () => { ruta = b.dataset.ruta; mostrar('lecciones'); }));

function pintarLecciones() {
  const alfabeto = ruta === 'alfabeto';
  escribir('titulo-lecciones', alfabeto ? '🔤 Alfabeto' : '💬 Palabras completas');
  $('texto-abecedario').hidden = $('imagen-abecedario').hidden = !alfabeto;
  $('imagen-abecedario').src = ABECEDARIO;
  const lista = $('lista-lecciones');
  lista.innerHTML = '';
  let nivelActual = '';
  LECCIONES.filter((l) => l.ruta === ruta).forEach((l) => {
    if (l.nivel && l.nivel !== nivelActual) {
      nivelActual = l.nivel;
      const titulo = document.createElement('h3');
      titulo.className = 'nivel';
      titulo.textContent = nivelActual;
      lista.appendChild(titulo);
    }
    const boton = document.createElement('button');
    boton.className = 'elemento';
    boton.innerHTML = `<b>${ICONOS[l.tipo]} ${l.titulo}${yaCompletada(l.id) ? ' ✔' : ''}</b><span>${l.descripcion}</span>`;
    boton.onclick = () => abrirLeccion(l);
    lista.appendChild(boton);
  });
}

function abrirLeccion(l) {
  leccion = l;
  escribir('titulo-leccion', l.titulo);
  escribir('descripcion-leccion', l.descripcion);

  const filas = ejerciciosDe(l).map((e) => {
    const imgHtml = e.imagenSrc ? `<img src="${e.imagenSrc}" alt="Seña de ${e.nombre}" onerror="this.remove()">` : '';
    return `
      <div class="fila">
        ${imgHtml}
        <div>
          <b>${e.nombre}</b>
          <div><span>${e.descripcion}</span></div>
        </div>
      </div>
    `;
  }).join('');

  $('material-leccion').innerHTML = filas;
  escribir('boton-iniciar', '▶ Iniciar práctica');
  $('boton-reclamar').disabled = true;
  escribir('boton-reclamar', yaCompletada(l.id) ? '🔒 Repite la práctica (ya ganaste el XP de esta lección)' : `🔒 Completa la práctica para reclamar +${XP_POR_LECCION} XP`);
  mostrar('leccion');
}

/* ========== 6. PRÁCTICA Y RECONOCIMIENTO PRECISO DE MANO ========== */
$('boton-iniciar').onclick = iniciarPractica;
$('boton-saltar').onclick = siguiente;
$('boton-salir').onclick = () => { pararCamara(); mostrar('leccion'); };

function reiniciarSeguimiento() {
  historialFrames = [];
  cuadrosEstables = 0;
  bloqueado = false;
}

function iniciarPractica() {
  ejercicios = ejerciciosDe(leccion);
  indice = 0;
  reiniciarSeguimiento();
  $('caja-camara').hidden = false;
  escribir('boton-saltar', 'Saltar');
  escribir('titulo-practica', leccion.titulo);
  mostrar('practica');
  pintarEjercicio();
  iniciarCamara();
}

function responder(texto, clase) { escribir('respuesta', texto); $('respuesta').className = clase || ''; }

function pintarEjercicio() {
  if (indice >= ejercicios.length) return terminar();
  reiniciarSeguimiento();
  const e = ejercicios[indice];
  escribir('progreso-practica', `${indice + 1} / ${ejercicios.length}`);
  responder('Muestra tu mano frente a la cámara…', '');
  escribir('objetivo-practica', e.nombre);
  escribir('descripcion-practica', e.descripcion);
  pintarReferencia(e);
}

function pintarReferencia(e) {
  const caja = $('caja-referencia'), imagen = $('imagen-referencia');
  const fuente = e.imagenSrc || e.respaldoSrc || (e.abecedario ? ABECEDARIO : '');
  let paso = 0;
  caja.hidden = !fuente;
  imagen.onerror = () => {
    if (paso === 0 && e.respaldoSrc && fuente !== e.respaldoSrc) {
      paso = 1;
      imagen.src = e.respaldoSrc;
    } else if (paso <= 1 && fuente !== ABECEDARIO) {
      paso = 2;
      imagen.src = ABECEDARIO;
    } else {
      caja.hidden = true;
    }
  };
  if (fuente) imagen.src = fuente;
}

function siguiente() { indice++; pintarEjercicio(); }

function terminar() {
  pararCamara();
  avisar('🎯 ¡Práctica completada!');
  mostrar('leccion');
  $('boton-reclamar').disabled = false;
  escribir('boton-reclamar', yaCompletada(leccion.id) ? '✔ Terminar (sin XP extra)' : `⚡ Reclamar recompensa: +${XP_POR_LECCION} XP`);
}

/* ----- Cámara y MediaPipe ----- */
function cargando(texto, reintentar) {
  $('pantalla-carga').hidden = !texto;
  escribir('texto-carga', texto || '');
  $('boton-reintentar').hidden = !reintentar;
}

function prepararManos() {
  if (!manosListas) {
    if (!window.Hands) return Promise.reject(new Error('MediaPipe no cargó'));
    manos = new Hands({ locateFile: (archivo) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${archivo}` });
    manos.setOptions({ maxNumHands: 1, modelComplexity: 1, minDetectionConfidence: 0.75, minTrackingConfidence: 0.65 });
    manos.onResults(alResultado);
    manosListas = manos.initialize().catch((error) => { manosListas = null; throw error; });
  }
  return manosListas;
}

async function iniciarCamara() {
  const mia = ++sesionCamara;
  cargando('Preparando cámara…');
  clearTimeout(vigilante);
  vigilante = setTimeout(() => cargando('Está tardando más de lo normal. Revisa tu conexión o toca Reintentar.', true), 20000);
  try {
    await prepararManos();
    if (mia !== sesionCamara) return;
    const video = $('video-camara');
    camara = new Camera(video, { onFrame: async () => { if (manos && camara) await manos.send({ image: video }); }, width: 640, height: 480 });
    await camara.start();
  } catch {
    if (mia !== sesionCamara) return;
    clearTimeout(vigilante);
    cargando('No se pudo iniciar la cámara. Permítela en tu navegador y toca Reintentar.', true);
  }
}

function pararCamara() {
  sesionCamara++;
  clearTimeout(vigilante);
  reiniciarSeguimiento();
  try { camara && camara.stop(); } catch {}
  camara = null;
  const video = $('video-camara');
  if (video.srcObject) { video.srcObject.getTracks().forEach((t) => t.stop()); video.srcObject = null; }
}

$('boton-reintentar').onclick = () => {
  pararCamara();
  try { manos && manos.close(); } catch {}
  manos = manosListas = null;
  iniciarCamara();
};

/* ----- Geometría normalizada y análisis de movimiento ----- */
function dist2D(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function tamanoPalma(p) {
  return Math.max(dist2D(p[0], p[9]), 0.04);
}

// Relación de extensión: ~0.70-0.95 doblado, ~0.95-1.18 curvado, >=1.15 extendido
function nivelExtensionDedo(p, pipIdx, tipIdx, palma) {
  const dPip = dist2D(p[0], p[pipIdx]) / palma;
  const dTip = dist2D(p[0], p[tipIdx]) / palma;
  return dTip / Math.max(dPip, 0.05);
}

function dedoExtendido(p, pipIdx, tipIdx, palma, umbral = 1.14) {
  return nivelExtensionDedo(p, pipIdx, tipIdx, palma) >= umbral;
}

function dedoCurvado(p, pipIdx, tipIdx, palma) {
  const r = nivelExtensionDedo(p, pipIdx, tipIdx, palma);
  return r >= 0.92 && r < 1.16;
}

function analizarMano(p) {
  const palma = tamanoPalma(p);

  const extIndice = nivelExtensionDedo(p, 6, 8, palma);
  const extMedio = nivelExtensionDedo(p, 10, 12, palma);
  const extAnular = nivelExtensionDedo(p, 14, 16, palma);
  const extMenique = nivelExtensionDedo(p, 18, 20, palma);

  const pulgar = (dist2D(p[4], p[17]) / palma) > (dist2D(p[2], p[17]) / palma) + 0.14;
  const indice = extIndice >= 1.14;
  const medio = extMedio >= 1.14;
  const anular = extAnular >= 1.14;
  const menique = extMenique >= 1.14;

  const curvadoIndice = dedoCurvado(p, 6, 8, palma);
  const curvadoMedio = dedoCurvado(p, 10, 12, palma);
  const curvadoAnular = dedoCurvado(p, 14, 16, palma);
  const curvadoMenique = dedoCurvado(p, 18, 20, palma);

  const separacionIndiceMedio = dist2D(p[8], p[12]) / palma;
  const distanciaIndicePulgar = dist2D(p[8], p[4]) / palma;
  const dedosAbiertos = [indice, medio, anular, menique].filter(Boolean).length;
  const dedosCurvados = [curvadoIndice, curvadoMedio, curvadoAnular, curvadoMenique].filter(Boolean).length;

  return {
    palma,
    pulgar,
    indice,
    medio,
    anular,
    menique,
    extIndice,
    extMedio,
    extAnular,
    extMenique,
    dedosAbiertos,
    dedosCurvados,
    separacionIndiceMedio,
    distanciaIndicePulgar
  };
}

function calcularMetricasMovimiento(frames) {
  if (frames.length < 6) {
    return { desplazamiento: 0, cambiosDireccionX: 0, picosMovimiento: 0 };
  }

  let desplazamiento = 0;
  let cambiosDireccionX = 0;
  let prevDirX = 0;
  let picosMovimiento = 0;

  for (let i = 1; i < frames.length; i++) {
    const prev = frames[i - 1];
    const curr = frames[i];
    const refEscala = (prev.palma + curr.palma) * 0.5;

    const dMuneca = dist2D(prev.muneca, curr.muneca) / refEscala;
    const dIndice = dist2D(prev.indice, curr.indice) / refEscala;
    const dMedio = dist2D(prev.medio, curr.medio) / refEscala;
    const paso = (dMuneca + dIndice + dMedio) / 3;

    desplazamiento += paso;
    if (paso > 0.09) picosMovimiento++;

    const dx = curr.indice.x - prev.indice.x;
    if (Math.abs(dx) / refEscala > 0.06) {
      const dirX = Math.sign(dx);
      if (prevDirX !== 0 && dirX !== prevDirX) cambiosDireccionX++;
      prevDirX = dirX;
    }
  }

  return { desplazamiento, cambiosDireccionX, picosMovimiento };
}

function evaluarObjetivo(puntos, historial, objetivoRaw) {
  const m = analizarMano(puntos);
  const mov = calcularMetricasMovimiento(historial);
  const objetivo = objetivoRaw.trim().toUpperCase();

  // Palabras, frases y conversaciones
  if (objetivo.length > 1 && !CODIGOS_LETRAS[objetivo]) {
    const hayMano = puntos && puntos.length >= 21;
    if (!hayMano) return { ok: false, pista: 'Coloca tu mano frente a la cámara con buena luz.' };
    const manoActiva = m.dedosAbiertos >= 1 || m.dedosCurvados >= 1 || m.pulgar || m.palma > 0.05;
    if (!manoActiva) return { ok: false, pista: 'Forma la seña con tu mano frente a la cámara.' };
    if (mov.desplazamiento < 0.28) {
      return { ok: false, pista: 'Haz el movimiento o gesto de la frase con claridad.' };
    }
    return { ok: true, pista: `¡Seña "${objetivoRaw}" detectada!` };
  }

  switch (objetivo) {
    case 'A': {
      const ok = m.dedosAbiertos === 0 && m.pulgar && mov.desplazamiento < 0.38;
      return { ok, pista: ok ? '¡Letra A correcta!' : 'Cierra los 4 dedos en puño con el pulgar hacia un lado y sin moverla.' };
    }
    case 'B': {
      const ok = m.indice && m.medio && m.anular && m.menique && !m.pulgar && m.separacionIndiceMedio < 0.28 && mov.desplazamiento < 0.38;
      return { ok, pista: ok ? '¡Letra B correcta!' : 'Mantén los 4 dedos juntos y extendidos, con el pulgar doblado.' };
    }
    case 'C': {
      const manoMuyEstirada = m.extIndice > 1.22 && m.extMedio > 1.22 && m.extAnular > 1.20;
      const enArco = m.distanciaIndicePulgar > 0.35 && m.distanciaIndicePulgar < 1.35;
      const ok = !manoMuyEstirada && enArco && (m.dedosCurvados + m.dedosAbiertos) >= 3 && m.dedosCurvados >= 2 && mov.desplazamiento < 0.42;
      return { ok, pista: ok ? '¡Letra C correcta!' : 'Curva los dedos en C (sin abrirlos totalmente rectos ni cerrarlos en puño).' };
    }
    case 'D': {
      const otrosCerrados = m.extMedio < 1.12 && m.extAnular < 1.12 && m.extMenique < 1.12;
      const ok = m.indice && otrosCerrados && mov.desplazamiento < 0.42;
      return { ok, pista: ok ? '¡Letra D correcta!' : 'Extiende solo el dedo índice y mantén los demás cerrados.' };
    }
    case 'E': {
      const ok = m.dedosAbiertos === 0 && !m.pulgar && mov.desplazamiento < 0.38;
      return { ok, pista: ok ? '¡Letra E correcta!' : 'Dobla todos los dedos hacia la palma sin sacar el pulgar.' };
    }
    case 'F': {
      const ok = m.medio && m.anular && m.menique && m.distanciaIndicePulgar < 0.55 && mov.desplazamiento < 0.40;
      return { ok, pista: ok ? '¡Letra F correcta!' : 'Une índice y pulgar y mantén medio, anular y meñique extendidos.' };
    }
    case 'G': {
      const ok = m.indice && m.pulgar && !m.medio && !m.anular && !m.menique && mov.desplazamiento < 0.40;
      return { ok, pista: ok ? '¡Letra G correcta!' : 'Apunta índice y pulgar hacia el lado con los demás dedos cerrados.' };
    }
    case 'H': {
      const ok = m.indice && m.medio && !m.anular && !m.menique && m.separacionIndiceMedio < 0.25 && mov.desplazamiento < 0.40;
      return { ok, pista: ok ? '¡Letra H correcta!' : 'Extiende índice y medio juntos hacia el lado y cierra los demás dedos.' };
    }
    case 'I': {
      const ok = !m.indice && !m.medio && !m.anular && m.menique && !m.pulgar && mov.desplazamiento < 0.38;
      return { ok, pista: ok ? '¡Letra I correcta!' : 'Levanta únicamente el dedo meñique y mantén el resto cerrado.' };
    }
    case 'J': {
      const posturaJ = !m.indice && !m.medio && !m.anular && m.menique;
      const tieneMov = mov.desplazamiento >= 0.45 && mov.picosMovimiento >= 2;
      const ok = posturaJ && tieneMov;
      if (!posturaJ) return { ok: false, pista: 'Levanta el meñique en postura de J.' };
      if (!tieneMov) return { ok: false, pista: 'Traza el giro de la J con el meñique.' };
      return { ok: true, pista: '¡Letra J correcta!' };
    }
    case 'K': {
      const posturaK = m.indice && m.medio && !m.anular && !m.menique && m.pulgar;
      const tieneMov = mov.desplazamiento >= 0.42 && mov.picosMovimiento >= 2;
      const ok = posturaK && tieneMov;
      if (!posturaK) return { ok: false, pista: 'Extiende índice, medio y pulgar en postura de K.' };
      if (!tieneMov) return { ok: false, pista: 'Haz el movimiento característico de la K.' };
      return { ok: true, pista: '¡Letra K correcta!' };
    }
    case 'L': {
      const ok = m.indice && m.pulgar && !m.medio && !m.anular && !m.menique && mov.desplazamiento < 0.30;
      return { ok, pista: ok ? '¡Letra L correcta!' : 'Forma una L con pulgar e índice y mantenla firme (sin moverla como LL).' };
    }
    case 'LL': {
      const posturaLL = m.indice && m.pulgar && !m.medio && !m.anular && !m.menique;
      const tieneMovimientoLL = mov.desplazamiento >= 0.45 && mov.picosMovimiento >= 2;
      const ok = posturaLL && tieneMovimientoLL;
      if (!posturaLL) return { ok: false, pista: 'Coloca pulgar e índice en L.' };
      if (!tieneMovimientoLL) return { ok: false, pista: 'Haz el movimiento/repetición de la LL.' };
      return { ok: true, pista: '¡Letra LL correcta!' };
    }
    case 'M': {
      const ok = !m.indice && !m.medio && !m.anular && !m.menique && !m.pulgar && mov.desplazamiento < 0.38;
      return { ok, pista: ok ? '¡Letra M correcta!' : 'Dobla índice, medio y anular sobre el pulgar y mantén estable.' };
    }
    case 'N': {
      const posturaN = !m.indice && !m.medio && !m.anular && !m.menique && mov.cambiosDireccionX < 2 && mov.desplazamiento < 0.38;
      return { ok: posturaN, pista: posturaN ? '¡Letra N correcta!' : 'Mantén los dedos doblados sobre el pulgar sin oscilar como Ñ.' };
    }
    case 'Ñ': {
      const baseÑ = !m.anular && !m.menique;
      const oscila = mov.cambiosDireccionX >= 2 && mov.desplazamiento >= 0.45;
      const ok = baseÑ && oscila;
      if (!baseÑ) return { ok: false, pista: 'Mantén los dedos doblados en posición de la Ñ.' };
      if (!oscila) return { ok: false, pista: 'Haz el movimiento oscilatorio de lado a lado para la Ñ.' };
      return { ok: true, pista: '¡Letra Ñ correcta!' };
    }
    case 'O': {
      const ok = m.dedosAbiertos === 0 && m.distanciaIndicePulgar < 0.65 && mov.desplazamiento < 0.38;
      return { ok, pista: ok ? '¡Letra O correcta!' : 'Junta las yemas de los dedos con el pulgar formando un óvalo/O.' };
    }
    case 'P': {
      const ok = m.indice && m.medio && !m.anular && !m.menique && mov.desplazamiento < 0.42;
      return { ok, pista: ok ? '¡Letra P correcta!' : 'Coloca índice y medio extendidos con la postura de la P.' };
    }
    case 'Q': {
      const posturaQ = m.indice && m.pulgar && !m.medio && !m.anular && !m.menique;
      const tieneMov = mov.desplazamiento >= 0.42 && mov.picosMovimiento >= 2;
      const ok = posturaQ && tieneMov;
      if (!posturaQ) return { ok: false, pista: 'Coloca índice y pulgar en postura de Q.' };
      if (!tieneMov) return { ok: false, pista: 'Realiza el movimiento de la letra Q.' };
      return { ok: true, pista: '¡Letra Q correcta!' };
    }
    case 'R': {
      const ok = m.indice && m.medio && !m.anular && !m.menique && m.separacionIndiceMedio < 0.20 && mov.desplazamiento < 0.38;
      return { ok, pista: ok ? '¡Letra R correcta!' : 'Extiende índice y medio juntos/cruzados y baja anular y meñique.' };
    }
    case 'S': {
      const ok = m.dedosAbiertos === 0 && !m.pulgar && mov.desplazamiento < 0.38;
      return { ok, pista: ok ? '¡Letra S correcta!' : 'Cierra el puño con el pulgar cruzado al frente de los dedos.' };
    }
    case 'T': {
      const ok = m.dedosAbiertos === 0 && m.distanciaIndicePulgar < 0.60 && mov.desplazamiento < 0.38;
      return { ok, pista: ok ? '¡Letra T correcta!' : 'Coloca el pulgar entre el índice y los dedos cerrados.' };
    }
    case 'U': {
      const ok = m.indice && m.medio && !m.anular && !m.menique && m.separacionIndiceMedio < 0.22 && mov.desplazamiento < 0.38;
      return { ok, pista: ok ? '¡Letra U correcta!' : 'Extiende índice y medio juntos hacia arriba y baja los demás dedos.' };
    }
    case 'V': {
      const ok = m.indice && m.medio && !m.anular && !m.menique && m.separacionIndiceMedio > 0.25 && mov.desplazamiento < 0.38;
      return { ok, pista: ok ? '¡Letra V correcta!' : 'Abre índice y medio en V y baja anular y meñique.' };
    }
    case 'W': {
      const ok = m.indice && m.medio && m.anular && !m.menique && mov.desplazamiento < 0.38;
      return { ok, pista: ok ? '¡Letra W correcta!' : 'Extiende índice, medio y anular (3 dedos) y baja el meñique.' };
    }
    case 'X': {
      const posturaX = !m.medio && !m.anular && !m.menique;
      const tieneMov = mov.desplazamiento >= 0.42 && mov.picosMovimiento >= 2;
      const ok = posturaX && tieneMov;
      if (!posturaX) return { ok: false, pista: 'Mantén los dedos cerrados en postura de X.' };
      if (!tieneMov) return { ok: false, pista: 'Haz el movimiento de gancho/flexión de la X.' };
      return { ok: true, pista: '¡Letra X correcta!' };
    }
    case 'Y': {
      const ok = m.pulgar && m.menique && !m.indice && !m.medio && !m.anular && mov.desplazamiento < 0.38;
      return { ok, pista: ok ? '¡Letra Y correcta!' : 'Extiende pulgar y meñique y mantén los dedos centrales cerrados.' };
    }
    case 'Z': {
      const posturaZ = m.indice && !m.medio && !m.anular && !m.menique;
      const tieneMov = mov.desplazamiento >= 0.50 && mov.picosMovimiento >= 2;
      const ok = posturaZ && tieneMov;
      if (!posturaZ) return { ok: false, pista: 'Extiende el dedo índice para trazar la Z.' };
      if (!tieneMov) return { ok: false, pista: 'Traza el movimiento en zigzag de la Z.' };
      return { ok: true, pista: '¡Letra Z correcta!' };
    }
    default: {
      return { ok: false, pista: `Alinea la forma de la letra ${objetivo} con la imagen de referencia.` };
    }
  }
}

function alResultado(resultado) {
  if (!$('pantalla-carga').hidden) { clearTimeout(vigilante); cargando(''); }
  const video = $('video-camara'), lienzo = $('lienzo-manos'), pincel = lienzo.getContext('2d');
  lienzo.width = video.videoWidth || 640;
  lienzo.height = video.videoHeight || 480;
  pincel.clearRect(0, 0, lienzo.width, lienzo.height);

  const puntos = resultado.multiHandLandmarks && resultado.multiHandLandmarks[0];
  if (!puntos || puntos.length < 21 || !leccion) {
    cuadrosEstables = 0;
    if (!bloqueado && indice < ejercicios.length) {
      responder('No se detecta la mano completa. Acércala con buena luz.', '');
    }
    return;
  }

  drawConnectors(pincel, puntos, HAND_CONNECTIONS, { color: '#00ff80', lineWidth: 3 });
  drawLandmarks(pincel, puntos, { color: '#00f0ff', lineWidth: 2, radius: 4 });

  if (bloqueado || indice >= ejercicios.length) return;

  const palma = tamanoPalma(puntos);
  historialFrames.push({
    palma,
    muneca: { x: puntos[0].x, y: puntos[0].y },
    indice: { x: puntos[8].x, y: puntos[8].y },
    medio: { x: puntos[12].x, y: puntos[12].y }
  });
  if (historialFrames.length > MAX_HISTORIAL) historialFrames.shift();

  const e = ejercicios[indice];
  const evaluacion = evaluarObjetivo(puntos, historialFrames, e.nombre);

  if (evaluacion.ok) {
    cuadrosEstables++;
    if (cuadrosEstables >= CUADROS_REQUERIDOS) {
      bloqueado = true;
      cuadrosEstables = 0;
      responder(`✅ ${evaluacion.pista}`, 'bien');
      const sesion = sesionCamara;
      setTimeout(() => {
        if (sesion === sesionCamara) {
          bloqueado = false;
          siguiente();
        }
      }, 1500);
    } else {
      responder(`Mantén la seña… (${cuadrosEstables}/${CUADROS_REQUERIDOS})`, 'bien');
    }
  } else {
    cuadrosEstables = 0;
    responder(evaluacion.pista, 'mal');
  }
}

/* ========== 7. RECOMPENSA (XP) ========== */
$('boton-reclamar').onclick = async () => {
  $('boton-reclamar').disabled = true;
  const primeraVez = !yaCompletada(leccion.id);
  if (primeraVez) {
    usuario.completadas.push(leccion.id);
    usuario.xp += XP_POR_LECCION;
    if (usuario.xp >= XP_POR_NIVEL) { usuario.nivel++; usuario.xp -= XP_POR_NIVEL; }
    await guardarProgreso();
    pintarJugador();
  }
  avisar(primeraVez ? `⚡ ¡+${XP_POR_LECCION} XP!` : 'Lección repetida: sin XP extra');
  setTimeout(() => mostrar('lecciones'), 1500);
};
