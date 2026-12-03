# Punto de Control — Ecosistema Conectando IA + Superagente Dante
> **Fecha:** 3 de diciembre de 2026
> **Respaldo local actual:** `checkpoints/checkpoint-11/`
> **Respaldo publicado anterior:** `checkpoints/checkpoint-9/`
> **Estado:** **Publicado en GitHub Pages (`v=2.8`)**

---

## 1. Ecosistema IA + Superagente Dante (Publicado en GitHub Pages)
- **URL en vivo (Ecosistema):** `https://androitecni-cmd.github.io/conectando-ia/ecosistema.html` (`v=2.8`)
- **Portada principal:** `https://androitecni-cmd.github.io/conectando-ia/`
- **Optimización de fluidez con el video de Dante (`assets/ia-suprema.mp4`):**
  - Se conserva el video oficial de **Dante** (`video.loop = false`) y al finalizar el movimiento se releva de forma transparente por la imagen pre-recortada `assets/dante-loto.png` (`420×420`), apagando el filtro SVG en vivo y dejando 0% de carga de video mientras giran los aros y esferas.
  - En `ecosistema.js`: canvas optimizado (`420px`, ~30 FPS durante el video), detención total al terminar (`detenerCiclo()` + `video.pause()`), pausa de la órbita únicamente cuando el cursor está sobre un ícono (**Némesis CRM**, **Maylo IA** o **Social Link**), cambio instantáneo sin reconstruir HTML en descargas, y pausa automática de animaciones cuando el hero sale de pantalla (`IntersectionObserver`).
  - En `ecosistema.css`: `pointer-events: none` en las etiquetas laterales `.eco-floating-spec` y `z-index: 6` en `.eco-dante-wrap` para que nada tape ni bloquee los clics sobre las esferas; aros de luz 2D acelerados por GPU; esferas `72×72` con etiquetas siempre visibles; e íconos optimizados `192×192` (`assets/icon-nemesis.png`, `assets/icon-maylo.png`, `assets/icon-social-link.png`).
- **Módulos de Descargas & Órbita de Dante (`ecosistema.js` + `assets/dante-perfil.json`):**
  - **Módulo 01 — Némesis 2 · CRM Comercial:** Demo `descargas/Nemesis_2_Demo.zip` y vista rápida `demos/nemesis-2-demo/index.html`.
  - **Módulo 02 — Maylo IA · Empleado Digital 24/7:** Presentación técnica multimodal (3 modelos IA en cascada, voz/fotos, Google Drive, verificación bancaria real y 2 meses de adecuación) con botón directo **`Solicitar Demo de 24 Horas`** conectado a Maylo en vivo.
  - **Módulo 03 — Social Link · Organización Familiar y Alertas:** Nueva edición **Demo 100% Local** con datos ficticios precargados en `demos/social-link-demo/index.html` y paquete `descargas/Social_Link_Demo.zip` (`311 KB`), sin comunicación externa ni nube, y con las opciones de CRM / Google Drive y exportación CSV **visibles pero deshabilitadas**.
  - Las **3 esferas de Dante** en el hero enlazan ahora directamente con estos 3 módulos reales.

## 2. Némesis 2 (`v3.4`) + Acceso de Mateo Corregido (Publicado en Firebase)
- **URL en vivo:** `https://mis-ventas-fd46c.web.app`
- **Causas corregidas del bloqueo de Mateo (`mateoconectando@gmail.com`):**
  1. Se eliminó la solicitud del permiso sensible `drive.readonly` en el login general (`nube.js`), que hacía que Google OAuth bloqueara cualquier correo externo distinto al propietario.
  2. Se fijó `authDomain: "mis-ventas-fd46c.firebaseapp.com"` en `firebase-config.js` para evitar error de `redirect_uri_mismatch` desde `.web.app`.
  3. Se vinculó `propietarioDatosUid` en `equipo/mateoconectando@gmail.com` y `firestore.rules` para que Mateo cargue en tiempo real los ~436 clientes del **CRM Principal** sin requerir permisos de Google Drive, manteniendo **bloqueo total** a `Landing Page` y `Equipo`.
