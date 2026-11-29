# Punto de Control — Ecosistema Conectando IA + Superagente Dante
> **Fecha:** 29 de noviembre de 2026
> **Respaldo local:** `checkpoints/checkpoint-9/`
> **Estado:** **100% Terminado, Conectado y Publicado en Internet**

---

## 1. Ecosistema IA + Superagente Dante (Publicado en GitHub Pages)
- **URL en vivo:** `https://androitecni-cmd.github.io/conectando-ia/ecosistema.html`
- **Portada principal:** `https://androitecni-cmd.github.io/conectando-ia/`
- **Dante (`assets/ia-suprema.mp4`):** recorte chroma key en `<canvas>` con protección de energía cian/turquesa en la etapa final + respaldo SVG para apertura local. Termina sentada en **flor de loto** sin repetirse (`video.loop = false`), enciende **aros de luz orbitales** en la base y despliega las **4 esferas interactivas** (Némesis CRM, Repo #02, Repo #03 y Maylo IA).
- **Superagente unificado (`window.DANTE_SUPERAGENTE` + `dante-perfil.json`):** conectado con **Maylo** en `script.js` (sin alterar textos aprobados de la Landing Page) y registrado también en **Némesis 2**.
- **Centro de descargas activo:** Demo de **Némesis 2** sincronizada en `descargas/Nemesis_2_Demo.zip` y vista rápida en `demos/nemesis-2-demo/index.html`.

## 2. Némesis 2 (`v3.4`) + Acceso de Mateo Corregido (Publicado en Firebase)
- **URL en vivo:** `https://mis-ventas-fd46c.web.app`
- **Causas corregidas del bloqueo de Mateo (`mateoconectando@gmail.com`):**
  1. Se eliminó la solicitud del permiso sensible `drive.readonly` en el login general (`nube.js`), que hacía que Google OAuth bloqueara cualquier correo externo distinto al propietario.
  2. Se fijó `authDomain: "mis-ventas-fd46c.firebaseapp.com"` en `firebase-config.js` para evitar error de `redirect_uri_mismatch` desde `.web.app`.
  3. Se vinculó `propietarioDatosUid` en `equipo/mateoconectando@gmail.com` y `firestore.rules` para que Mateo cargue en tiempo real los ~436 clientes del **CRM Principal** sin requerir permisos de Google Drive, manteniendo **bloqueo total** a `Landing Page` y `Equipo`.
