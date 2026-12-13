const audio = document.getElementById('audio-player');
const listaEl = document.getElementById('lista-estaciones');
const estacionActualEl = document.getElementById('estacion-actual');
const generoActualEl = document.getElementById('genero-actual');
const estadoEl = document.getElementById('estado-conexion');
const btnPlayPause = document.getElementById('btn-play-pause');
const sliderVolumen = document.getElementById('volumen');
const btnInstalar = document.getElementById('btn-instalar');

let estaciones = [];
let estacionActiva = null;
let eventoInstalacion = null;

// 1. Cargar estaciones desde JSON
async function cargarEstaciones() {
  try {
    const respuesta = await fetch('estaciones.json');
    estaciones = await respuesta.json();
    renderizarLista();
  } catch (error) {
    estacionActualEl.textContent = 'Error al cargar estaciones';
    console.error(error);
  }
}

// 2. Renderizar botones de estaciones
function renderizarLista() {
  listaEl.innerHTML = '';
  estaciones.forEach(estacion => {
    const li = document.createElement('li');
    li.className = 'station-item';
    li.dataset.id = estacion.id;
    li.innerHTML = `
      <strong>${estacion.nombre}</strong>
      <span>${estacion.genero}</span>
    `;
    li.addEventListener('click', () => seleccionarEstacion(estacion));
    listaEl.appendChild(li);
  });
}

// 3. Seleccionar y reproducir estación
function seleccionarEstacion(estacion) {
  estacionActiva = estacion;
  
  document.querySelectorAll('.station-item').forEach(el => {
    el.classList.toggle('active', el.dataset.id === estacion.id);
  });

  estacionActualEl.textContent = estacion.nombre;
  generoActualEl.textContent = estacion.genero;
  btnPlayPause.disabled = false;

  audio.src = estacion.url;
  reproducir();
  actualizarMediaSession(estacion);
}

function reproducir() {
  estadoEl.textContent = 'Conectando...';
  estadoEl.classList.remove('live');
  audio.play().catch(() => {
    estadoEl.textContent = 'Error de flujo';
  });
}

function pausar() {
  audio.pause();
}

// Eventos del reproductor de audio
btnPlayPause.addEventListener('click', () => {
  if (audio.paused) {
    // Recargar flujo en vivo para evitar desfase
    audio.src = estacionActiva.url;
    reproducir();
  } else {
    pausar();
  }
});

audio.addEventListener('playing', () => {
  btnPlayPause.textContent = '⏸ Pausar';
  estadoEl.textContent = 'En vivo';
  estadoEl.classList.add('live');
});

audio.addEventListener('pause', () => {
  btnPlayPause.textContent = '▶ Reproducir';
  estadoEl.textContent = 'Pausado';
  estadoEl.classList.remove('live');
});

audio.addEventListener('error', () => {
  estadoEl.textContent = 'Sin señal';
  estadoEl.classList.remove('live');
  btnPlayPause.textContent = '▶ Reintentar';
});

sliderVolumen.addEventListener('input', (e) => {
  audio.volume = e.target.value;
});

// Integración con teclas multimedia del teclado / SO
function actualizarMediaSession(estacion) {
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: estacion.nombre,
      artist: estacion.genero,
      album: 'Radio Web'
    });
    navigator.mediaSession.setActionHandler('play', reproducir);
    navigator.mediaSession.setActionHandler('pause', pausar);
  }
}

// 4. Lógica de instalación PWA en escritorio
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  eventoInstalacion = e;
  btnInstalar.classList.remove('oculto');
});

btnInstalar.addEventListener('click', async () => {
  if (!eventoInstalacion) return;
  eventoInstalacion.prompt();
  const { outcome } = await eventoInstalacion.userChoice;
  if (outcome === 'accepted') {
    btnInstalar.classList.add('oculto');
  }
  eventoInstalacion = null;
});

// Registrar Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}

cargarEstaciones();