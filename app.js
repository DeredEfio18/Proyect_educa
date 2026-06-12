const preguntasPorGrado = {
  1: [
    { q: '¿Cuánto es 6 + 5?', opciones: ['9', '11', '12'], correcta: 1 },
    { q: 'Cuenta los lados de un triángulo.', opciones: ['2', '3', '4'], correcta: 1 },
    { q: '¿Cuál es la letra inicial de “sol”?', opciones: ['S', 'L', 'P'], correcta: 0 },
    { q: '¿Qué forma tiene una moneda de 1 sol?', opciones: ['Círculo', 'Cuadrado', 'Triángulo'], correcta: 0 },
    { q: '¿Cuánto es 8 - 3?', opciones: ['4', '5', '6'], correcta: 1 },
    { q: '¿Qué número viene después del 9?', opciones: ['8', '10', '11'], correcta: 1 },
    { q: '¿Cuántos dedos tiene una mano?', opciones: ['4', '5', '6'], correcta: 1 },
    { q: '¿Qué color es el cielo en un día soleado?', opciones: ['Azul', 'Verde', 'Rojo'], correcta: 0 },
    { q: '¿Cuánto es 2 + 7?', opciones: ['8', '9', '10'], correcta: 1 },
    { q: '¿Qué animal dice “miau”?', opciones: ['Perro', 'Gato', 'Vaca'], correcta: 1 },
    { q: '¿Cuántos lados tiene un cuadrado?', opciones: ['3', '4', '5'], correcta: 1 },
    { q: '¿Qué fruta es roja y redonda?', opciones: ['Banana', 'Manzana', 'Naranja'], correcta: 1 },
    { q: '¿Cuánto es 10 - 4?', opciones: ['5', '6', '7'], correcta: 1 },
    { q: '¿Qué día viene después de lunes?', opciones: ['Domingo', 'Martes', 'Miércoles'], correcta: 1 },
    { q: '¿Cuántos ojos tienes?', opciones: ['1', '2', '3'], correcta: 1 }
  ],
  2: [
    { q: '¿Cuánto es 14 - 7?', opciones: ['5', '7', '8'], correcta: 1 },
    { q: '¿Qué palabra es un verbo?', opciones: ['Correr', 'Mesa', 'Rojo'], correcta: 0 },
    { q: '¿Qué animal es mamífero?', opciones: ['Gallina', 'Perro', 'Lagartija'], correcta: 1 },
    { q: '¿Cuántos minutos hay en una hora?', opciones: ['30', '60', '90'], correcta: 1 },
    { q: '¿Cuánto es 15 + 6?', opciones: ['20', '21', '22'], correcta: 1 },
    { q: '¿Qué palabra es un sustantivo?', opciones: ['Casa', 'Correr', 'Azul'], correcta: 0 },
    { q: '¿Cuántos días tiene una semana?', opciones: ['5', '7', '8'], correcta: 1 },
    { q: '¿Qué animal vive en el agua?', opciones: ['Pez', 'Gato', 'Pájaro'], correcta: 0 },
    { q: '¿Cuánto es 18 - 9?', opciones: ['8', '9', '10'], correcta: 1 },
    { q: '¿Qué forma tiene una pelota?', opciones: ['Cuadrado', 'Triángulo', 'Círculo'], correcta: 2 },
    { q: '¿Cuántos meses tiene un año?', opciones: ['10', '12', '14'], correcta: 1 },
    { q: '¿Qué animal es más grande: elefante o ratón?', opciones: ['Iguales', 'Elefante', 'Ratón'], correcta: 1 },
    { q: '¿Cuánto es 12 ÷ 3?', opciones: ['3', '4', '5'], correcta: 1 },
    { q: '¿Qué color es la hierba?', opciones: ['Rojo', 'Verde', 'Azul'], correcta: 1 },
    { q: '¿Cuántos segundos hay en un minuto?', opciones: ['30', '60', '90'], correcta: 1 }
  ],
  3: [
    { q: 'El plural de “lápiz” es…', opciones: ['Lápizs', 'Lápices', 'Lápiz'], correcta: 1 },
    { q: '¿Cuánto es 7 × 6?', opciones: ['42', '48', '36'], correcta: 0 },
    { q: '¿Qué órgano nos permite respirar?', opciones: ['Corazón', 'Pulmones', 'Riñones'], correcta: 1 },
    { q: '¿Qué planeta es conocido como el “planeta rojo”?', opciones: ['Marte', 'Júpiter', 'Saturno'], correcta: 0 },
    { q: '¿Cuánto es 25 - 13?', opciones: ['11', '12', '13'], correcta: 1 },
    { q: '¿Qué palabra es un adjetivo?', opciones: ['Grande', 'Correr', 'Casa'], correcta: 0 },
    { q: '¿Cuántos huesos tiene el cuerpo humano?', opciones: ['206', '208', '210'], correcta: 0 },
    { q: '¿Qué animal es un reptil?', opciones: ['Serpiente', 'Perro', 'Pájaro'], correcta: 0 },
    { q: '¿Cuánto es 9 × 5?', opciones: ['40', '45', '50'], correcta: 1 },
    { q: '¿Qué continente es el más grande?', opciones: ['África', 'Asia', 'Europa'], correcta: 1 },
    { q: '¿Cuánto es 36 ÷ 6?', opciones: ['5', '6', '7'], correcta: 1 },
    { q: '¿Qué gas respiramos?', opciones: ['Oxígeno', 'Hidrógeno', 'Nitrógeno'], correcta: 0 },
    { q: '¿Cuántos lados tiene un hexágono?', opciones: ['5', '6', '7'], correcta: 1 },
    { q: '¿Qué animal es un primate?', opciones: ['Mono', 'Tigre', 'Elefante'], correcta: 0 },
    { q: '¿Cuánto es 4 × 8?', opciones: ['30', '32', '34'], correcta: 1 }
  ],
  4: [
    { q: '¿Cuál es el sujeto en “Los niños leen cuentos”?', opciones: ['leen', 'cuentos', 'Los niños'], correcta: 2 },
    { q: 'El área de un rectángulo de 5×3 es…', opciones: ['8', '15', '30'], correcta: 1 },
    { q: '¿Qué fuerza hace caer los objetos al suelo?', opciones: ['Magnetismo', 'Gravedad', 'Electricidad'], correcta: 1 },
    { q: 'Un ángulo recto mide…', opciones: ['45°', '90°', '180°'], correcta: 1 },
    { q: '¿Cuánto es 48 ÷ 6?', opciones: ['7', '8', '9'], correcta: 1 },
    { q: '¿Qué tipo de palabra es “rápidamente”?', opciones: ['Sustantivo', 'Verbo', 'Adverbio'], correcta: 2 },
    { q: '¿Cuántos planetas hay en el sistema solar?', opciones: ['7', '8', '9'], correcta: 1 },
    { q: '¿Qué es un eclipse?', opciones: ['Lluvia', 'Oscurecimiento del Sol', 'Viento fuerte'], correcta: 1 },
    { q: '¿Cuánto es 7 × 9?', opciones: ['60', '63', '66'], correcta: 1 },
    { q: '¿Qué océano es el más grande?', opciones: ['Atlántico', 'Pacífico', 'Índico'], correcta: 1 },
    { q: '¿Cuánto es 100 - 37?', opciones: ['62', '63', '64'], correcta: 1 },
    { q: '¿Qué animal es un marsupial?', opciones: ['Canguro', 'León', 'Tigre'], correcta: 0 },
    { q: '¿Cuántos grados tiene un círculo?', opciones: ['180', '360', '90'], correcta: 1 },
    { q: '¿Qué es la fotosíntesis?', opciones: ['Respiración', 'Conversión de luz en energía', 'Digestión'], correcta: 1 },
    { q: '¿Cuánto es 5 × 12?', opciones: ['50', '60', '70'], correcta: 1 }
  ],
  5: [
    { q: '¿Cuál es el prefijo de “desconectar”?', opciones: ['con', 'des', 'nectar'], correcta: 1 },
    { q: '¿Cuánto es 3/4 en porcentaje?', opciones: ['50%', '75%', '80%'], correcta: 1 },
    { q: '¿Qué tipo de energía proviene del Sol?', opciones: ['Geotérmica', 'Solar', 'Eólica'], correcta: 1 },
    { q: '¿Cuál es la capital de Perú?', opciones: ['Lima', 'Cusco', 'Arequipa'], correcta: 0 },
    { q: '¿Cuánto es 144 ÷ 12?', opciones: ['11', '12', '13'], correcta: 1 },
    { q: '¿Qué es un sinónimo de “rápido”?', opciones: ['Lento', 'Veloz', 'Tranquilo'], correcta: 1 },
    { q: '¿Cuántos estados tiene la materia?', opciones: ['2', '3', '4'], correcta: 1 },
    { q: '¿Qué río es el más largo del mundo?', opciones: ['Amazonas', 'Nilo', 'Yangtsé'], correcta: 1 },
    { q: '¿Cuánto es 8 × 11?', opciones: ['80', '88', '96'], correcta: 1 },
    { q: '¿Qué es la democracia?', opciones: ['Gobierno de uno', 'Gobierno del pueblo', 'Gobierno militar'], correcta: 1 },
    { q: '¿Cuánto es 200 - 67?', opciones: ['132', '133', '134'], correcta: 1 },
    { q: '¿Qué animal es un carnívoro?', opciones: ['León', 'Vaca', 'Conejo'], correcta: 0 },
    { q: '¿Cuántos lados tiene un dodecágono?', opciones: ['10', '12', '14'], correcta: 1 },
    { q: '¿Qué es la evaporación?', opciones: ['Congelación', 'Conversión de líquido a gas', 'Fusión'], correcta: 1 },
    { q: '¿Cuánto es 6 × 15?', opciones: ['80', '90', '100'], correcta: 1 }
  ],
  6: [
    { q: '¿Cuál es el antónimo de “superficial”?', opciones: ['Profundo', 'Ligero', 'Simple'], correcta: 0 },
    { q: 'Resuelve: 180 ÷ 12', opciones: ['12', '15', '18'], correcta: 1 },
    { q: '¿Qué es una célula?', opciones: ['El órgano más grande', 'La unidad básica de la vida', 'Un tejido del corazón'], correcta: 1 },
    { q: 'Un prisma rectangular tiene…', opciones: ['3 caras', '5 caras', '6 caras'], correcta: 2 },
    { q: '¿Cuánto es 256 ÷ 16?', opciones: ['14', '15', '16'], correcta: 1 },
    { q: '¿Qué es un homónimo?', opciones: ['Palabra con mismo sonido', 'Palabra opuesta', 'Palabra extranjera'], correcta: 0 },
    { q: '¿Cuántos elementos químicos hay en la tabla periódica?', opciones: ['100', '118', '120'], correcta: 1 },
    { q: '¿Qué es la tectónica de placas?', opciones: ['Movimiento de continentes', 'Rotación de la Tierra', 'Órbitas planetarias'], correcta: 0 },
    { q: '¿Cuánto es 13 × 17?', opciones: ['210', '221', '232'], correcta: 1 },
    { q: '¿Qué es el PIB?', opciones: ['Producto Interno Bruto', 'Presión Internacional Baja', 'Planeta Interior Básico'], correcta: 0 },
    { q: '¿Cuánto es 500 - 189?', opciones: ['310', '311', '312'], correcta: 1 },
    { q: '¿Qué animal es un invertebrado?', opciones: ['Pulpo', 'Tiburón', 'Delfín'], correcta: 0 },
    { q: '¿Cuántos grados tiene un triángulo equilátero?', opciones: ['180', '360', '90'], correcta: 0 },
    { q: '¿Qué es la mitosis?', opciones: ['División celular', 'Respiración', 'Digestión'], correcta: 0 },
    { q: '¿Cuánto es 9 × 19?', opciones: ['160', '171', '182'], correcta: 1 }
  ],
  general: [
    { q: '¿Qué signo de puntuación usamos al final de una pregunta?', opciones: ['Punto', 'Interrogación', 'Coma'], correcta: 1 },
    { q: '¿Qué órgano bombea la sangre?', opciones: ['Pulmón', 'Hígado', 'Corazón'], correcta: 2 },
    { q: 'Para reciclar plástico usamos el contenedor de color…', opciones: ['Verde', 'Amarillo', 'Azul'], correcta: 1 },
    { q: '¿Cuál es el sinónimo de «feliz»?', opciones: ['Contento', 'Triste', 'Aburrido'], correcta: 0 },
    { q: '¿Qué planeta es el tercero desde el Sol?', opciones: ['Venus', 'Tierra', 'Marte'], correcta: 1 },
    { q: '¿Cuántos continentes hay?', opciones: ['5', '6', '7'], correcta: 2 },
    { q: '¿Qué animal es el símbolo de la sabiduría?', opciones: ['León', 'Búho', 'Águila'], correcta: 1 },
    { q: '¿Cuántos colores tiene el arcoíris?', opciones: ['5', '6', '7'], correcta: 2 },
    { q: '¿Qué es un sinónimo de “grande”?', opciones: ['Pequeño', 'Enorme', 'Delgado'], correcta: 1 },
    { q: '¿Cuántos dedos tiene un pie?', opciones: ['4', '5', '6'], correcta: 1 },
    { q: '¿Qué océano está al oeste de América?', opciones: ['Atlántico', 'Pacífico', 'Índico'], correcta: 1 },
    { q: '¿Cuántos sentidos tiene el ser humano?', opciones: ['4', '5', '6'], correcta: 1 },
    { q: '¿Qué es un triángulo?', opciones: ['Cuadrado', 'Círculo', 'Figura de 3 lados'], correcta: 2 },
    { q: '¿Cuántos días tiene febrero en un año no bisiesto?', opciones: ['28', '29', '30'], correcta: 0 },
    { q: '¿Qué animal es conocido como “el rey de la selva”?', opciones: ['Tigre', 'León', 'Elefante'], correcta: 1 }
  ]
};

const STORAGE_USER = 'vc_usuario';
const STORAGE_USERS = 'vc_usuarios';
const STORAGE_LOGS = 'vc_logs';
const STORAGE_VIDEOS = 'vc_videos';
const STORAGE_MATERIALES = 'vc_materiales';
const STORAGE_COMPETENCIAS = 'vc_competencias';
const STORAGE_EVALUACIONES = 'vc_evaluaciones';
const STORAGE_AVISOS = 'vc_avisos';
const STORAGE_ENTREGAS = 'vc_entregas';
const STORAGE_HISTORIAL = 'vc_historial';
const API_URL = location.protocol === 'file:' || location.port === '5500'
  ? 'http://localhost/Proyect_Educa/api.php'
  : 'api.php';

let bancoActual = preguntasPorGrado.general;
let preguntasUsadas = [];
let puntaje = Number(localStorage.getItem('puntajeVC')) || 0;
let preguntaQuizActual = null;
let intentoPreguntaConsumido = false;
let syncPromise = null;
let consultaDniTimer = null;
let ultimoDniConsultado = '';
let ultimoNombreAutocompletado = '';
const cacheDni = new Map();

const puntajeSpan = document.getElementById('puntaje');
const preguntaEl = document.getElementById('pregunta');
const opcionesEl = document.getElementById('opciones');
const resultadoEl = document.getElementById('resultado');
const barra = document.getElementById('barra');
const progLabel = document.getElementById('progLabel');
const saludo = document.getElementById('saludo');
const intro = document.getElementById('intro');
const loginFormTop = document.getElementById('loginFormTop');
const registroForm = document.getElementById('registroForm');
const loginMsgTop = document.getElementById('loginMsgTop');
const registroMsg = document.getElementById('registroMsg');
const dniRegInput = document.getElementById('dniReg');
const nombreRegInput = document.getElementById('nombreReg');
const tabs = document.querySelectorAll('.tab');
const vistas = {
  login: document.getElementById('vista-login'),
  registro: document.getElementById('vista-registro'),
  invitado: document.getElementById('vista-invitado')
};
const portada = document.getElementById('portada');
const contenido = document.getElementById('contenido');
const btnInvitado = document.getElementById('btnInvitado');
const logoutHeader = document.getElementById('logoutHeader');
const ingresarHeader = document.querySelector('a[href="#login"]');
const barraNavegacion = document.getElementById('barraNavegacion');
const selectGrado = document.getElementById('selectGrado');
const gradoLabel = document.getElementById('gradoLabel');
const rolLabel = document.getElementById('rolLabel');
const temaClase = document.getElementById('temaClase');
const textoClase = document.getElementById('textoClase');
const actividadClase = document.getElementById('actividadClase');
const linkVideo = document.getElementById('linkVideo');
const btnEmpezarQuiz = document.getElementById('btnEmpezarQuiz');
const selectGradoWrap = document.getElementById('selectGradoWrap');
const formVideo = document.getElementById('formVideo');
const videoMsg = document.getElementById('videoMsg');
const listaVideos = document.getElementById('listaVideos');
const filtroTema = document.getElementById('filtroTema');
const btnGuardarVideo = document.getElementById('btnGuardarVideo');
const btnCancelarVideo = document.getElementById('btnCancelarVideo');
const formMaterialAula = document.getElementById('formMaterialAula');
const materialMsg = document.getElementById('materialMsg');
const listaMaterialesAula = document.getElementById('listaMaterialesAula');
const listaMaterialDocente = document.getElementById('listaMaterialDocente');
const materialesInfo = document.getElementById('materialesInfo');
const btnGuardarMaterial = document.getElementById('btnGuardarMaterial');
const btnCancelarMaterial = document.getElementById('btnCancelarMaterial');
const panelEstudiante = document.getElementById('panelEstudiante');
const listaAvisosEstudiante = document.getElementById('listaAvisosEstudiante');
const listaEntregasEstudiante = document.getElementById('listaEntregasEstudiante');
const formAvisoAula = document.getElementById('formAvisoAula');
const avisoMsg = document.getElementById('avisoMsg');
const listaAvisosDocente = document.getElementById('listaAvisosDocente');
const listaEntregasDocente = document.getElementById('listaEntregasDocente');
const btnReporteAula = document.getElementById('btnReporteAula');
const listaHistorialDocente = document.getElementById('listaHistorialDocente');
const panelDocente = document.getElementById('panelDocente');
const tablaLogs = document.getElementById('tablaLogs');
const panelCorregirLog = document.getElementById('panelCorregirLog');
const formCorregirLog = document.getElementById('formCorregirLog');
const logPreguntaEdit = document.getElementById('logPreguntaEdit');
const logCorrectaEdit = document.getElementById('logCorrectaEdit');
const logEditAlumno = document.getElementById('logEditAlumno');
const logEditMsg = document.getElementById('logEditMsg');
const btnCancelarLogEdit = document.getElementById('btnCancelarLogEdit');
const logOpcionesWrap = document.getElementById('logOpcionesWrap');
const logOpcionesCorreccion = document.getElementById('logOpcionesCorreccion');
const logOpcionesAviso = document.getElementById('logOpcionesAviso');
const logResultadoManualWrap = document.getElementById('logResultadoManualWrap');
const tarjetaQuiz = document.getElementById('tarjetaQuiz');
let logEnEdicion = null;
const tablaResumen = document.getElementById('tablaResumen');
const tablaAlumnosDocente = document.getElementById('tablaAlumnosDocente');
const formCompetenciasDocente = document.getElementById('formCompetenciasDocente');
const competenciasDocenteInput = document.getElementById('competenciasDocenteInput');
const competenciasDocenteMsg = document.getElementById('competenciasDocenteMsg');
const listaCompetenciasDocente = document.getElementById('listaCompetenciasDocente');
const formEvaluacionCompetencias = document.getElementById('formEvaluacionCompetencias');
const alumnoCompetencia = document.getElementById('alumnoCompetencia');
const competenciasAlumnoCampos = document.getElementById('competenciasAlumnoCampos');
const evaluacionCompetenciasMsg = document.getElementById('evaluacionCompetenciasMsg');
const competenciasResumenInfo = document.getElementById('competenciasResumenInfo');
const resumenCompetenciasAlumnos = document.getElementById('resumenCompetenciasAlumnos');
const docenteEstadoSesion = document.getElementById('docenteEstadoSesion');
const docenteEstadoGrado = document.getElementById('docenteEstadoGrado');
const docenteEstadoTop = document.getElementById('docenteEstadoTop');
const docenteMetricIntentos = document.getElementById('docenteMetricIntentos');
const docenteMetricIntentosNota = document.getElementById('docenteMetricIntentosNota');
const docenteMetricEfectividad = document.getElementById('docenteMetricEfectividad');
const docenteMetricEfectividadNota = document.getElementById('docenteMetricEfectividadNota');
const docenteMetricActivos = document.getElementById('docenteMetricActivos');
const docenteMetricActivosNota = document.getElementById('docenteMetricActivosNota');
const docenteMetricPublicaciones = document.getElementById('docenteMetricPublicaciones');
const docenteMetricPublicacionesNota = document.getElementById('docenteMetricPublicacionesNota');
const docenteTopAlumno = document.getElementById('docenteTopAlumno');
const docenteTopAlumnoNota = document.getElementById('docenteTopAlumnoNota');
const docenteGradoActivo = document.getElementById('docenteGradoActivo');
const docenteRecursosActivos = document.getElementById('docenteRecursosActivos');
const docenteRecursosActivosNota = document.getElementById('docenteRecursosActivosNota');
const docenteFeed = document.getElementById('docenteFeed');

async function apiRequest(action, payload = {}, method = 'POST') {
  const options = { method, headers: { Accept: 'application/json' } };
  if (method === 'GET') {
    const url = `${API_URL}?action=${encodeURIComponent(action)}`;
    const response = await fetch(url, options);
    const data = await parseApiResponse(response);
    if (!response.ok || data.ok === false) throw new Error(data.message || 'Error al conectar con la base de datos.');
    return data;
  }

  options.headers['Content-Type'] = 'application/json';
  options.body = JSON.stringify({ action, ...payload });
  const response = await fetch(API_URL, options);
  const data = await parseApiResponse(response);
  if (!response.ok || data.ok === false) throw new Error(data.message || 'Error al conectar con la base de datos.');
  return data;
}

async function parseApiResponse(response) {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch (error) {
    throw new Error('La API no devolvio JSON. Abre la pagina desde http://localhost/Proyect_Educa/index.html o verifica que Apache y MySQL esten activos en XAMPP.');
  }
}

function guardarCacheLocal(data) {
  if (data.usuarios) localStorage.setItem(STORAGE_USERS, JSON.stringify(data.usuarios));
  if (data.videos) localStorage.setItem(STORAGE_VIDEOS, JSON.stringify(data.videos));
  if (data.materiales) localStorage.setItem(STORAGE_MATERIALES, JSON.stringify(data.materiales));
  if (data.logs) localStorage.setItem(STORAGE_LOGS, JSON.stringify(data.logs));
  if (data.competencias) localStorage.setItem(STORAGE_COMPETENCIAS, JSON.stringify(data.competencias));
  if (data.evaluaciones) localStorage.setItem(STORAGE_EVALUACIONES, JSON.stringify(data.evaluaciones));
  if (data.avisos) localStorage.setItem(STORAGE_AVISOS, JSON.stringify(data.avisos));
  if (data.entregas) localStorage.setItem(STORAGE_ENTREGAS, JSON.stringify(data.entregas));
  if (data.historial) localStorage.setItem(STORAGE_HISTORIAL, JSON.stringify(data.historial));
}

async function syncFromDatabase(force = false) {
  if (syncPromise && !force) return syncPromise;
  syncPromise = apiRequest('bootstrap', {}, 'GET')
    .then((data) => {
      guardarCacheLocal(data);
      return data;
    })
    .catch((error) => {
      console.warn('No se pudo sincronizar con MySQL:', error.message);
      return null;
    })
    .finally(() => {
      syncPromise = null;
    });
  return syncPromise;
}

function getVideos() {
  return JSON.parse(localStorage.getItem(STORAGE_VIDEOS) || '[]');
}

function setVideos(lista) {
  localStorage.setItem(STORAGE_VIDEOS, JSON.stringify(lista.slice(0, 200)));
}

function getMaterialesAula() {
  return JSON.parse(localStorage.getItem(STORAGE_MATERIALES) || '[]');
}

function setMaterialesAula(lista) {
  localStorage.setItem(STORAGE_MATERIALES, JSON.stringify(lista.slice(0, 200)));
}

function getAvisos() {
  return JSON.parse(localStorage.getItem(STORAGE_AVISOS) || '[]');
}

function setAvisos(lista) {
  localStorage.setItem(STORAGE_AVISOS, JSON.stringify(lista.slice(0, 200)));
}

function getEntregas() {
  return JSON.parse(localStorage.getItem(STORAGE_ENTREGAS) || '[]');
}

function setEntregas(lista) {
  localStorage.setItem(STORAGE_ENTREGAS, JSON.stringify(lista.slice(0, 300)));
}

function getHistorial() {
  return JSON.parse(localStorage.getItem(STORAGE_HISTORIAL) || '[]');
}

function getCompetenciasMap() {
  return JSON.parse(localStorage.getItem(STORAGE_COMPETENCIAS) || '{}');
}

function setCompetenciasMap(data) {
  localStorage.setItem(STORAGE_COMPETENCIAS, JSON.stringify(data));
}

function getEvaluacionesMap() {
  return JSON.parse(localStorage.getItem(STORAGE_EVALUACIONES) || '{}');
}

function setEvaluacionesMap(data) {
  localStorage.setItem(STORAGE_EVALUACIONES, JSON.stringify(data));
}

function limpiarEdicionVideo() {
  if (formVideo) formVideo.dataset.editingId = '';
  if (btnGuardarVideo) btnGuardarVideo.textContent = 'Agregar recomendacion';
  btnCancelarVideo?.classList.add('oculto');
}

function limpiarEdicionMaterial() {
  if (formMaterialAula) formMaterialAula.dataset.editingId = '';
  if (btnGuardarMaterial) btnGuardarMaterial.textContent = 'Publicar material';
  btnCancelarMaterial?.classList.add('oculto');
}

function editarVideo(video) {
  if (!formVideo) return;
  document.getElementById('temaVideo').value = video.tema || 'matematica';
  document.getElementById('tituloVideo').value = video.titulo || '';
  document.getElementById('urlVideo').value = video.url || '';
  formVideo.dataset.editingId = String(video.id || '');
  if (btnGuardarVideo) btnGuardarVideo.textContent = 'Actualizar video';
  btnCancelarVideo?.classList.remove('oculto');
  if (videoMsg) {
    videoMsg.textContent = 'Editando video recomendado.';
    videoMsg.style.color = '#3dd6c4';
  }
  formVideo.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function eliminarVideo(video) {
  if (!video?.id || !confirm(`Eliminar el video "${video.titulo || 'Recurso'}"?`)) return;
  try {
    await apiRequest('delete_video', { id: video.id });
    setVideos(getVideos().filter((item) => item.id !== video.id));
    await syncFromDatabase(true);
  } catch (error) {
    if (videoMsg) {
      videoMsg.textContent = error.message;
      videoMsg.style.color = '#f7c948';
    }
    return;
  }
  if (videoMsg) {
    videoMsg.textContent = 'Video eliminado.';
    videoMsg.style.color = '#3dd6c4';
  }
  renderVideos();
}

function editarMaterial(material) {
  if (!formMaterialAula) return;
  document.getElementById('tipoMaterial').value = material.tipo || 'material';
  document.getElementById('gradoMaterial').value = material.grado || 'todos';
  document.getElementById('tituloMaterial').value = material.titulo || '';
  document.getElementById('detalleMaterial').value = material.detalle || '';
  document.getElementById('urlMaterial').value = material.url || '';
  document.getElementById('preguntasMaterial').value = (material.preguntas || []).join('\n');
  formMaterialAula.dataset.editingId = String(material.id || '');
  if (btnGuardarMaterial) btnGuardarMaterial.textContent = 'Actualizar material';
  btnCancelarMaterial?.classList.remove('oculto');
  if (materialMsg) {
    materialMsg.textContent = 'Editando material publicado.';
    materialMsg.style.color = '#3dd6c4';
  }
  formMaterialAula.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function eliminarMaterial(material) {
  if (!material?.id || !confirm(`Eliminar "${material.titulo || 'Material'}"?`)) return;
  try {
    await apiRequest('delete_material', { id: material.id });
    setMaterialesAula(getMaterialesAula().filter((item) => item.id !== material.id));
    await syncFromDatabase(true);
  } catch (error) {
    if (materialMsg) {
      materialMsg.textContent = error.message;
      materialMsg.style.color = '#f7c948';
    }
    return;
  }
  if (materialMsg) {
    materialMsg.textContent = 'Material eliminado.';
    materialMsg.style.color = '#3dd6c4';
  }
  renderMaterialesAula();
}

function visibleParaUsuario(item, usuario) {
  if (!usuario) return false;
  if (item.grado === 'todos') return true;
  return aulaCoincide(usuario, item.grado, item.seccion || usuario.seccion);
}

function renderAvisos() {
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  const avisos = getAvisos().slice().sort((a, b) => b.ts - a.ts);
  const visibles = user?.rol === 'docente' ? avisos : avisos.filter((aviso) => visibleParaUsuario(aviso, user));

  if (listaAvisosEstudiante) {
    listaAvisosEstudiante.innerHTML = '';
    if (!user || user.rol !== 'estudiante') {
      listaAvisosEstudiante.innerHTML = '<div class="competencia-vacio">Inicia sesion como estudiante para ver avisos.</div>';
    } else if (!visibles.length) {
      listaAvisosEstudiante.innerHTML = '<div class="competencia-vacio">No hay avisos para tu aula.</div>';
    } else {
      visibles.forEach((aviso) => listaAvisosEstudiante.appendChild(crearAvisoCard(aviso, false)));
    }
  }

  if (listaAvisosDocente) {
    listaAvisosDocente.innerHTML = '';
    const propios = avisos.filter((aviso) => aviso.autor === user?.nombre || user?.rol === 'docente');
    if (!propios.length) {
      listaAvisosDocente.innerHTML = '<div class="competencia-vacio">Aun no publicas avisos.</div>';
    } else {
      propios.forEach((aviso) => listaAvisosDocente.appendChild(crearAvisoCard(aviso, true)));
    }
  }
}

function crearAvisoCard(aviso, editable = false) {
  const card = document.createElement('article');
  card.className = 'lectura';

  const tag = document.createElement('div');
  tag.className = 'tag';
  tag.textContent = aviso.grado === 'todos' ? 'Todos' : `${aviso.grado} grado ${aviso.seccion || ''}`.trim();

  const titulo = document.createElement('strong');
  titulo.textContent = aviso.titulo || 'Aviso';

  const mensaje = document.createElement('p');
  mensaje.textContent = aviso.mensaje || '';

  const meta = document.createElement('span');
  meta.className = 'mini';
  meta.textContent = `${aviso.autor || 'Docente'} · ${new Date(aviso.ts).toLocaleString()}`;

  card.append(tag, titulo, mensaje, meta);

  if (editable && aviso.id) {
    const acciones = document.createElement('div');
    acciones.className = 'recurso-acciones';
    const eliminar = document.createElement('button');
    eliminar.type = 'button';
    eliminar.className = 'boton-sec';
    eliminar.textContent = 'Eliminar';
    eliminar.addEventListener('click', () => eliminarAviso(aviso));
    acciones.appendChild(eliminar);
    card.appendChild(acciones);
  }

  return card;
}

async function eliminarAviso(aviso) {
  if (!aviso?.id || !confirm(`Eliminar el aviso "${aviso.titulo || 'Aviso'}"?`)) return;
  try {
    await apiRequest('delete_aviso', { id: aviso.id });
    setAvisos(getAvisos().filter((item) => item.id !== aviso.id));
    await syncFromDatabase(true);
  } catch (error) {
    if (avisoMsg) {
      avisoMsg.textContent = error.message;
      avisoMsg.style.color = '#f7c948';
    }
    return;
  }
  renderAvisos();
}

function renderEntregas() {
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  const entregas = getEntregas().slice().sort((a, b) => b.ts - a.ts);

  if (listaEntregasEstudiante) {
    listaEntregasEstudiante.innerHTML = '';
    const mias = entregas.filter((entrega) => entrega.alumno_id === user?.id);
    if (!user || user.rol !== 'estudiante') {
      listaEntregasEstudiante.innerHTML = '<div class="competencia-vacio">Inicia sesion como estudiante para revisar tus entregas.</div>';
    } else if (!mias.length) {
      listaEntregasEstudiante.innerHTML = '<div class="competencia-vacio">Aun no has enviado tareas.</div>';
    } else {
      mias.forEach((entrega) => listaEntregasEstudiante.appendChild(crearEntregaCard(entrega, false)));
    }
  }

  if (listaEntregasDocente) {
    listaEntregasDocente.innerHTML = '';
    const aula = entregas.filter((entrega) => entrega.grado === 'todos' || aulaCoincide(user, entrega.grado, entrega.seccion || user?.seccion));
    if (!aula.length) {
      listaEntregasDocente.innerHTML = '<div class="competencia-vacio">Aun no hay entregas de estudiantes.</div>';
    } else {
      aula.forEach((entrega) => listaEntregasDocente.appendChild(crearEntregaCard(entrega, true)));
    }
  }
}

function crearEntregaCard(entrega, docente = false) {
  const card = document.createElement('article');
  card.className = 'lectura';
  const estado = entrega.estado === 'revisada' ? `Revisada${entrega.nota !== null ? ` · Nota ${entrega.nota}/20` : ''}` : 'Enviada';
  card.innerHTML = `
    <div class="tag">${estado}</div>
    <strong>${entrega.material_titulo || 'Tarea'}</strong>
    <p>${entrega.respuesta || ''}</p>
    ${entrega.enlace ? `<a class="boton boton-sec" href="${entrega.enlace}" target="_blank" rel="noopener">Ver enlace</a>` : ''}
    <span class="mini">${entrega.alumno || 'Alumno'} · ${new Date(entrega.ts).toLocaleString()}</span>
    ${entrega.comentario ? `<p class="mini">Comentario: ${entrega.comentario}</p>` : ''}
  `;
  if (docente && entrega.id) {
    const form = document.createElement('form');
    form.className = 'docente-form-grid';
    form.innerHTML = `
      <div class="fila">
        <div>
          <label>Nota</label>
          <input type="number" min="0" max="20" value="${entrega.nota ?? ''}" placeholder="0-20" />
        </div>
        <div>
          <label>Retroalimentacion</label>
          <input type="text" value="${entrega.comentario || ''}" placeholder="Comentario para el estudiante" />
        </div>
      </div>
      <button type="submit">Guardar revision</button>
    `;
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const [notaInput, comentarioInput] = form.querySelectorAll('input');
      await revisarEntrega(entrega, notaInput.value, comentarioInput.value);
    });
    card.appendChild(form);
  }
  return card;
}

async function revisarEntrega(entrega, nota, comentario) {
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  try {
    await apiRequest('review_entrega', {
      id: entrega.id,
      nota,
      comentario,
      docente_id: user?.id || null,
      docente: user?.nombre || 'Docente'
    });
    await syncFromDatabase(true);
  } catch (error) {
    alert(error.message);
    return;
  }
  renderEntregas();
}

async function enviarEntrega(material, respuesta, enlace, msgEl) {
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (!user || user.rol !== 'estudiante') {
    msgEl.textContent = 'Solo estudiantes pueden enviar tareas.';
    msgEl.style.color = '#f7c948';
    return;
  }
  try {
    await apiRequest('save_entrega', {
      material_id: material.id,
      alumno_id: user.id,
      alumno: user.nombre,
      respuesta,
      enlace
    });
    await syncFromDatabase(true);
  } catch (error) {
    msgEl.textContent = error.message;
    msgEl.style.color = '#f7c948';
    return;
  }
  msgEl.textContent = 'Entrega enviada.';
  msgEl.style.color = '#3dd6c4';
  renderEntregas();
}

function renderHistorial() {
  if (!listaHistorialDocente) return;
  const historial = getHistorial().slice(0, 20);
  listaHistorialDocente.innerHTML = historial.length ? '' : '<div class="competencia-vacio">Aun no hay actividad registrada.</div>';
  historial.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'lectura';
    card.innerHTML = `
      <div class="tag">${item.accion || 'Actividad'}</div>
      <strong>${item.actor || 'Sistema'}</strong>
      <p>${item.detalle || ''}</p>
      <span class="mini">${new Date(item.ts).toLocaleString()}</span>
    `;
    listaHistorialDocente.appendChild(card);
  });
}

function descargarReporteAula() {
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (!user || user.rol !== 'docente') return;
  const alumnos = getUsuarios().filter((u) => u.rol === 'estudiante' && aulaCoincide(u, user.grado, user.seccion));
  const logs = JSON.parse(localStorage.getItem(STORAGE_LOGS) || '[]');
  const competencias = getCompetenciasAula(user);
  const evaluaciones = getEvaluacionesAula(user);
  const entregas = getEntregas();

  const escapeHtml = (valor) => String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
  const promedio = (valores) => {
    const numeros = valores.filter((valor) => Number.isFinite(valor));
    if (!numeros.length) return '';
    return Math.round(numeros.reduce((total, valor) => total + valor, 0) / numeros.length);
  };
  const fechaTexto = (ts) => ts ? new Date(ts).toLocaleString() : 'Sin actividad';
  const aula = `${user.grado || ''} grado ${normalizarSeccion(user.seccion) || ''}`.trim();
  const fechaReporte = new Date().toLocaleString();

  const filas = alumnos.map((alumno) => {
    const logsAlumno = logs.filter((log) => log.dni === alumno.dni || log.alumno === alumno.nombre);
    const entregasAlumno = entregas.filter((entrega) => entrega.alumno_id === alumno.id);
    const aciertos = logsAlumno.filter((log) => log.correcta).length;
    const intentos = logsAlumno.length;
    const errores = Math.max(intentos - aciertos, 0);
    const efectividad = intentos ? Math.round((aciertos / intentos) * 100) : 0;
    const progreso = evaluaciones[alumno.dni]?.progreso || {};
    const competenciasEvaluadas = Object.keys(progreso).length;
    const notas = entregasAlumno
      .map((entrega) => entrega.nota)
      .filter((nota) => Number.isFinite(Number(nota)))
      .map(Number);
    const ultimaActividad = Math.max(
      0,
      ...logsAlumno.map((log) => Number(log.ts) || 0),
      ...entregasAlumno.map((entrega) => Number(entrega.revisadoTs || entrega.ts) || 0),
      Number(evaluaciones[alumno.dni]?.updatedAt) || 0
    );

    return [
      alumno.nombre,
      alumno.dni,
      alumno.grado ? `${alumno.grado} grado` : '',
      normalizarSeccion(alumno.seccion),
      intentos,
      aciertos,
      errores,
      `${efectividad}%`,
      `${calcularPromedioCompetencias(competencias, progreso)}%`,
      competenciasEvaluadas,
      entregasAlumno.length,
      entregasAlumno.filter((entrega) => entrega.estado === 'revisada').length,
      promedio(notas),
      fechaTexto(ultimaActividad)
    ];
  });

  const encabezados = [
    'Alumno', 'DNI', 'Grado', 'Seccion', 'Intentos', 'Aciertos', 'Errores',
    'Efectividad', 'Promedio competencias', 'Competencias evaluadas',
    'Entregas', 'Entregas revisadas', 'Nota promedio', 'Ultima actividad'
  ];
  const filasHtml = filas.length
    ? filas.map((fila) => `<tr>${fila.map((valor) => `<td>${escapeHtml(valor)}</td>`).join('')}</tr>`).join('')
    : `<tr><td colspan="${encabezados.length}">No hay alumnos registrados en esta aula.</td></tr>`;
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; color: #1f2937; }
    h1 { font-size: 20px; margin: 0 0 6px; }
    p { margin: 0 0 14px; }
    table { border-collapse: collapse; width: 100%; }
    th { background: #1f6feb; color: #ffffff; font-weight: 700; }
    th, td { border: 1px solid #b6c2d9; padding: 8px; vertical-align: middle; }
    td { mso-number-format: "\\@"; }
    tr:nth-child(even) td { background: #eef6ff; }
    .meta { color: #475569; font-size: 12px; }
  </style>
</head>
<body>
  <h1>Reporte de avance del aula</h1>
  <p class="meta">Aula: ${escapeHtml(aula || 'Sin aula')} | Docente: ${escapeHtml(user.nombre || '')} | Generado: ${escapeHtml(fechaReporte)}</p>
  <table>
    <thead><tr>${encabezados.map((titulo) => `<th>${escapeHtml(titulo)}</th>`).join('')}</tr></thead>
    <tbody>${filasHtml}</tbody>
  </table>
</body>
</html>`;
  const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `reporte-aula-${user.grado}-${normalizarSeccion(user.seccion)}.xls`;
  link.click();
  URL.revokeObjectURL(url);
}

function crearTarjetaMaterial(material, modo = 'aula') {
  const bloque = document.createElement(modo === 'docente' ? 'li' : 'article');
  bloque.className = modo === 'docente' ? 'lectura' : 'tarjeta';

  const tag = document.createElement('div');
  tag.className = 'tag';
  const destino = material.grado === 'todos' ? 'Todos los grados' : `${material.grado}° grado`;
  tag.textContent = `${capitalizar(material.tipo)} · ${destino}`;
  bloque.appendChild(tag);

  const titulo = document.createElement('h3');
  titulo.textContent = material.titulo || 'Material de clase';
  bloque.appendChild(titulo);

  const detalle = document.createElement('p');
  detalle.textContent = material.detalle || '';
  bloque.appendChild(detalle);

  if (material.preguntas && material.preguntas.length) {
    const subtitulo = document.createElement('strong');
    subtitulo.textContent = 'Preguntas sobre la clase';
    bloque.appendChild(subtitulo);

    const lista = document.createElement('ul');
    lista.className = 'lista-proyecto';
    material.preguntas.forEach((pregunta) => {
      const item = document.createElement('li');
      item.textContent = pregunta;
      lista.appendChild(item);
    });
    bloque.appendChild(lista);
  }

  if (material.url) {
    const enlace = document.createElement('a');
    enlace.className = 'boton boton-sec';
    enlace.style.display = 'inline-block';
    enlace.style.marginTop = '6px';
    enlace.href = material.url;
    enlace.target = '_blank';
    enlace.rel = 'noopener';
    enlace.textContent = material.tipo === 'documento' ? 'Ver documento' : 'Ver recurso';
    bloque.appendChild(enlace);
  }

  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (modo === 'aula' && user?.rol === 'estudiante' && material.tipo === 'tarea' && material.id) {
    const entrega = getEntregas().find((item) => item.material_id === material.id && item.alumno_id === user.id);
    const form = document.createElement('form');
    form.className = 'docente-form-grid';
    form.innerHTML = `
      <div>
        <label>Tu respuesta</label>
        <textarea required placeholder="Escribe tu respuesta o resumen de la tarea.">${entrega?.respuesta || ''}</textarea>
      </div>
      <div>
        <label>Enlace opcional</label>
        <input type="url" placeholder="https://..." value="${entrega?.enlace || ''}" />
      </div>
      <div class="mensaje">${entrega ? (entrega.estado === 'revisada' ? `Revisada: ${entrega.nota ?? 'sin nota'} / 20` : 'Entrega enviada. Puedes actualizarla.') : ''}</div>
      <button type="submit">${entrega ? 'Actualizar entrega' : 'Enviar tarea'}</button>
    `;
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const textarea = form.querySelector('textarea');
      const input = form.querySelector('input');
      const msg = form.querySelector('.mensaje');
      await enviarEntrega(material, textarea.value.trim(), input.value.trim(), msg);
    });
    bloque.appendChild(form);
  }

  const meta = document.createElement('div');
  meta.className = 'mini';
  meta.textContent = `Publicado por ${material.autor || 'Docente'} · ${new Date(material.ts).toLocaleString()}`;
  bloque.appendChild(meta);

  if (modo === 'docente' && material.id) {
    const acciones = document.createElement('div');
    acciones.className = 'recurso-acciones';

    const editar = document.createElement('button');
    editar.type = 'button';
    editar.className = 'boton-sec';
    editar.textContent = 'Editar';
    editar.addEventListener('click', () => editarMaterial(material));

    const eliminar = document.createElement('button');
    eliminar.type = 'button';
    eliminar.className = 'boton-sec';
    eliminar.textContent = 'Eliminar';
    eliminar.addEventListener('click', () => eliminarMaterial(material));

    acciones.append(editar, eliminar);
    bloque.appendChild(acciones);
  }

  return bloque;
}

function renderMaterialesAula() {
  const materiales = getMaterialesAula().slice().sort((a, b) => b.ts - a.ts);
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  const esDocente = user && user.rol === 'docente';
  const grado = String(gradoActual());
  const visibles = esDocente ? materiales : materiales.filter((material) => visibleParaUsuario(material, user) || material.grado === 'todos' || String(material.grado) === grado);

  if (listaMaterialesAula) {
    listaMaterialesAula.innerHTML = '';
    if (materialesInfo) {
      materialesInfo.textContent = esDocente
        ? 'Aqui se muestra el material publicado para que revises como lo vera el estudiante.'
        : 'Aqui veras tareas, materiales, documentos y preguntas dejadas por tu docente.';
    }
    if (!visibles.length) {
      const vacio = document.createElement('div');
      vacio.className = 'lectura';
      vacio.textContent = esDocente
        ? 'Aun no has publicado tareas o materiales.'
        : 'Tu docente aun no ha dejado tareas o materiales para este grado.';
      listaMaterialesAula.appendChild(vacio);
    } else {
      visibles.forEach((material) => {
        listaMaterialesAula.appendChild(crearTarjetaMaterial(material));
      });
    }
  }

  if (listaMaterialDocente) {
    listaMaterialDocente.innerHTML = '';
    if (!materiales.length) {
      const item = document.createElement('li');
      item.textContent = 'Sin publicaciones por ahora.';
      listaMaterialDocente.appendChild(item);
    } else {
      materiales.forEach((material) => {
        listaMaterialDocente.appendChild(crearTarjetaMaterial(material, 'docente'));
      });
    }
  }

  renderDocenteDashboard();
}

function renderVideos() {
  if (!listaVideos) return;
  const vids = getVideos();
  const filtro = (filtroTema?.value || 'todos');
  const filtrados = vids.filter(v => filtro === 'todos' || v.tema === filtro);
  listaVideos.innerHTML = filtrados.length ? '' : '<li>Sin videos agregados aun.</li>';
  filtrados.forEach(v => {
    const li = document.createElement('li');
    li.className = 'lectura';
    const tema = v.tema ? capitalizar(v.tema) : 'General';
    const autor = v.autor || 'Docente';
    li.innerHTML = `
      <div class="tag">${tema}</div>
      <strong>${v.titulo || 'Recurso'}</strong>
      <span class="mini">Por ${autor}</span>
      <a class="boton boton-sec" style="display:inline-block; margin-top:6px;" href="${v.url}" target="_blank" rel="noopener">Ver video</a>
    `;
    if (v.id) {
      const acciones = document.createElement('div');
      acciones.className = 'recurso-acciones';

      const editar = document.createElement('button');
      editar.type = 'button';
      editar.className = 'boton-sec';
      editar.textContent = 'Editar';
      editar.addEventListener('click', () => editarVideo(v));

      const eliminar = document.createElement('button');
      eliminar.type = 'button';
      eliminar.className = 'boton-sec';
      eliminar.textContent = 'Eliminar';
      eliminar.addEventListener('click', () => eliminarVideo(v));

      acciones.append(editar, eliminar);
      li.appendChild(acciones);
    }
    listaVideos.appendChild(li);
  });

  renderDocenteDashboard();
}

function scrollToReto(id) {
  const objetivo = document.getElementById(id);
  objetivo?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const lecciones = {
  1: { tema: 'Sumas y restas hasta 20', texto: 'Mira el video y luego resuelve el cuestionario basado en él.', actividad: 'Usa 15 fichas: forma parejas que sumen 10 y resta 4.', video: 'https://www.youtube.com/results?search_query=sumas+y+restas+para+ni%C3%B1os+primaria' },
  2: { tema: 'Resta con llevadas y decenas', texto: 'Mira el video y responde el cuestionario sobre restas con intercambio.', actividad: 'Representa 42 con palitos y quita 17.', video: 'https://www.youtube.com/results?search_query=resta+con+llevadas+primaria' },
  3: { tema: 'Multiplicación como suma repetida', texto: 'Observa cómo los arreglos se relacionan con la multiplicación; el quiz se basa en el video.', actividad: 'Dibuja 4 filas de 6 puntos y expresa la operación.', video: 'https://www.youtube.com/results?search_query=multiplicaci%C3%B3n+para+ni%C3%B1os' },
  4: { tema: 'Área de rectángulos', texto: 'Aprende área = base × altura en el video y luego responde el cuestionario.', actividad: 'Mide la tapa de tu cuaderno y calcula su área.', video: 'https://www.youtube.com/results?search_query=%C3%A1rea+de+rect%C3%A1ngulos+primaria' },
  5: { tema: 'Fracciones y porcentajes', texto: 'El video conecta fracciones con porcentajes; las preguntas provienen de él.', actividad: 'Colorea 3/4 de un rectángulo y escribe el porcentaje.', video: 'https://www.youtube.com/results?search_query=fracciones+y+porcentajes+primaria' },
  6: { tema: 'Cálculo de promedio y datos', texto: 'Mira el video sobre promedios y responde el cuestionario derivado.', actividad: 'Anota 5 temperaturas diarias y calcula el promedio.', video: 'https://www.youtube.com/results?search_query=promedio+de+datos+primaria' },
};

function renderPuntaje() {
  puntajeSpan.textContent = puntaje;
  const progreso = Math.min(puntaje * 10, 100);
  barra.style.width = `${progreso}%`;
  progLabel.textContent = `(${progreso}% logrado)`;
}

function setBancoPorGrado(grado) {
  bancoActual = preguntasPorGrado[grado] || preguntasPorGrado.general;
  preguntasUsadas = [];
}

function normalizarTextoPregunta(texto = '') {
  return String(texto || '').trim().replace(/\s+/g, ' ').replace(/[“”]/g, '"');
}

function buscarPreguntaPorTexto(texto) {
  const buscado = normalizarTextoPregunta(texto);
  for (const lista of Object.values(preguntasPorGrado)) {
    const encontrada = lista.find((item) => normalizarTextoPregunta(item.q) === buscado);
    if (encontrada) return { ...encontrada };
  }
  return null;
}

function renderOpcionesPregunta(contenedor, pregunta, alSeleccionar) {
  if (!contenedor || !pregunta?.opciones?.length) return false;
  contenedor.innerHTML = '';
  pregunta.opciones.forEach((opcion, indice) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'boton-sec opcion-correccion-btn';
    btn.textContent = opcion;
    btn.addEventListener('click', () => alSeleccionar(indice, opcion, btn));
    contenedor.appendChild(btn);
  });
  return true;
}

function registrarLogIntento(pregunta, correcta, indiceRespuesta = null) {
  const usuario = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null') || { nombre: 'Invitado', rol: 'estudiante', dni: 'INVITADO' };
  const nuevoLog = {
    alumno: usuario.nombre,
    dni: usuario.dni || 'INVITADO',
    pregunta: pregunta.q,
    correcta: Boolean(correcta),
    opciones: [...(pregunta.opciones || [])],
    indiceCorrecto: pregunta.correcta,
    indiceRespuesta,
    ts: Date.now()
  };
  const logs = JSON.parse(localStorage.getItem(STORAGE_LOGS) || '[]');
  logs.push(nuevoLog);
  localStorage.setItem(STORAGE_LOGS, JSON.stringify(logs));
  apiRequest('save_log', nuevoLog)
    .then((data) => {
      if (data?.id) {
        nuevoLog.id = data.id;
        const actualizados = JSON.parse(localStorage.getItem(STORAGE_LOGS) || '[]');
        const idx = actualizados.findIndex((item) => mismoLog(item, nuevoLog));
        if (idx >= 0) {
          actualizados[idx].id = data.id;
          localStorage.setItem(STORAGE_LOGS, JSON.stringify(actualizados));
        }
      }
    })
    .catch((error) => console.warn('No se pudo guardar el log:', error.message));
  renderLogs();
  return nuevoLog;
}

async function actualizarLogIntento(logRef, cambios) {
  actualizarLogEnCache(logRef, cambios);
  try {
    await apiRequest('update_log', {
      id: logRef.id || null,
      pregunta: cambios.pregunta ?? logRef.pregunta,
      correcta: Boolean(cambios.correcta),
      pregunta_anterior: logRef.pregunta || '',
      dni: logRef.dni || 'INVITADO',
      alumno: logRef.alumno || 'Invitado',
      ts: logRef.ts || 0
    });
    const actualizados = JSON.parse(localStorage.getItem(STORAGE_LOGS) || '[]');
    const idx = actualizados.findIndex((item) => mismoLog(item, logRef));
    if (idx >= 0) Object.assign(logRef, actualizados[idx]);
  } catch (error) {
    console.warn('No se pudo actualizar el log:', error.message);
  }
}

function bloquearOpcionesQuiz(pregunta, indiceElegido) {
  opcionesEl.querySelectorAll('button').forEach((btn, i) => {
    btn.disabled = true;
    btn.classList.remove('opcion-correcta', 'opcion-incorrecta');
    if (i === pregunta.correcta) btn.classList.add('opcion-correcta');
    if (i === indiceElegido && i !== pregunta.correcta) btn.classList.add('opcion-incorrecta');
  });
}

function mostrarFalloConRespuestaCorrecta(pregunta, indiceElegido) {
  const respuestaCorrecta = pregunta.opciones[pregunta.correcta] ?? '';
  const respuestaElegida = pregunta.opciones[indiceElegido] ?? '';
  bloquearOpcionesQuiz(pregunta, indiceElegido);
  tarjetaQuiz?.classList.add('quiz-respuesta-revelada');
  resultadoEl.innerHTML = `Incorrecto. Elegiste <strong>${respuestaElegida}</strong>. La respuesta correcta es <strong>${respuestaCorrecta}</strong>.`;
  resultadoEl.style.color = '#f7c948';
}

function nuevaPregunta() {
  intentoPreguntaConsumido = false;
  tarjetaQuiz?.classList.remove('quiz-respuesta-revelada');
  const fuente = Array.isArray(bancoActual) && bancoActual.length ? bancoActual : preguntasPorGrado.general;

  if (preguntasUsadas.length >= fuente.length) {
    preguntasUsadas = [];
  }

  let indice;
  do {
    indice = Math.floor(Math.random() * fuente.length);
  } while (preguntasUsadas.includes(indice));

  preguntasUsadas.push(indice);
  const aleatoria = fuente[indice];
  preguntaQuizActual = aleatoria;

  preguntaEl.textContent = aleatoria.q;
  opcionesEl.innerHTML = '';
  resultadoEl.textContent = '';
  renderOpcionesPregunta(opcionesEl, aleatoria, (i, _opcion, btn) => evaluar(aleatoria, i, btn));
}

function evaluar(pregunta, indice, boton) {
  if (intentoPreguntaConsumido) return;
  intentoPreguntaConsumido = true;

  const esCorrecta = indice === pregunta.correcta;
  bloquearOpcionesQuiz(pregunta, indice);

  if (esCorrecta) {
    boton.classList.add('opcion-correcta');
    resultadoEl.textContent = '¡Bien! Suma un punto.';
    resultadoEl.style.color = '#3dd6c4';
    registrarLogIntento(pregunta, true, indice);
    puntaje += 1;
    localStorage.setItem('puntajeVC', puntaje);
    renderPuntaje();
    setTimeout(nuevaPregunta, 900);
    return;
  }

  registrarLogIntento(pregunta, false, indice);
  mostrarFalloConRespuestaCorrecta(pregunta, indice);
  setTimeout(nuevaPregunta, 3200);
}

function capitalizar(texto = '') {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function normalizarSeccion(valor = '') {
  return String(valor || '').trim().toUpperCase();
}

function aulaCoincide(usuario, grado, seccion) {
  return String(usuario?.grado || '') === String(grado || '') && normalizarSeccion(usuario?.seccion) === normalizarSeccion(seccion);
}

function aulaClave(grado, seccion) {
  return `${grado}-${normalizarSeccion(seccion)}`;
}

function getCompetenciasAula(usuario) {
  if (!usuario?.grado || !usuario?.seccion) return [];
  const data = getCompetenciasMap();
  return Array.isArray(data[aulaClave(usuario.grado, usuario.seccion)]) ? data[aulaClave(usuario.grado, usuario.seccion)] : [];
}

function setCompetenciasAula(usuario, competencias) {
  if (!usuario?.grado || !usuario?.seccion) return;
  const data = getCompetenciasMap();
  data[aulaClave(usuario.grado, usuario.seccion)] = competencias;
  setCompetenciasMap(data);
}

function leerCompetenciasDesdeTexto(texto = '') {
  return String(texto || '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)
    .filter((item, index, lista) => lista.indexOf(item) === index)
    .slice(0, 20);
}

function moverEvaluacionesCompetencia(evaluaciones, renames = {}, eliminadas = []) {
  Object.values(evaluaciones || {}).forEach((evaluacion) => {
    const progreso = evaluacion.progreso || {};
    Object.entries(renames).forEach(([anterior, nuevo]) => {
      if (Object.prototype.hasOwnProperty.call(progreso, anterior)) {
        if (!Object.prototype.hasOwnProperty.call(progreso, nuevo)) {
          progreso[nuevo] = progreso[anterior];
        }
        delete progreso[anterior];
      }
    });
    eliminadas.forEach((competencia) => {
      delete progreso[competencia];
    });
    evaluacion.progreso = progreso;
    evaluacion.updatedAt = Date.now();
  });
  return evaluaciones;
}

async function guardarCompetenciasDocente(user, competencias, opciones = {}) {
  const renames = opciones.renames || {};
  const eliminadas = opciones.eliminadas || [];
  const evaluaciones = getEvaluacionesAula(user);

  setCompetenciasAula(user, competencias);
  if (Object.keys(renames).length || eliminadas.length) {
    setEvaluacionesAula(user, moverEvaluacionesCompetencia(evaluaciones, renames, eliminadas));
  }

  await apiRequest('save_competencias', {
    docente_dni: user.dni,
    grado: user.grado,
    seccion: user.seccion,
    competencias,
    renames
  });
  await syncFromDatabase(true);
}

function getEvaluacionesAula(usuario) {
  if (!usuario?.grado || !usuario?.seccion) return {};
  const data = getEvaluacionesMap();
  return data[aulaClave(usuario.grado, usuario.seccion)] || {};
}

function setEvaluacionesAula(usuario, evaluaciones) {
  if (!usuario?.grado || !usuario?.seccion) return;
  const data = getEvaluacionesMap();
  data[aulaClave(usuario.grado, usuario.seccion)] = evaluaciones;
  setEvaluacionesMap(data);
}

function calcularPromedioCompetencias(competencias, progreso = {}) {
  const valores = competencias.map((competencia) => Number(progreso[competencia] || 0)).filter((valor) => valor > 0);
  if (!valores.length) return 0;
  const suma = valores.reduce((total, valor) => total + valor, 0);
  return Math.round((suma / (valores.length * 4)) * 100);
}

function renderCamposCompetenciasAlumno() {
  if (!competenciasAlumnoCampos) return;
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  const competencias = getCompetenciasAula(user);
  const evaluaciones = getEvaluacionesAula(user);
  const dni = alumnoCompetencia?.value;

  competenciasAlumnoCampos.innerHTML = '';

  if (!competencias.length) {
    competenciasAlumnoCampos.innerHTML = '<div class="competencia-vacio">Primero guarda las competencias del aula.</div>';
    return;
  }

  if (!dni) {
    competenciasAlumnoCampos.innerHTML = '<div class="competencia-vacio">Selecciona un alumno para evaluarlo.</div>';
    return;
  }

  const progreso = evaluaciones[dni]?.progreso || {};

  competencias.forEach((competencia, index) => {
    const fila = document.createElement('div');
    fila.className = 'competencia-fila';

    const label = document.createElement('label');
    label.textContent = `${index + 1}. ${competencia}`;

    const select = document.createElement('select');
    select.dataset.competencia = competencia;
    select.innerHTML = `
      <option value="0">Sin evaluar</option>
      <option value="1">Inicio</option>
      <option value="2">En proceso</option>
      <option value="3">Logrado</option>
      <option value="4">Destacado</option>
    `;
    select.value = String(progreso[competencia] || 0);

    fila.append(label, select);
    competenciasAlumnoCampos.appendChild(fila);
  });
}

function mostrarEdicionCompetencia(item, competencia, index) {
  item.innerHTML = '';
  const form = document.createElement('div');
  form.className = 'competencia-edicion';

  const input = document.createElement('input');
  input.type = 'text';
  input.value = competencia;
  input.maxLength = 190;

  const guardar = document.createElement('button');
  guardar.type = 'button';
  guardar.textContent = 'Guardar';
  guardar.addEventListener('click', () => editarCompetenciaDocente(competencia, input.value, index));

  const cancelar = document.createElement('button');
  cancelar.type = 'button';
  cancelar.className = 'boton-sec';
  cancelar.textContent = 'Cancelar';
  cancelar.addEventListener('click', renderCompetenciasDocente);

  form.append(input, guardar, cancelar);
  item.appendChild(form);
  input.focus();
  input.select();
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') editarCompetenciaDocente(competencia, input.value, index);
    if (event.key === 'Escape') renderCompetenciasDocente();
  });
}

async function editarCompetenciaDocente(anterior, nuevoValor, index) {
  if (!competenciasDocenteMsg) return;
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  const nuevo = String(nuevoValor || '').trim();
  const competencias = getCompetenciasAula(user);

  if (!user || user.rol !== 'docente') {
    competenciasDocenteMsg.textContent = 'Solo docentes pueden editar competencias.';
    competenciasDocenteMsg.style.color = '#f7c948';
    return;
  }

  if (!nuevo) {
    competenciasDocenteMsg.textContent = 'La competencia no puede quedar vacia.';
    competenciasDocenteMsg.style.color = '#f7c948';
    return;
  }

  if (competencias.some((competencia, posicion) => posicion !== index && competencia === nuevo)) {
    competenciasDocenteMsg.textContent = 'Esa competencia ya existe en el aula.';
    competenciasDocenteMsg.style.color = '#f7c948';
    return;
  }

  const actualizadas = competencias.map((competencia, posicion) => (posicion === index ? nuevo : competencia));
  try {
    await guardarCompetenciasDocente(user, actualizadas, anterior !== nuevo ? { renames: { [anterior]: nuevo } } : {});
  } catch (error) {
    competenciasDocenteMsg.textContent = error.message;
    competenciasDocenteMsg.style.color = '#f7c948';
    return;
  }

  competenciasDocenteMsg.textContent = 'Competencia actualizada.';
  competenciasDocenteMsg.style.color = '#3dd6c4';
  renderCompetenciasDocente();
}

async function eliminarCompetenciaDocente(competencia) {
  if (!competenciasDocenteMsg) return;
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (!user || user.rol !== 'docente') {
    competenciasDocenteMsg.textContent = 'Solo docentes pueden eliminar competencias.';
    competenciasDocenteMsg.style.color = '#f7c948';
    return;
  }

  if (!confirm(`Eliminar la competencia "${competencia}"? Tambien se quitara de las evaluaciones.`)) {
    return;
  }

  const competencias = getCompetenciasAula(user).filter((item) => item !== competencia);
  try {
    await guardarCompetenciasDocente(user, competencias, { eliminadas: [competencia] });
  } catch (error) {
    competenciasDocenteMsg.textContent = error.message;
    competenciasDocenteMsg.style.color = '#f7c948';
    return;
  }

  competenciasDocenteMsg.textContent = 'Competencia eliminada.';
  competenciasDocenteMsg.style.color = '#3dd6c4';
  renderCompetenciasDocente();
}

function renderCompetenciasDocente() {
  if (!listaCompetenciasDocente || !resumenCompetenciasAlumnos || !competenciasResumenInfo || !alumnoCompetencia) return;

  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (!user || user.rol !== 'docente') return;

  const alumnos = getUsuarios()
    .filter((u) => u.rol === 'estudiante' && aulaCoincide(u, user.grado, user.seccion))
    .sort((a, b) => (a.nombre || '').localeCompare(b.nombre || ''));

  const competencias = getCompetenciasAula(user);
  const evaluaciones = getEvaluacionesAula(user);

  listaCompetenciasDocente.innerHTML = '';
  if (!competencias.length) {
    listaCompetenciasDocente.innerHTML = '<div class="competencia-vacio">Todavia no hay competencias registradas para esta aula.</div>';
  } else {
    competencias.forEach((competencia, index) => {
      const item = document.createElement('div');
      item.className = 'competencia-item';

      const numero = document.createElement('strong');
      numero.textContent = String(index + 1);

      const texto = document.createElement('span');
      texto.textContent = competencia;

      const acciones = document.createElement('div');
      acciones.className = 'competencia-acciones';

      const editar = document.createElement('button');
      editar.type = 'button';
      editar.className = 'boton-sec';
      editar.textContent = 'Editar';
      editar.addEventListener('click', () => mostrarEdicionCompetencia(item, competencia, index));

      const eliminar = document.createElement('button');
      eliminar.type = 'button';
      eliminar.className = 'boton-sec';
      eliminar.textContent = 'Eliminar';
      eliminar.addEventListener('click', () => eliminarCompetenciaDocente(competencia));

      acciones.append(editar, eliminar);
      item.append(numero, texto, acciones);
      listaCompetenciasDocente.appendChild(item);
    });
  }

  const anterior = alumnoCompetencia.value;
  alumnoCompetencia.innerHTML = '';
  if (!alumnos.length) {
    alumnoCompetencia.innerHTML = '<option value="">Sin alumnos</option>';
    alumnoCompetencia.disabled = true;
  } else {
    alumnoCompetencia.disabled = false;
    alumnos.forEach((alumno) => {
      const option = document.createElement('option');
      option.value = alumno.dni;
      option.textContent = alumno.nombre;
      alumnoCompetencia.appendChild(option);
    });
    alumnoCompetencia.value = alumnos.find((alumno) => alumno.dni === anterior)?.dni || alumnos[0].dni;
  }

  const tarjetas = alumnos.map((alumno) => {
    const evaluacion = evaluaciones[alumno.dni] || {};
    const progreso = evaluacion.progreso || {};
    const promedio = calcularPromedioCompetencias(competencias, progreso);
    const evaluadas = competencias.filter((competencia) => Number(progreso[competencia] || 0) > 0).length;
    return {
      alumno,
      promedio,
      evaluadas,
      actualizada: evaluacion.updatedAt || 0
    };
  });

  const alumnosEvaluados = tarjetas.filter((tarjeta) => tarjeta.evaluadas > 0);
  const promedioAula = alumnosEvaluados.length
    ? Math.round(alumnosEvaluados.reduce((total, tarjeta) => total + tarjeta.promedio, 0) / alumnosEvaluados.length)
    : 0;

  competenciasResumenInfo.innerHTML = `
    <span class="docente-pill">${competencias.length} competencia${competencias.length === 1 ? '' : 's'}</span>
    <span class="docente-pill">${alumnosEvaluados.length}/${alumnos.length || 0} alumnos evaluados</span>
    <span class="docente-pill">Promedio del aula: ${promedioAula}%</span>
  `;

  resumenCompetenciasAlumnos.innerHTML = '';
  if (!alumnos.length) {
    resumenCompetenciasAlumnos.innerHTML = '<div class="competencia-vacio">Aun no hay alumnos inscritos en esta aula.</div>';
  } else {
    tarjetas.forEach((tarjeta) => {
      const card = document.createElement('article');
      card.className = 'competencia-card';
      card.innerHTML = `
        <div class="competencia-ring" style="--valor:${tarjeta.promedio}%">
          <span>${tarjeta.promedio}%</span>
        </div>
        <div>
          <h4>${tarjeta.alumno.nombre || 'Alumno'}</h4>
          <p>${tarjeta.evaluadas}/${competencias.length || 0} competencias evaluadas</p>
          <p>${tarjeta.actualizada ? `Actualizado: ${new Date(tarjeta.actualizada).toLocaleDateString()}` : 'Sin evaluacion registrada'}</p>
        </div>
      `;
      resumenCompetenciasAlumnos.appendChild(card);
    });
  }

  renderCamposCompetenciasAlumno();
  renderDocenteDashboard();
}

function renderDocenteDashboard() {
  const logs = JSON.parse(localStorage.getItem(STORAGE_LOGS) || '[]').slice().sort((a, b) => b.ts - a.ts);
  const materiales = getMaterialesAula().slice().sort((a, b) => b.ts - a.ts);
  const videos = getVideos().slice().sort((a, b) => b.ts - a.ts);
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');

  const intentos = logs.length;
  const aciertos = logs.filter((log) => log.correcta).length;
  const efectividad = intentos ? Math.round((aciertos / intentos) * 100) : 0;
  const alumnosActivos = new Set(logs.map((log) => log.dni || log.alumno).filter(Boolean)).size;
  const publicaciones = materiales.length + videos.length;
  const gradoVista = user && user.grado ? `${user.grado}° ${normalizarSeccion(user.seccion)}`.trim() : `${gradoActual()}°`;

  const resumen = {};
  logs.forEach((log) => {
    if (!resumen[log.alumno]) resumen[log.alumno] = { intentos: 0, aciertos: 0 };
    resumen[log.alumno].intentos += 1;
    resumen[log.alumno].aciertos += log.correcta ? 1 : 0;
  });

  const ranking = Object.entries(resumen)
    .map(([alumno, info]) => ({
      alumno,
      intentos: info.intentos,
      aciertos: info.aciertos,
      efectividad: info.intentos ? Math.round((info.aciertos / info.intentos) * 100) : 0
    }))
    .sort((a, b) => b.efectividad - a.efectividad || b.aciertos - a.aciertos || b.intentos - a.intentos);

  const mejor = ranking[0] || null;
  const competencias = user ? getCompetenciasAula(user) : [];
  const evaluaciones = user ? getEvaluacionesAula(user) : {};
  const rankingCompetencias = Object.values(evaluaciones)
    .map((evaluacion) => ({
      alumno: evaluacion.nombre || 'Alumno',
      promedio: calcularPromedioCompetencias(competencias, evaluacion.progreso || {}),
      evaluadas: competencias.filter((competencia) => Number((evaluacion.progreso || {})[competencia] || 0) > 0).length
    }))
    .filter((item) => item.evaluadas > 0)
    .sort((a, b) => b.promedio - a.promedio);
  const mejorCompetencias = rankingCompetencias[0] || null;
  const recursosTexto = `${publicaciones} recurso${publicaciones === 1 ? '' : 's'}`;

  if (docenteEstadoSesion) {
    docenteEstadoSesion.textContent = user ? `Sesion: ${user.nombre}` : 'Sesion activa';
  }
  if (docenteEstadoGrado) {
    docenteEstadoGrado.textContent = `Aula a cargo: ${gradoVista}`;
  }
  if (docenteEstadoTop) {
    docenteEstadoTop.textContent = mejorCompetencias
      ? `Mejor en competencias: ${mejorCompetencias.alumno} (${mejorCompetencias.promedio}%)`
      : mejor
        ? `Mejor avance: ${mejor.alumno} (${mejor.efectividad}%)`
        : 'Mejor avance: sin registros';
  }

  if (docenteMetricIntentos) docenteMetricIntentos.textContent = String(intentos);
  if (docenteMetricIntentosNota) {
    docenteMetricIntentosNota.textContent = intentos
      ? `${aciertos} aciertos registrados`
      : 'Sin actividad todavia';
  }
  if (docenteMetricEfectividad) docenteMetricEfectividad.textContent = `${efectividad}%`;
  if (docenteMetricEfectividadNota) {
    docenteMetricEfectividadNota.textContent = intentos
      ? `${intentos - aciertos} respuestas por reforzar`
      : 'Aun no hay respuestas evaluadas';
  }
  if (docenteMetricActivos) docenteMetricActivos.textContent = String(alumnosActivos);
  if (docenteMetricActivosNota) {
    docenteMetricActivosNota.textContent = alumnosActivos
      ? `${alumnosActivos} estudiante${alumnosActivos === 1 ? '' : 's'} participaron`
      : 'Ningun alumno registrado en actividad';
  }
  if (docenteMetricPublicaciones) docenteMetricPublicaciones.textContent = String(publicaciones);
  if (docenteMetricPublicacionesNota) {
    docenteMetricPublicacionesNota.textContent = `${materiales.length} materiales y ${videos.length} videos`;
  }

  if (docenteTopAlumno) {
    docenteTopAlumno.textContent = mejorCompetencias ? mejorCompetencias.alumno : mejor ? mejor.alumno : 'Sin registros';
  }
  if (docenteTopAlumnoNota) {
    docenteTopAlumnoNota.textContent = mejorCompetencias
      ? `${mejorCompetencias.evaluadas} competencias evaluadas con ${mejorCompetencias.promedio}% de logro`
      : mejor
        ? `${mejor.aciertos} aciertos en ${mejor.intentos} intentos`
        : 'Todavia no hay datos suficientes';
  }
  if (docenteGradoActivo) {
    docenteGradoActivo.textContent = gradoVista;
  }
  if (docenteRecursosActivos) {
    docenteRecursosActivos.textContent = recursosTexto;
  }
  if (docenteRecursosActivosNota) {
    docenteRecursosActivosNota.textContent = publicaciones
      ? `${materiales.length} materiales publicados y ${videos.length} videos recomendados`
      : 'Sin materiales ni videos por ahora';
  }

  if (!docenteFeed) return;

  const actividad = [
    ...logs.slice(0, 8).map((log) => ({
      ts: log.ts,
      etiqueta: 'Cuestionario',
      titulo: `${log.alumno} respondio una pregunta`,
      meta: log.correcta ? 'Respuesta correcta' : 'Respuesta por reforzar',
      detalle: log.pregunta
    })),
    ...materiales.slice(0, 5).map((material) => ({
      ts: material.ts,
      etiqueta: 'Material',
      titulo: `${material.autor || 'Docente'} publico ${material.titulo || 'un recurso'}`,
      meta: material.grado === 'todos' ? 'Visible para todos los grados' : `Dirigido a ${material.grado}°`,
      detalle: material.detalle || 'Sin descripcion'
    })),
    ...videos.slice(0, 5).map((video) => ({
      ts: video.ts,
      etiqueta: 'Video',
      titulo: `${video.autor || 'Docente'} recomendo ${video.titulo || 'un video'}`,
      meta: capitalizar(video.tema || 'general'),
      detalle: video.url || 'Recurso externo'
    }))
  ].sort((a, b) => b.ts - a.ts).slice(0, 6);

  docenteFeed.innerHTML = '';

  if (!actividad.length) {
    const vacio = document.createElement('div');
    vacio.className = 'docente-feed-item';
    vacio.textContent = 'Aun no hay movimiento reciente en el aula.';
    docenteFeed.appendChild(vacio);
    return;
  }

  actividad.forEach((item) => {
    const bloque = document.createElement('article');
    bloque.className = 'docente-feed-item';

    const top = document.createElement('div');
    top.className = 'docente-feed-top';

    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = item.etiqueta;

    const fecha = document.createElement('span');
    fecha.className = 'docente-feed-meta';
    fecha.textContent = new Date(item.ts).toLocaleString();

    top.append(tag, fecha);

    const titulo = document.createElement('div');
    titulo.className = 'docente-feed-title';
    titulo.textContent = item.titulo;

    const meta = document.createElement('div');
    meta.className = 'docente-feed-meta';
    meta.textContent = item.meta;

    const detalle = document.createElement('p');
    detalle.textContent = item.detalle;

    bloque.append(top, titulo, meta, detalle);
    docenteFeed.appendChild(bloque);
  });
}

function gradoActual() {
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (user && user.grado) return user.grado;
  if (selectGrado && selectGrado.value) return selectGrado.value;
  return '1';
}

function renderClase(grado, rol) {
  const datos = lecciones[grado] || lecciones[1];
  gradoLabel.textContent = `${grado}°`;
  rolLabel.textContent = rol ? `Rol: ${capitalizar(rol)}` : '';
  temaClase.textContent = datos.tema;
  textoClase.textContent = datos.texto;
  actividadClase.textContent = datos.actividad;
  // apunte directo al video o búsqueda
  linkVideo.href = datos.video;
  linkVideo.target = '_blank';
  linkVideo.rel = 'noopener';
  setBancoPorGrado(grado);
  const vids = getVideos();
  if (!vids.find(v => v.url === datos.video)) {
    vids.unshift({ tema: 'matematica', titulo: datos.tema, url: datos.video, autor: 'Sistema', ts: Date.now() });
    setVideos(vids.slice(0, 50));
  }
  renderDocenteDashboard();
}

function getUsuarios() {
  return JSON.parse(localStorage.getItem(STORAGE_USERS) || '[]');
}
function setUsuarios(lista) { localStorage.setItem(STORAGE_USERS, JSON.stringify(lista)); }
function limpiarDni(valor) { return (valor || '').replace(/\D/g, ''); }
function enforceSoloDNI(inputs, maxLen = 8) {
  inputs.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.setAttribute('inputmode', 'numeric');
    el.setAttribute('pattern', '\\d+');
    el.setAttribute('maxlength', String(maxLen));
    el.addEventListener('beforeinput', (ev) => {
      const inserted = ev.data;
      if (!inserted) return;
      if (!/^[0-9]+$/.test(inserted)) {
        ev.preventDefault();
        return;
      }
      const next = (el.value.slice(0, el.selectionStart) + inserted + el.value.slice(el.selectionEnd)).replace(/\D/g, '');
      if (next.length > maxLen) ev.preventDefault();
    });
    el.addEventListener('input', () => {
      el.value = limpiarDni(el.value).slice(0, maxLen);
    });
  });
}

function mostrarRegistroMsg(texto, color = '#f7c948') {
  if (!registroMsg) return;
  registroMsg.textContent = texto;
  registroMsg.style.color = color;
}

function aplicarNombreAutocompletado(nombre) {
  if (!nombreRegInput || !nombre) return;
  const nombreActual = nombreRegInput.value.trim();
  if (!nombreActual || nombreActual === ultimoNombreAutocompletado) {
    nombreRegInput.value = nombre;
    ultimoNombreAutocompletado = nombre;
  }
}

async function consultarDniRegistro() {
  if (!dniRegInput) return;
  const dni = limpiarDni(dniRegInput.value);
  if (dni.length !== 8) {
    ultimoDniConsultado = '';
    if (registroMsg?.textContent === 'Buscando DNI...') mostrarRegistroMsg('');
    return;
  }
  if (dni === ultimoDniConsultado) return;
  ultimoDniConsultado = dni;

  if (cacheDni.has(dni)) {
    aplicarNombreAutocompletado(cacheDni.get(dni));
    mostrarRegistroMsg('Nombre completado desde DNI.', '#3dd6c4');
    return;
  }

  mostrarRegistroMsg('Buscando DNI...');
  try {
    const data = await apiRequest('consulta_dni', { dni });
    if (limpiarDni(dniRegInput.value) !== dni) return;
    const nombre = data.persona?.nombre || '';
    if (!nombre) throw new Error('No se encontro nombre para ese DNI.');
    cacheDni.set(dni, nombre);
    aplicarNombreAutocompletado(nombre);
    mostrarRegistroMsg('Nombre completado desde DNI.', '#3dd6c4');
  } catch (err) {
    if (limpiarDni(dniRegInput.value) !== dni) return;
    mostrarRegistroMsg(err.message || 'No se pudo consultar el DNI.');
  }
}

function configurarAutocompletadoDni() {
  if (!dniRegInput) return;
  dniRegInput.addEventListener('input', () => {
    clearTimeout(consultaDniTimer);
    consultaDniTimer = setTimeout(consultarDniRegistro, 450);
  });
  nombreRegInput?.addEventListener('input', () => {
    if (nombreRegInput.value.trim() !== ultimoNombreAutocompletado) {
      ultimoNombreAutocompletado = '';
    }
  });
}

async function registrar(usuario) {
  const data = await apiRequest('register', {
    nombre: usuario.nombre,
    rol: usuario.rol,
    grado: usuario.grado,
    seccion: usuario.seccion,
    dni: usuario.dni,
    email: usuario.email,
    password: usuario.password
  });
  await syncFromDatabase(true);
  localStorage.setItem(STORAGE_USER, JSON.stringify(data.user));
  cargarUsuario();
}

async function autenticar(dni, rol, correo, grado, seccion, password) {
  const data = await apiRequest('login', { dni, rol, email: correo, grado, seccion, password });
  await syncFromDatabase(true);
  localStorage.setItem(STORAGE_USER, JSON.stringify(data.user));
  cargarUsuario();
}

function renderAlumnosDocente() {
  if (!tablaAlumnosDocente) return;
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (!user || user.rol !== 'docente' || !user.grado || !user.seccion) {
    tablaAlumnosDocente.innerHTML = '<tr><td colspan="4">Sin alumnos registrados.</td></tr>';
    renderCompetenciasDocente();
    return;
  }

  const alumnos = getUsuarios()
    .filter((u) => u.rol === 'estudiante' && aulaCoincide(u, user.grado, user.seccion))
    .sort((a, b) => (a.nombre || '').localeCompare(b.nombre || ''));

  tablaAlumnosDocente.innerHTML = alumnos.length ? '' : '<tr><td colspan="4">Sin alumnos registrados.</td></tr>';

  alumnos.forEach((alumno) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${alumno.nombre || 'Alumno'}</td><td>${alumno.dni || ''}</td><td>${alumno.grado || ''}°</td><td>${normalizarSeccion(alumno.seccion)}</td>`;
    tablaAlumnosDocente.appendChild(tr);
  });
  renderCompetenciasDocente();
}

function mismoLog(a, b) {
  if (a?.id && b?.id) return Number(a.id) === Number(b.id);
  return (
    Number(a?.ts) === Number(b?.ts) &&
    String(a?.dni || '') === String(b?.dni || '') &&
    String(a?.pregunta || '') === String(b?.pregunta || '') &&
    String(a?.alumno || '') === String(b?.alumno || '')
  );
}

function cerrarEdicionLog() {
  logEnEdicion = null;
  panelCorregirLog?.classList.add('oculto');
  formCorregirLog?.reset();
  logOpcionesWrap?.classList.add('oculto');
  logOpcionesAviso?.classList.add('oculto');
  logResultadoManualWrap?.classList.remove('oculto');
  if (logOpcionesCorreccion) logOpcionesCorreccion.innerHTML = '';
  if (logEditMsg) logEditMsg.textContent = '';
}

function obtenerPreguntaDesdeLog(log) {
  if (log?.opciones?.length) {
    return {
      q: log.pregunta,
      opciones: log.opciones,
      correcta: Number.isInteger(log.indiceCorrecto) ? log.indiceCorrecto : 0
    };
  }
  return buscarPreguntaPorTexto(log?.pregunta || '');
}

function pintarOpcionesCorreccionDocente(log) {
  const preguntaData = obtenerPreguntaDesdeLog(log);
  if (
    preguntaData &&
    renderOpcionesPregunta(logOpcionesCorreccion, preguntaData, async (indice, opcion, btn) => {
      if (!logEnEdicion) return;
      const correcta = indice === preguntaData.correcta;
      logOpcionesCorreccion?.querySelectorAll('button').forEach((b) => b.classList.remove('opcion-correcta'));
      btn.classList.add('opcion-correcta');
      try {
        await aplicarCorreccionLog(logEnEdicion, {
          pregunta: preguntaData.q,
          correcta,
          indiceRespuesta: indice,
          respuestaTexto: opcion
        });
        if (logEditMsg) {
          logEditMsg.textContent = correcta
            ? `Registrado: "${opcion}" es la respuesta correcta.`
            : `"${opcion}" no es la respuesta correcta del banco.`;
          logEditMsg.style.color = correcta ? '#3dd6c4' : '#f7c948';
        }
        if (correcta) {
          setTimeout(() => {
            cerrarEdicionLog();
            renderLogs();
          }, 600);
        }
      } catch (error) {
        if (logEditMsg) {
          logEditMsg.textContent = error.message;
          logEditMsg.style.color = '#f7c948';
        }
      }
    })
  ) {
    logOpcionesWrap?.classList.remove('oculto');
    logOpcionesAviso?.classList.add('oculto');
    logResultadoManualWrap?.classList.add('oculto');
    return true;
  }
  logOpcionesWrap?.classList.add('oculto');
  logOpcionesAviso?.classList.remove('oculto');
  logResultadoManualWrap?.classList.remove('oculto');
  return false;
}

function editarLog(log) {
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (!user || user.rol !== 'docente') return;
  logEnEdicion = { ...log };
  if (logPreguntaEdit) logPreguntaEdit.value = log.pregunta || '';
  if (logCorrectaEdit) logCorrectaEdit.value = log.correcta ? '1' : '0';
  if (logEditAlumno) {
    logEditAlumno.textContent = `Alumno: ${log.alumno || 'Invitado'} · ${new Date(log.ts).toLocaleString()}`;
  }
  if (logEditMsg) {
    logEditMsg.textContent = log.correcta
      ? 'Puedes cambiar el resultado eligiendo otra opción.'
      : 'Intento erróneo: elige la respuesta correcta entre las opciones.';
    logEditMsg.style.color = '#cbd5f5';
  }
  pintarOpcionesCorreccionDocente(log);
  panelCorregirLog?.classList.remove('oculto');
  panelCorregirLog?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function actualizarLogEnCache(logOriginal, cambios) {
  const logs = JSON.parse(localStorage.getItem(STORAGE_LOGS) || '[]');
  const idx = logs.findIndex((item) => mismoLog(item, logOriginal));
  if (idx < 0) return;
  logs[idx] = { ...logs[idx], ...cambios };
  localStorage.setItem(STORAGE_LOGS, JSON.stringify(logs));
}

async function aplicarCorreccionLog(logOriginal, cambios) {
  const preguntaNueva = (cambios.pregunta ?? logOriginal.pregunta ?? '').trim();
  if (!preguntaNueva) throw new Error('La pregunta no puede estar vacia.');

  const correcta = Boolean(cambios.correcta);
  actualizarLogEnCache(logOriginal, {
    pregunta: preguntaNueva,
    correcta,
    ...(Number.isInteger(cambios.indiceRespuesta) ? { indiceRespuesta: cambios.indiceRespuesta } : {}),
    ...(cambios.respuestaTexto ? { respuestaTexto: cambios.respuestaTexto } : {})
  });

  await apiRequest('update_log', {
    id: logOriginal.id || null,
    pregunta: preguntaNueva,
    correcta,
    pregunta_anterior: logOriginal.pregunta || '',
    dni: logOriginal.dni || 'INVITADO',
    alumno: logOriginal.alumno || 'Invitado',
    ts: logOriginal.ts || 0
  });
  await syncFromDatabase(true);
}

function marcarIntentoCorrecto(log) {
  editarLog(log);
}

async function guardarCorreccionLog(event) {
  event.preventDefault();
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (!user || user.rol !== 'docente' || !logEnEdicion) return;

  const preguntaNueva = logPreguntaEdit?.value.trim() || '';
  const correcta = logCorrectaEdit?.value === '1';
  if (!preguntaNueva) {
    if (logEditMsg) {
      logEditMsg.textContent = 'Escribe la pregunta corregida.';
      logEditMsg.style.color = '#f7c948';
    }
    return;
  }

  try {
    await aplicarCorreccionLog(logEnEdicion, { pregunta: preguntaNueva, correcta });
    if (logEditMsg) {
      logEditMsg.textContent = 'Intento corregido.';
      logEditMsg.style.color = '#3dd6c4';
    }
    cerrarEdicionLog();
    renderLogs();
  } catch (error) {
    if (logEditMsg) {
      logEditMsg.textContent = error.message;
      logEditMsg.style.color = '#f7c948';
    }
  }
}

async function eliminarLog(log) {
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (!user || user.rol !== 'docente') return;
  if (!confirm('¿Eliminar este intento del registro?')) return;
  if (logEnEdicion && mismoLog(logEnEdicion, log)) cerrarEdicionLog();

  const logs = JSON.parse(localStorage.getItem(STORAGE_LOGS) || '[]');
  const filtrados = logs.filter((item) => !mismoLog(item, log));
  localStorage.setItem(STORAGE_LOGS, JSON.stringify(filtrados));

  try {
    await apiRequest('delete_log', {
      id: log.id || null,
      dni: log.dni || 'INVITADO',
      alumno: log.alumno || 'Invitado',
      pregunta: log.pregunta || '',
      ts: log.ts || 0
    });
    await syncFromDatabase(true);
  } catch (error) {
    console.warn('No se pudo eliminar el log en el servidor:', error.message);
  }

  renderLogs();
}

function renderLogs() {
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  const esDocente = Boolean(user && user.rol === 'docente');
  const logs = JSON.parse(localStorage.getItem(STORAGE_LOGS) || '[]').slice(-100).reverse();
  const columnas = esDocente ? 5 : 4;
  if (tablaLogs) {
    tablaLogs.innerHTML = logs.length ? '' : `<tr><td colspan="${columnas}">Sin datos todavía.</td></tr>`;
    let alumnoAnterior = '';
    logs.forEach((l) => {
      const fecha = new Date(l.ts).toLocaleString();
      const esError = !l.correcta;
      const nombreAlumno = l.alumno || 'Invitado';
      const tr = document.createElement('tr');
      if (esError) tr.classList.add('fila-intento-error');

      const alumno = document.createElement('td');
      alumno.className = 'td-log-alumno';
      if (nombreAlumno !== alumnoAnterior) {
        const span = document.createElement('span');
        span.className = 'log-alumno-nombre';
        span.textContent = nombreAlumno;
        span.title = nombreAlumno;
        alumno.appendChild(span);
      } else {
        const span = document.createElement('span');
        span.className = 'log-alumno-repetido';
        span.textContent = '↳';
        span.title = nombreAlumno;
        alumno.appendChild(span);
      }
      alumnoAnterior = nombreAlumno;

      const pregunta = document.createElement('td');
      pregunta.className = 'td-log-pregunta';
      pregunta.textContent = l.pregunta || '';

      const correcta = document.createElement('td');
      correcta.className = 'td-log-estado';
      const badge = document.createElement('span');
      badge.className = `badge-log ${l.correcta ? 'badge-log-ok' : 'badge-log-error'}`;
      badge.textContent = l.correcta ? '✓ Correcta' : '✗ Incorrecta';
      correcta.appendChild(badge);

      const fechaTd = document.createElement('td');
      fechaTd.className = 'td-log-fecha';
      const time = document.createElement('time');
      time.className = 'log-fecha';
      time.dateTime = new Date(l.ts).toISOString();
      time.textContent = fecha;
      fechaTd.appendChild(time);

      tr.append(alumno, pregunta, correcta, fechaTd);

      if (esDocente) {
        const acciones = document.createElement('td');
        acciones.className = 'td-log-acciones';
        const grupo = document.createElement('div');
        grupo.className = 'tabla-acciones';
        if (esError) {
          const elegir = document.createElement('button');
          elegir.type = 'button';
          elegir.className = 'btn-marcar-correcta';
          elegir.textContent = 'Elegir respuesta';
          elegir.title = 'Corregir eligiendo la opción correcta de la pregunta';
          elegir.addEventListener('click', () => marcarIntentoCorrecto(l));
          grupo.appendChild(elegir);
        }
        const corregir = document.createElement('button');
        corregir.type = 'button';
        corregir.className = 'btn-log-corregir';
        corregir.textContent = esError ? 'Editar' : 'Corregir';
        corregir.addEventListener('click', () => editarLog(l));
        const eliminar = document.createElement('button');
        eliminar.type = 'button';
        eliminar.className = 'btn-log-eliminar';
        eliminar.textContent = 'Eliminar';
        eliminar.addEventListener('click', () => eliminarLog(l));
        grupo.append(corregir, eliminar);
        acciones.appendChild(grupo);
        tr.appendChild(acciones);
      }
      tablaLogs.appendChild(tr);
    });
  }
  if (tablaResumen) {
    const resumen = {};
    logs.forEach(l => {
      if (!resumen[l.alumno]) resumen[l.alumno] = { intentos: 0, aciertos: 0 };
      resumen[l.alumno].intentos += 1;
      resumen[l.alumno].aciertos += l.correcta ? 1 : 0;
    });
    tablaResumen.innerHTML = Object.keys(resumen).length ? '' : '<tr><td colspan="4">Sin datos.</td></tr>';
    Object.entries(resumen).forEach(([alumno, info]) => {
      const eff = info.intentos ? Math.round((info.aciertos / info.intentos) * 100) : 0;
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${alumno}</td><td>${info.intentos}</td><td>${info.aciertos}</td><td>${eff}%</td>`;
      tablaResumen.appendChild(tr);
    });
  }
  renderDocenteDashboard();
}

function togglePanelDocente() {
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (user && user.rol === 'docente') {
    panelDocente?.classList.remove('oculto');
    renderVideos();
    renderMaterialesAula();
    renderLogs();
    renderAlumnosDocente();
    renderAvisos();
    renderEntregas();
    renderHistorial();
  } else {
    panelDocente?.classList.add('oculto');
  }
}

function togglePanelEstudiante() {
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  panelEstudiante?.classList.toggle('oculto', !(user && user.rol === 'estudiante'));
  renderAvisos();
  renderEntregas();
}

function toggleRetos() {
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  const soloEstudiante = user && user.rol === 'estudiante';
  const esDocente = user && user.rol === 'docente';
  const retos = document.getElementById('retos');
  const aviso = document.getElementById('avisoRetos');
  if (esDocente) {
    retos?.classList.add('oculto');
    aviso?.classList.add('oculto');
    return;
  }
  retos?.classList.remove('oculto');
  if (soloEstudiante) {
    retos?.classList.remove('bloqueado');
    aviso?.classList.add('oculto');
  } else {
    retos?.classList.add('bloqueado');
    aviso?.classList.remove('oculto');
  }
}

function actualizarBarraNavegacion() {
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  const activa = Boolean(user);
  document.body.classList.toggle('sesion-activa', activa);
  barraNavegacion?.classList.toggle('oculto', !activa);
  if (!barraNavegacion) return;
  barraNavegacion.querySelectorAll('[data-nav-rol]').forEach((link) => {
    const visible = user && user.rol === link.dataset.navRol;
    link.classList.toggle('oculto', !visible);
  });
}

function marcarEnlaceNavegacionActivo() {
  if (!barraNavegacion || barraNavegacion.classList.contains('oculto')) return;
  const enlaces = [...barraNavegacion.querySelectorAll('a[href^="#"]:not(.oculto)')];
  const secciones = enlaces
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      const el = id ? document.getElementById(id) : null;
      return el ? { link, el } : null;
    })
    .filter(Boolean);
  if (!secciones.length) return;
  const offset = (barraNavegacion.offsetHeight || 0) + 24;
  let actual = secciones[0];
  secciones.forEach((item) => {
    if (item.el.getBoundingClientRect().top - offset <= 0) actual = item;
  });
  enlaces.forEach((link) => link.classList.remove('activo'));
  actual.link.classList.add('activo');
}

function cargarUsuario() {
  const data = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (data) {
    saludo.textContent = `Hola, ${data.nombre}`;
    let gradoTexto = '';
    if (data.rol === 'estudiante') {
      const seccion = data.seccion ? ` ${data.seccion}` : '';
      gradoTexto = data.grado ? `Grado ${data.grado}${seccion}` : '';
    } else if (data.rol === 'docente') {
      const seccion = data.seccion ? ` ${data.seccion}` : '';
      gradoTexto = data.grado ? `A cargo de ${data.grado}${seccion}` : '';
    }
    const rol = capitalizar(data.rol);
    intro.textContent = `${gradoTexto} ${rol}`.trim() || 'Sesión activa';
    portada.classList.add('oculto');
    contenido.classList.remove('blur');
    logoutHeader?.classList.remove('oculto');
    ingresarHeader?.classList.add('oculto');
    if (data.rol === 'estudiante') selectGradoWrap?.classList.add('oculto');
    else selectGradoWrap?.classList.remove('oculto');
  } else {
    saludo.textContent = 'Explora, experimenta y comparte tus proyectos';
    intro.textContent = 'Una página pensada para que los alumnos de primaria descubran contenidos, resuelvan retos cortos y documenten sus logros en comunidad.';
    portada.classList.remove('oculto');
    contenido.classList.add('blur');
    logoutHeader?.classList.add('oculto');
    ingresarHeader?.classList.remove('oculto');
    selectGradoWrap?.classList.remove('oculto');
  }
  togglePanelDocente();
  togglePanelEstudiante();
  toggleRetos();
  actualizarBarraNavegacion();
  marcarEnlaceNavegacionActivo();
  renderClase(gradoActual(), data?.rol);
  renderMaterialesAula();
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('activa'));
    tab.classList.add('activa');
    const target = tab.dataset.tab;
    Object.entries(vistas).forEach(([k, el]) => el.classList.toggle('oculto', k !== target));
  });
});

document.getElementById('rolLogin')?.addEventListener('change', (e) => {
  const esDocente = e.target.value === 'docente';
  document.getElementById('correoLogin').required = esDocente;
  document.getElementById('filaCorreoLogin').style.display = esDocente ? 'grid' : 'none';
});

document.getElementById('rolReg')?.addEventListener('change', (e) => {
  const esDocente = e.target.value === 'docente';
  const correoReg = document.getElementById('correoReg');
  const campoCorreoReg = document.getElementById('campoCorreoReg');
  if (correoReg) {
    correoReg.required = esDocente;
    if (!esDocente) correoReg.value = '';
  }
  if (campoCorreoReg) {
    campoCorreoReg.style.display = esDocente ? 'grid' : 'none';
  }
});

function actualizarCamposLogin() {
  const rol = document.getElementById('rolLogin')?.value || 'estudiante';
  const esDocente = rol === 'docente';
  if (document.getElementById('correoLogin')) {
    document.getElementById('correoLogin').required = esDocente;
  }
  if (document.getElementById('filaCorreoLogin')) {
    document.getElementById('filaCorreoLogin').style.display = esDocente ? 'grid' : 'none';
  }
}

function actualizarCamposRegistro() {
  const rol = document.getElementById('rolReg')?.value || 'estudiante';
  const esDocente = rol === 'docente';
  const correoReg = document.getElementById('correoReg');
  const campoCorreoReg = document.getElementById('campoCorreoReg');
  if (correoReg) {
    correoReg.required = esDocente;
    if (!esDocente) correoReg.value = '';
  }
  if (campoCorreoReg) {
    campoCorreoReg.style.display = esDocente ? 'grid' : 'none';
  }
}

loginFormTop?.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginMsgTop.textContent = '';
  const dni = limpiarDni(document.getElementById('dniLogin').value.trim());
  const rol = document.getElementById('rolLogin').value;
  const correo = document.getElementById('correoLogin').value.trim();
  const password = document.getElementById('passwordLogin')?.value || '';
  const grado = document.getElementById('gradoLogin').value;
  const seccion = normalizarSeccion(document.getElementById('seccionLogin').value);
  if (dni.length < 8) {
    loginMsgTop.textContent = 'El DNI debe tener al menos 8 números.';
    loginMsgTop.style.color = '#f7c948';
    return;
  }
  try {
    await autenticar(dni, rol, correo, grado, seccion, password);
    loginMsgTop.textContent = 'Sesión iniciada.';
    loginMsgTop.style.color = '#3dd6c4';
  } catch (err) {
    loginMsgTop.textContent = err.message;
    loginMsgTop.style.color = '#f7c948';
  }
});

registroForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  registroMsg.textContent = '';
  const rol = document.getElementById('rolReg').value;
  const esDocente = rol === 'docente';
  const usuario = {
    nombre: (document.getElementById('nombreReg').value || 'Invitado').trim(),
    rol,
    grado: document.getElementById('gradoReg').value,
    seccion: normalizarSeccion(document.getElementById('seccionReg').value),
    dni: limpiarDni(document.getElementById('dniReg').value.trim()),
    email: esDocente ? (document.getElementById('correoReg').value || '').trim() : '',
    password: document.getElementById('passwordReg')?.value || ''
  };
  if (usuario.dni.length < 8) {
    registroMsg.textContent = 'El DNI debe tener al menos 8 números.';
    registroMsg.style.color = '#f7c948';
    return;
  }
  if (esDocente && !usuario.email) {
    registroMsg.textContent = 'El correo es obligatorio para docentes.';
    registroMsg.style.color = '#f7c948';
    return;
  }
  if (usuario.password.length < 4) {
    registroMsg.textContent = 'La contraseña debe tener al menos 4 caracteres.';
    registroMsg.style.color = '#f7c948';
    return;
  }
  try {
    await registrar(usuario);
    registroMsg.textContent = 'Cuenta creada. Sesión iniciada.';
    registroMsg.style.color = '#3dd6c4';
  } catch (err) {
    registroMsg.textContent = err.message;
    registroMsg.style.color = '#f7c948';
  }
});

btnInvitado?.addEventListener('click', () => {
  const usuario = { nombre: 'Invitado', rol: 'estudiante', grado: null, seccion: '', dni: 'INVITADO' };
  localStorage.setItem(STORAGE_USER, JSON.stringify(usuario));
  cargarUsuario();
});

function cerrarSesion() {
  localStorage.removeItem(STORAGE_USER);
  puntaje = 0;
  localStorage.setItem('puntajeVC', puntaje);
  renderPuntaje();
  cargarUsuario();
}
logoutHeader?.addEventListener('click', cerrarSesion);

formAvisoAula?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!avisoMsg) return;
  avisoMsg.textContent = '';
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (!user || user.rol !== 'docente') {
    avisoMsg.textContent = 'Solo docentes pueden publicar avisos.';
    avisoMsg.style.color = '#f7c948';
    return;
  }
  const destino = document.getElementById('gradoAviso').value;
  const aviso = {
    titulo: document.getElementById('tituloAviso').value.trim(),
    mensaje: document.getElementById('mensajeAviso').value.trim(),
    grado: destino === 'todos' ? 'todos' : user.grado,
    seccion: destino === 'todos' ? '' : user.seccion,
    autor: user.nombre,
    ts: Date.now()
  };
  try {
    await apiRequest('save_aviso', {
      ...aviso,
      autor_id: user.id || null
    });
    await syncFromDatabase(true);
  } catch (error) {
    avisoMsg.textContent = error.message;
    avisoMsg.style.color = '#f7c948';
    return;
  }
  avisoMsg.textContent = 'Aviso publicado.';
  avisoMsg.style.color = '#3dd6c4';
  e.target.reset();
  renderAvisos();
  renderHistorial();
});

btnReporteAula?.addEventListener('click', descargarReporteAula);

formVideo?.addEventListener('submit', async (e) => {
  e.preventDefault();
  videoMsg.textContent = '';
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (!user || user.rol !== 'docente') {
    videoMsg.textContent = 'Solo docentes pueden agregar videos.';
    videoMsg.style.color = '#f7c948';
    return;
  }
  const nuevo = {
    tema: document.getElementById('temaVideo').value,
    titulo: document.getElementById('tituloVideo').value.trim(),
    url: document.getElementById('urlVideo').value.trim(),
    autor: user.nombre,
    ts: Date.now()
  };
  if (!nuevo.titulo || !nuevo.url) {
    videoMsg.textContent = 'Completa título y URL.';
    videoMsg.style.color = '#f7c948';
    return;
  }
  const editingId = Number(formVideo.dataset.editingId || 0);
  const vids = getVideos();
  if (editingId) {
    setVideos(vids.map((video) => video.id === editingId ? { ...video, ...nuevo, id: editingId } : video));
  } else {
    vids.push(nuevo);
    setVideos(vids);
  }
  try {
    await apiRequest(editingId ? 'update_video' : 'save_video', {
      id: editingId || undefined,
      tema: nuevo.tema,
      titulo: nuevo.titulo,
      url: nuevo.url,
      autor: nuevo.autor,
      autor_id: user.id || null
    });
    await syncFromDatabase(true);
  } catch (error) {
    videoMsg.textContent = error.message;
    videoMsg.style.color = '#f7c948';
    return;
  }
  videoMsg.textContent = editingId ? 'Video actualizado.' : 'Video agregado.';
  videoMsg.style.color = '#3dd6c4';
  limpiarEdicionVideo();
  renderVideos();
  e.target.reset();
});
filtroTema?.addEventListener('change', renderVideos);
btnCancelarVideo?.addEventListener('click', () => {
  formVideo?.reset();
  limpiarEdicionVideo();
  if (videoMsg) videoMsg.textContent = '';
});

formMaterialAula?.addEventListener('submit', async (e) => {
  e.preventDefault();
  materialMsg.textContent = '';
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (!user || user.rol !== 'docente') {
    materialMsg.textContent = 'Solo docentes pueden publicar material.';
    materialMsg.style.color = '#f7c948';
    return;
  }

  const preguntas = (document.getElementById('preguntasMaterial').value || '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);

  const nuevoMaterial = {
    tipo: document.getElementById('tipoMaterial').value,
    grado: document.getElementById('gradoMaterial').value,
    seccion: user.seccion || '',
    titulo: document.getElementById('tituloMaterial').value.trim(),
    detalle: document.getElementById('detalleMaterial').value.trim(),
    url: document.getElementById('urlMaterial').value.trim(),
    preguntas,
    autor: user.nombre,
    ts: Date.now()
  };

  if (!nuevoMaterial.titulo || !nuevoMaterial.detalle) {
    materialMsg.textContent = 'Completa el titulo y las indicaciones.';
    materialMsg.style.color = '#f7c948';
    return;
  }

  const editingId = Number(formMaterialAula.dataset.editingId || 0);
  const materiales = getMaterialesAula();
  if (editingId) {
    setMaterialesAula(materiales.map((material) => material.id === editingId ? { ...material, ...nuevoMaterial, id: editingId } : material));
  } else {
    materiales.push(nuevoMaterial);
    setMaterialesAula(materiales);
  }
  try {
    await apiRequest(editingId ? 'update_material' : 'save_material', {
      id: editingId || undefined,
      tipo: nuevoMaterial.tipo,
      grado: nuevoMaterial.grado,
      seccion: nuevoMaterial.seccion,
      titulo: nuevoMaterial.titulo,
      detalle: nuevoMaterial.detalle,
      url: nuevoMaterial.url,
      preguntas: nuevoMaterial.preguntas,
      autor: nuevoMaterial.autor,
      autor_id: user.id || null
    });
    await syncFromDatabase(true);
  } catch (error) {
    materialMsg.textContent = error.message;
    materialMsg.style.color = '#f7c948';
    return;
  }
  materialMsg.textContent = editingId ? 'Material actualizado.' : 'Material publicado.';
  materialMsg.style.color = '#3dd6c4';
  limpiarEdicionMaterial();
  renderMaterialesAula();
  e.target.reset();
});

btnCancelarMaterial?.addEventListener('click', () => {
  formMaterialAula?.reset();
  limpiarEdicionMaterial();
  if (materialMsg) materialMsg.textContent = '';
});

formCompetenciasDocente?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!competenciasDocenteMsg) return;
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (!user || user.rol !== 'docente') {
    competenciasDocenteMsg.textContent = 'Solo docentes pueden registrar competencias.';
    competenciasDocenteMsg.style.color = '#f7c948';
    return;
  }

  const nuevas = leerCompetenciasDesdeTexto(competenciasDocenteInput?.value || '');
  const actuales = getCompetenciasAula(user);
  const nuevasUnicas = nuevas.filter((item) => !actuales.includes(item));
  const competencias = actuales.concat(nuevas)
    .filter((item, index, lista) => lista.indexOf(item) === index)
    .slice(0, 20);

  if (!nuevas.length) {
    competenciasDocenteMsg.textContent = 'Escribe al menos una competencia para agregar.';
    competenciasDocenteMsg.style.color = '#f7c948';
    return;
  }

  if (!nuevasUnicas.length) {
    competenciasDocenteMsg.textContent = 'Las competencias ingresadas ya estan registradas.';
    competenciasDocenteMsg.style.color = '#f7c948';
    return;
  }

  if (competencias.length === actuales.length) {
    competenciasDocenteMsg.textContent = 'Ya alcanzaste el limite de 20 competencias.';
    competenciasDocenteMsg.style.color = '#f7c948';
    return;
  }

  try {
    await guardarCompetenciasDocente(user, competencias);
  } catch (error) {
    competenciasDocenteMsg.textContent = error.message;
    competenciasDocenteMsg.style.color = '#f7c948';
    return;
  }

  competenciasDocenteMsg.textContent = competencias.length >= 20 && actuales.length + nuevas.length > 20
    ? 'Competencias agregadas. Se mantuvo el limite de 20.'
    : 'Competencia agregada.';
  competenciasDocenteMsg.style.color = '#3dd6c4';
  if (competenciasDocenteInput) competenciasDocenteInput.value = '';
  renderCompetenciasDocente();
});

alumnoCompetencia?.addEventListener('change', () => {
  if (evaluacionCompetenciasMsg) evaluacionCompetenciasMsg.textContent = '';
  renderCamposCompetenciasAlumno();
});

formEvaluacionCompetencias?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!evaluacionCompetenciasMsg) return;
  const user = JSON.parse(localStorage.getItem(STORAGE_USER) || 'null');
  if (!user || user.rol !== 'docente') {
    evaluacionCompetenciasMsg.textContent = 'Solo docentes pueden evaluar competencias.';
    evaluacionCompetenciasMsg.style.color = '#f7c948';
    return;
  }

  const alumno = getUsuarios().find((item) => item.dni === alumnoCompetencia?.value);
  const competencias = getCompetenciasAula(user);

  if (!alumno) {
    evaluacionCompetenciasMsg.textContent = 'Selecciona un alumno.';
    evaluacionCompetenciasMsg.style.color = '#f7c948';
    return;
  }

  if (!competencias.length) {
    evaluacionCompetenciasMsg.textContent = 'Primero registra las competencias del aula.';
    evaluacionCompetenciasMsg.style.color = '#f7c948';
    return;
  }

  const progreso = {};
  competenciasAlumnoCampos?.querySelectorAll('select[data-competencia]').forEach((select) => {
    progreso[select.dataset.competencia] = Number(select.value || 0);
  });

  const evaluaciones = getEvaluacionesAula(user);
  evaluaciones[alumno.dni] = {
    nombre: alumno.nombre,
    progreso,
    updatedAt: Date.now()
  };
  setEvaluacionesAula(user, evaluaciones);
  try {
    await apiRequest('save_evaluacion', {
      docente_dni: user.dni,
      alumno_dni: alumno.dni,
      grado: user.grado,
      seccion: user.seccion,
      progreso
    });
    await syncFromDatabase(true);
  } catch (error) {
    evaluacionCompetenciasMsg.textContent = error.message;
    evaluacionCompetenciasMsg.style.color = '#f7c948';
    return;
  }

  evaluacionCompetenciasMsg.textContent = 'Evaluacion guardada.';
  evaluacionCompetenciasMsg.style.color = '#3dd6c4';
  renderCompetenciasDocente();
});

selectGrado?.addEventListener('change', () => {
  renderClase(gradoActual(), (JSON.parse(localStorage.getItem(STORAGE_USER) || 'null') || {}).rol);
  renderMaterialesAula();
});
btnEmpezarQuiz?.addEventListener('click', () => {
  renderClase(gradoActual(), (JSON.parse(localStorage.getItem(STORAGE_USER) || 'null') || {}).rol);
  nuevaPregunta();
  document.getElementById('retos')?.scrollIntoView({ behavior: 'smooth' });
});

linkVideo?.addEventListener('click', (e) => {
  e.preventDefault();
  const datos = lecciones[gradoActual()] || lecciones[1];
  window.open(datos.video, '_blank', 'noopener');
});

// Configuración inicial de restricciones de DNI
enforceSoloDNI(['dniLogin', 'dniReg'], 8);
configurarAutocompletadoDni();

async function initApp() {
  await syncFromDatabase(true);
  actualizarCamposLogin();
  actualizarCamposRegistro();
  renderPuntaje();
  nuevaPregunta();
  cargarUsuario();
  renderLogs();
  renderVideos();
  renderMaterialesAula();
  toggleRetos();
}

formCorregirLog?.addEventListener('submit', guardarCorreccionLog);
btnCancelarLogEdit?.addEventListener('click', cerrarEdicionLog);

window.addEventListener('scroll', marcarEnlaceNavegacionActivo, { passive: true });
initApp();
