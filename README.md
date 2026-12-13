# 📻 Radio Web PWA
**🌐 Demo en vivo** [Ir al sitio](https://kruzzito.github.io/Radio-online)

Aplicación web de radio en streaming desarrollada con **HTML5, CSS3 y Vanilla JavaScript**, configurada como **Progressive Web App (PWA)** para instalarse en el escritorio y gestionar estaciones dinámicamente desde un archivo JSON.

## ✨ Características

- 🖥️ **Instalable en escritorio:** Funciona como aplicación independiente (`standalone`) en navegadores compatibles (Chrome, Edge, Brave, etc.) mediante Web App Manifest y Service Worker.
- 📋 **Gestión desde JSON:** Agrega, edita o elimina estaciones modificando `estaciones.json` sin tocar el código de la interfaz.
- 📱 **Diseño responsive:** Adaptable a ventanas de escritorio compactas o amplias y a pantallas móviles.
- 🎧 **Controles de audio y sistema:** Reproducción/pausa, control de volumen, reconexión al reanudar transmisiones en vivo e integración básica con `mediaSession` para teclas multimedia.

## 📁 Estructura del proyecto

```text
/
├── index.html
├── styles.css
├── app.js
├── estaciones.json
├── manifest.json
├── sw.js
└── icon-512.png
