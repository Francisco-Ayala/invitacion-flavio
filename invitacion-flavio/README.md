# Invitación web de graduación (azul y dorado)

## Cómo abrirla
Abre `index.html` en el navegador (doble clic). Necesita internet solo para cargar las tipografías de Google Fonts.
Para publicarla, sube la carpeta completa a Netlify, Vercel, GitHub Pages o cualquier hosting.

## Qué editar
- **Datos** (nombre, fecha, lugar, mapa, WhatsApp, fecha límite): `js/config.js`
- **Colores**: variables al inicio de `css/styles.css` (`:root`)
- **Fotos**: reemplaza `images/graduado.jpg` (vertical) e `images/graduado-cuadrado.jpg` (cuadrada) manteniendo el nombre.

## Pendientes en `config.js`
- `whatsapp`: número con código de país, sin + (ej. `595981123456`). Vacío = WhatsApp pide elegir contacto.
- `fechaLimiteConfirmacion`: ej. `"30 de noviembre"`. Vacío = no se muestra fecha.
- `mapsUrl`: pega el enlace exacto de Google Maps para mayor precisión.

## Funcionalidades reales
Sobre interactivo, cuenta regresiva en vivo, calendario generado por fecha, botón de ubicación (Google Maps), confirmación por WhatsApp con mensaje prellenado.

## Qué requiere servidor
Las confirmaciones **no se guardan ni se listan** en la página: llegan por WhatsApp. Para una lista automática se necesita un backend
(Google Sheets con Apps Script, Firebase o similar).
