# Documentación del Proyecto — Landing Page Conectando IA

**Proyecto:** Landing Page Oficial de **Conectando IA** (`conectandoia.com`)  
**Carpeta local única oficial:** `d:\IA\Landing page`  
**Última actualización:** 3 de diciembre de 2026  

---

## 1. Propósito e Identidad de Marca

**Conectando IA** es el puente comercial que une a los clientes finales con los productos y servicios de terceros que manejan las empresas aliadas. Combina **estrategias comerciales tradicionales y presenciales** (eventos, prospección/ventas en frío, llamadas telefónicas, pancartas y volantería) con **automatización mediante Inteligencia Artificial**.

- **Eslogan oficial (cápsula superior):** *Impulsamos tus ventas, automatizando el mañana*
- **Lema de marca (logo):** *Tu mundo • Nuestro motor • Sin límites* / *El futuro es ahora*
- **Alianza tecnológica:** **Maylo**, asistente virtual 24/7 en WhatsApp desarrollado por **LOGYX Studio** *(sin enlace externo todavía por decisión del proyecto)*.

---

## 2. Reglas de Negocio y Estrategia Comercial

1. **Experiencia de prueba y adecuación:** se cuenta con opción de **Maylo de 24 horas de prueba** cuando el comerciante desea vivirlo en su operación, y la instalación incluye **dos meses de adecuación** (nunca llamarlos *"dos meses gratis"*).
2. **Agente Consultor Autónomo en Vivo:** en la burbuja flotante de la esquina inferior derecha opera **Maylo** como consultor comercial autosuficiente con IA en vivo (diagnostica negocios, calcula volúmenes de respuestas, recomienda planes y hace simulaciones de atención sin derivar repetitivamente al formulario).
3. **Llamados a la acción (CTA):**
   - Primario: **Agendar Llamada Consultiva / Distribuir mi producto ahora**.
   - Secundario: **Conversar con Maylo en vivo** (abre el consultor flotante).
4. **Regla de trabajo acordada:** ningún texto de las secciones de la página se modifica sin revisión y aprobación previa.

---

## 3. Estructura de Archivos del Proyecto

```text
d:\IA\Landing page\  (sincronizada con d:\IA\mailo\Landing_page\)
├── index.html                  # Estructura HTML completa + barra de chat en vivo de Maylo
├── styles.css                  # Estilos, animaciones, paleta (:root) y panel ampliado del chat
├── script.js                   # Agente Consultor Autónomo Maylo (CONFIG_AGENTE_MAYLO + Prompt Maestro)
├── fondo-flujo.js              # Fondo animado de flujo de datos sobre la cuadrícula (60 FPS)
├── maylo-key.local.js          # Llaves locales de IA protegidas en .gitignore (NO se sube a GitHub)
├── agente-maylo-backend.gs     # Puente seguro Google Apps Script para producción web (en .gitignore)
├── DOCUMENTACION.md            # Documento maestro de respaldo, precios y control del proyecto
├── .gitignore                  # Protege llaves locales, backend .gs y carpeta checkpoints/
├── .nojekyll                   # Despliegue estático directo en GitHub Pages
├── assets/
│   ├── logo-conectando-ia.jpg      # Logo oficial de Conectando IA
│   ├── maylo.png                   # Personaje oficial 3D de Maylo con fondo transparente
│   ├── maylo-animado.mp4           # Rutina animada de Maylo con filtro Chroma Key SVG
│   ├── anuncio-conectando-ia.mp4   # Video institucional de 15 segundos
│   └── maylo-ventas-ia.mp4         # Video demostrativo de Maylo moviendo inventario
└── checkpoints/                # Respaldos históricos locales (checkpoint-0 a checkpoint-6)
```

---

## 4. Paleta Visual Oficial (`styles.css`)

Todos los colores principales están centralizados en `:root` al inicio de `styles.css` para facilitar futuros cambios:

| Variable | Color | Uso |
| :--- | :--- | :--- |
| `--bg-deep` | `#03091b` | Fondo principal azul medianoche |
| `--blue` | `#1e7bff` | Azul eléctrico (botones y acentos) |
| `--cyan` | `#00d2ff` | Cian luminoso (resaltados, bordes y degradados) |
| `--violet` | `#a855f7` | Violeta neón (sincronizado con el logo e infinito) |
| `--wa-green` | `#25d366` | Verde WhatsApp (estado en línea y botón directo) |

---

## 5. Estructura Actual de Secciones (`index.html`)

1. **Cabecera fija (Header):** logo ligero de **Conectando IA**, enlaces de navegación y botón *"Distribuye con nosotros"*.
2. **Sección 1 — Portada Principal (Pantalla 1):**
   - Cápsula destacada con degradado cian/violeta y resplandor: *"Impulsamos tus ventas, automatizando el mañana"*.
   - Titular principal: *"Conectando IA: el puente perfecto que une a tu cliente al producto o servicio que manejas,"*.
   - Párrafo descriptivo: enfoque de unión entre inteligencia artificial (empleados virtuales como Maylo) y estrategias comerciales tradicionales (prospección en frío y eventos).
   - Video institucional oficial (`anuncio-conectando-ia.mp4`) con el logo robusto de portada.
3. **Sección 2 — Maylo: Tu mejor aliado 24/7 (Pantalla 2):**
   - Titular: *"Convierte tu WhatsApp en tu mejor aliado, atención personalizada 24/7."*
   - Ficha de valor de Maylo (cliente calificado, cotización e inventario, agenda y envíos).
4. **Sección 3 — Problema vs. Solución:** comparativa entre operación tradicional manual y operación con Conectando IA + Maylo.
5. **Sección 4 — Capacidades Principales + Video de Maylo:** 4 módulos clave (cotizaciones, inventario, agenda/domicilios, atención 24/7) junto al video `maylo-ventas-ia.mp4`.
6. **Sección 5 — Demostración Controlada:** invitación a interactuar con el Bot de Exhibición flotante.
7. **Sección 6 — Los 5 Pilares de Conectando IA:** Inteligencia Artificial, Productos de Terceros, Ventas Automatizadas, Más Oportunidades, Tu Éxito Nuestra Misión.
8. **Sección 7 — Formulario de Llamada Consultiva y Pie de Página.**
9. **Widget Flotante Estable de Maylo:** burbuja fija en la esquina inferior derecha con respuestas rápidas de demostración y botón listo para conectar a WhatsApp.

---

## 6. Historial de Avances y Checkpoints

- **Checkpoint 0:** limpieza del entorno, definición visual a partir del logo y creación de la estructura base modular (cabecera y portada).
- **Checkpoint 1:** lectura del documento de especificaciones en Google Drive, integración de la estrategia de Maylo (cero pruebas gratuitas, Llamada Consultiva y Bot de Exhibición) y adición del video `maylo-ventas-ia.mp4`.
- **Ajuste 1.1:** corrección de la identidad oficial a **LOGYX Studio** (sin enlace externo) y conversión del chat de Maylo en un **widget flotante estable**.
- **Ajuste 1.2:** reorganización de pantallas — Portada principal con la misión oficial de Conectando IA en Pantalla 1, sección dedicada de Maylo en Pantalla 2 y resto de bloques intactos desde Pantalla 3.
- **Ajuste 1.3:** actualización de la cápsula superior con el eslogan *"Impulsamos tus ventas, automatizando el mañana"* con mayor tamaño, resplandor y degradado sincronizado con el logo, más actualización del párrafo descriptivo debajo del titular principal (*"expandimos tu marca mediante prospección en frío y eventos"*).
- **Ajuste 1.4:** simplificación de la Portada Principal (eliminación del botón secundario y las 3 etiquetas inferiores para dejar únicamente el botón *"Distribuir mi producto ahora"*).
- **Ajuste 1.5:** actualización de la Sección 2 de Maylo:
  - Titular actualizado a *"Convierte tu WhatsApp en tu mejor aliado con Maylo, atención personalizada 24/7."*
  - Párrafo descriptivo actualizado con enfoque en automatización de ventas, cotizaciones, inventario, citas y entregas en tiempo real para cualquier nicho comercial.
  - Eliminación de las 3 etiquetas inferiores (*Atención 24/7 en WhatsApp*, *Sin menús rígidos*, *Bello, Valle de Aburrá y toda Colombia*).
  - Integración de la imagen oficial de **Maylo** (`assets/maylo.png`) en alta resolución sin bordes a tamaño simétrico (`400px`) junto al texto, y reorganización de la tarjeta de 3 indicadores a ancho completo debajo para eliminar espacios vacíos.
- **Checkpoint 2:** respaldo previo en `checkpoints/checkpoint-2/` con Maylo estático a tamaño simétrico (`400px`), listo para recibir el GIF animado oficial creado a medida.
- **Checkpoint 3 y Ajuste 1.7 (Maylo animado en video):** respaldo previo en `checkpoints/checkpoint-3/`. Se integró el video oficial `assets/maylo-animado.mp4` (Maylo caminando, saltando y durmiendo) en la Sección 2, reemplazando la imagen estática. El fondo verde del video se elimina en el navegador con un filtro SVG (`#mayloChromaKey`), sin necesidad de editar el archivo, en reproducción automática y silenciada.
- **Ajuste 1.8:** Maylo agrandado (escala 1.35 en escritorio, 1.15 en móvil). Ahora hace su rutina completa una sola vez y se queda dormido en el último cuadro; vuelve a repetirla solo al pasar el cursor (o tocarlo en móvil) — lógica en `script.js` (`mayloHeroVideo`).
- **Checkpoint 5 y Ajuste 1.9 (Mejoras Visuales Pro sin alterar textos):** respaldo previo en `checkpoints/checkpoint-5/`. Se aplicaron 7 mejoras visuales de alto impacto respetando el 100% de los textos:
  1. **Spotlight interactivo en tarjetas (`.glass-card`):** halo de luz cian/violeta que sigue el cursor sobre las tarjetas.
  2. **Pedestal holográfico 3D y partículas para Maylo (Sección 2):** anillo giratorio, núcleo de energía y partículas flotantes alrededor de Maylo.
  3. **Barrido de luz (`shimmer`) en botones primarios y pulso de radar (`ping`)** en los indicadores en vivo (`.badge-dot`, `.live-dot`, `.maylo-fab-dot`).
  4. **Contraste visual reforzado en Problema vs. Solución (Sección 3):** aura de alerta roja en Operación Tradicional frente a borde luminoso superior cian/violeta en Conectando IA + Maylo.
  5. **Íconos vectoriales SVG con brillo neón** acompañando los números `01–04` (Capacidades) y `01–05` (Pilares).
  6. **Marcos de video con resplandor ambiental reforzado.**
  7. **Barra superior de progreso de lectura, indicador de sección activa en la barra de navegación y animaciones de entrada en cascada al hacer scroll.**
- **Ajuste 2.0 (Fondo de flujo de datos en toda la página):** se reemplazó el fondo plano por una representación de flujo de datos sobre la cuadrícula, aprobada tras una vista previa:
  - **Cuadrícula (`.bg-grid` en `styles.css`):** ahora cubre la página completa de arriba a abajo y **se desplaza junto con el contenido** (antes estaba fija en pantalla). Líneas un poco más visibles (`0.07` de opacidad) y desvanecido suave solo en los bordes laterales.
  - **Flujo animado (`fondo-flujo.js`):** pulsos de luz cian, violeta y azul con estela que recorren las líneas de la cuadrícula y giran en las intersecciones; nodos que se encienden al paso de los pulsos; conexiones curvas punteadas con paquetes viajando entre nodos.
  - El flujo vive en coordenadas de página, alineado con la cuadrícula: cubre **todas las secciones hasta el pie de página**, se mueve con el scroll y **nunca se queda quieto**. La cantidad de pulsos se ajusta al alto total de la página (máx. 140) y solo se dibujan los visibles para cuidar el rendimiento.
  - Accesibilidad: si el visitante tiene activado *"reducir movimiento"* en su sistema, el fondo se muestra estático.
  - Parámetros editables al inicio de `fondo-flujo.js`: `COLORS`, `DENSITY` (cantidad de pulsos), `MAX_PACKETS` y `LINKS_PER_SCREEN`.
  - Para desactivarlo basta con quitar la línea `<script src="fondo-flujo.js"></script>` de `index.html`.
- **Ajuste 2.1 (Optimización de fluidez a 60 FPS al hacer scroll):**
  - Se unificaron la cuadrícula y los pulsos de datos dentro del mismo lienzo (`fondo-flujo.js`) para evitar desfase entre CSS y Canvas al bajar por la página.
  - Se reemplazó `ctx.shadowBlur` en cada fotograma por sprites de brillo pre-renderizados en memoria (`makeGlow`), reduciendo drásticamente el uso de GPU/CPU.
  - Se eliminó `backdrop-filter: blur(16px)` de las 15+ tarjetas `.glass-card` (sustituido por un degradado translúcido de alto contraste) para que el navegador no tenga que recalcular el desenfoque del canvas animado en cada píxel de scroll.
  - El detector de scroll de la barra superior (`script.js`) ahora se ejecuta sincronizado con `requestAnimationFrame`.
- **Ajuste 2.2 (Fondo 100% anclado al documento junto con textos e imágenes):**
  - Se cambió el lienzo del flujo (`.data-flow-canvas`), la cuadrícula (`.bg-grid`) y las esferas ambientales (`.bg-orb`) de `position: fixed` a **`position: absolute` anclados directamente al documento (`body`)**.
  - De esta forma el fondo toma como referencia exacta las imágenes y los textos y **viaja al unísono con ellos de forma nativa en el navegador** (sin depender de `window.scrollY` ni `ctx.translate` al hacer scroll), eliminando cualquier lagueo o tirón al bajar por la página mientras el flujo de datos sigue corriendo sin detenerse.
- **Ajuste 2.3 (Publicación en Internet con Git + GitHub Pages):**
  - **Repositorio oficial:** `https://github.com/androitecni-cmd/conectando-ia` (rama `main`).
  - **URL pública en vivo (GitHub Pages):** `https://androitecni-cmd.github.io/conectando-ia/`
  - **Cómo publicar cambios futuros:** basta con guardar los cambios en `d:\IA\Landing page` (o `d:\IA\mailo\Landing_page`) y ejecutar:
    ```powershell
    git add .
    git commit -m "Descripción del cambio"
    git push
    ```
    GitHub Pages actualizará automáticamente la web en ~30 segundos.
- **Ajuste 2.4 (Sincronización Local y Agente Consultor Autónomo Maylo en Vivo — 24 nov 2026):**
  - **Unificación local + Git:** se sincronizaron las carpetas `d:\IA\Landing page` y `d:\IA\mailo\Landing_page`, ambas conectadas directamente al repositorio `origin/main` en GitHub.
  - **Interfaz del chat en vivo (`index.html` y `styles.css`):**
    - Se agregó la barra de escritura libre (`#mayloChatForm` / `#mayloChatInput`) para conversar abiertamente con Maylo.
    - Se amplió el panel del chat (`415px` de ancho y hasta `360px` de alto) con soporte para listas, negritas y encabezados limpios.
    - Se eliminó la cápsula *"Ejemplo: cotizar iPhone 13"* y se dejaron cápsulas estratégicas conectadas directamente al motor de IA (*¿Cómo me puedes ayudar?*, *Planes y precios*, *Prueba 24h y adecuación*, *Mover stock de mi tienda*).
  - **Tabla Oficial de Precios y Reglas Comerciales (`CONFIG_AGENTE_MAYLO` en `script.js` — Guía LOGYX Studio v1.0 del 19 nov 2026, COP sin IVA):**
    - **Maylo con IA:** instalación de **$2.000.000** en **dos pagos** ($1.000.000 al firmar y $1.000.000 en la entrega oficial), incluyendo **2 meses de adecuación** (Mes 1: $0; Mes 2: $0 hasta 3.000 respuestas, excedente a $93 con techo del plan ideal + informe escrito) más opción de **Maylo de 24 horas de prueba**.
    - **Planes desde el Mes 3** (`1 conversación ≈ 6 respuestas`):
      - **Esencial:** $280.000/mes · 3.000 respuestas (~500 conv.) · adicional $93 (conviene subir desde ~4.200 resp.).
      - **Impulso:** $390.000/mes · 6.000 respuestas (~1.000 conv.) · adicional $65 (conviene subir desde ~8.100 resp.).
      - **Crecimiento:** $525.000/mes · 10.000 respuestas (~1.600 conv.) · adicional $53 (conviene subir desde ~18.600 resp.).
      - **Pro:** $980.000/mes · 25.000 respuestas (~4.000 conv.) · adicional $39.
      - **Particular:** a cotizar (>25.000 respuestas).
    - **Todo plan con IA incluye:** 3 integraciones a elegir entre 4 (Verificación bancaria de transferencias, Google Drive, Agenda de citas / Google Calendar y Meta CAPI), informe mensual de campaña por escrito, documentos legales redactados por abogado de LOGYX y conexión al mismo número de WhatsApp Business sin perder la app ni los estados. Sin cláusula de permanencia.
    - **Asistente adicional:** $100.000/mes (instalación $500.000 misma función / $1.000.000 función distinta con mes 1 de adecuación incluido).
    - **Maylo Chat (sin IA):** instalación **$600.000** en un pago (mes 1 incluido) y **$119.000/mes** desde el mes 2, **sin límite de usuarios** (ascenso a IA en 12 meses abona los $600.000).
  - **Arquitectura de IA Autosuficiente y Segura:**
    - **Prompt Maestro de Consultor Senior:** no deriva repetitivamente al formulario ni a enlaces externos; diagnostica el negocio, calcula matemáticamente el volumen mensual de respuestas, recomienda el plan óptimo y ejecuta simulaciones de rol en vivo dentro del mismo chat.
    - **Respaldo multi-llave y multi-modelo:** usa `gemini-3-flash-preview` (`thinkingLevel: "LOW"`, `maxOutputTokens: 1400`) con failover automático a `gemini-3.5-flash-lite` y `gemini-flash-lite-latest`.
    - **Seguridad de credenciales:** las llaves viven únicamente en `maylo-key.local.js` y `agente-maylo-backend.gs`, ambos excluidos en `.gitignore` para que nunca se publiquen en el repositorio público.
- **Ajuste 2.5 y Consolidación en Carpeta Única (25–26 nov 2026):**
  - **Cápsulas rápidas auto-ocultables:** `#mayloQuickPrompts` se repliega y pasa a `display: none` al escribir el primer carácter o enviar mensaje, ampliando el alto útil del chat, con control de caché `?v=2.5` en `index.html`.
  - **Scroll al inicio del mensaje:** cada respuesta nueva de Maylo alinea el comienzo del texto en pantalla para leer de arriba hacia abajo.
  - **Respuestas breves e interactivas:** tope ajustado a `650` tokens y prompt de consultoría paso a paso (2 a 4 líneas cortas estilo WhatsApp; 1 a 2 líneas al saludar).
  - **Unificación definitiva:** se consolidaron todos los archivos en `d:\IA\Landing page` como única carpeta oficial y se eliminó la copia duplicada `d:\IA\mailo\Landing_page`.
- **Ajuste 2.8 — Nueva Página `ecosistema.html` ("Ingeniería Luminosa" — 26 nov 2026):**
  - Respaldo previo intacto en `checkpoints/checkpoint-7/`.
  - Botones de acceso **`Ecosistema IA ↗`** y **`Explorar Ecosistema IA`** integrados en la barra superior y portada de `index.html` sin alterar los textos aprobados.
  - Nueva página `ecosistema.html` + `ecosistema.css` + `ecosistema.js` aplicando dirección de arte editorial/técnica (`Syne` + `Instrument Serif` + `JetBrains Mono`), núcleo holográfico guiado por scroll en 4 capítulos, simulador asimétrico por giro comercial con calculadora oficial de volumen/planes en vivo y conexión directa con Maylo + CRM de Némesis (`origen: "Chat Ecosistema IA"`).

---

## 7. Puente CRM hacia Google Drive y Próximos Pasos en Némesis

- **Hoja oficial creada en Google Drive (`landing page` -> `CRM Landing Page`):**
  - **ID:** `13d35jU4ONIFnqE3cux5NVSxPlFrHOXiPMF3u1PldYIw`
  - **Enlace directo:** `https://docs.google.com/spreadsheets/d/13d35jU4ONIFnqE3cux5NVSxPlFrHOXiPMF3u1PldYIw/edit`
- **Puente listo en `agente-maylo-backend.gs` y `script.js` (`v2.6`):**
  - Cada visitante que interactúa con **Maylo** o envía el **formulario inferior** queda creado automáticamente como usuario (por `ID Sesion` / teléfono sin duplicar filas) con sus datos (`Dueño`, `Nombre`, `Teléfono/WhatsApp`, `Correo`, `Ciudad`, `Nicho`, `Estado`) más su **conversación completa** (texto legible y JSON estructurado con horas).
  - **URL activa del puente Apps Script (`geminiProxyUrl`):** `https://script.google.com/macros/s/AKfycbyW3b4Ymb7cyT6-PwBme1zBkm07rPQD8088SSPQ95zqumaSMrd8l8m6Sd8P0HDU20vN/exec`
- **Pestaña en Némesis 2 completada:** botón **`Landing Page`** (exclusivo de Administrador) conectado directamente al puente y a `CRM Landing Page` para ver usuarios creados y todas sus interacciones con Maylo.

---

## 8. DANTE — Superagente / Inteligencia Suprema del Ecosistema (28 nov 2026)

- **Decisión del dueño:** la androide se llama **siempre Dante**. Es el **mismo agente en todas las creaciones** (Landing, Ecosistema, Némesis CRM y futuras herramientas) para formar **un solo superagente**.
- **Relación con Maylo:** Maylo (LOGYX Studio) sigue siendo el agente conversacional de WhatsApp/chat; **Dante se comunica con Maylo y lo orquesta** (no lo reemplaza).
- **Perfil compartido:** `assets/dante-perfil.json` (copia espejo en `d:\IA\mailo\DANTE_PERFIL.json`).
- **Hero del Ecosistema (`ecosistema.html`):** reemplaza el video de Maylo por `assets/ia-suprema.mp4` (12 s, 1280x720, fondo verde).
  - Chroma key en `<canvas>` (`ecosistema.js` sección 5) que conserva los tonos cian/azul/dorado; si el navegador bloquea el canvas (archivo suelto `file://`) usa el filtro SVG de respaldo.
  - **No se repite:** termina sentada en flor de loto y se queda así; solo reinicia al refrescar la página.
  - Mientras «esculpe», van apareciendo **esferas (una por herramienta)** que orbitan y son accesos directos (Némesis CRM, Repo #02, Repo #03 y Maylo IA).
    - En la etapa de loto nacen los **aros de luz** que circulan, y aparece la placa **DANTE · INTELIGENCIA SUPREMA**.
- **Estado actual de publicación:** versión `Checkpoint 11 / Ajuste 3.0` (`v=2.8`) **publicada en GitHub Pages** (`https://androitecni-cmd.github.io/conectando-ia/ecosistema.html`).

---

## 9. Ajuste 3.0 y Checkpoints 10–11 — Fluidez de Dante, Maylo Módulo 02 y Demo Local de Social Link (1–3 dic 2026 · Publicado)

- **Respaldos locales:** `checkpoints/checkpoint-10/` y `checkpoints/checkpoint-11/`.
- **Optimización de rendimiento en `ecosistema.css` y `ecosistema.js` (`?v=2.8`):** se mantuvo el video oficial `assets/ia-suprema.mp4` sin cambiarlo por imagen fija, eliminando el lag y el bloqueo de selección sobre las esferas de Dante:
  - El bucle `<canvas>` corre a `420px` (~30 FPS durante el video), se detiene al llegar al cuadro final y releva al video por la imagen transparente pre-recortada `assets/dante-loto.png` (0% de consumo mientras giran los aros).
  - Aros de luz reescritos en 2D acelerado por GPU, pausa de la órbita únicamente cuando el cursor (o foco) está sobre alguno de los 3 íconos (**Némesis CRM**, **Maylo IA** o **Social Link**), etiquetas siempre visibles, `pointer-events: none` en las tarjetas flotantes y en el contenedor invisible del chat flotante de Maylo (`.maylo-widget`) para que nunca intercepten clics, e íconos optimizados `192×192` (`assets/icon-*.png`).
- **Centro de Descargas del Ecosistema (`ecosistema.js` + `assets/logo-social-link.png`):**
  - **Módulo 02 (`maylo-ia`):** Ficha técnica de **Maylo IA** con especificaciones de sus 3 modelos en cascada y botón **`Solicitar Demo de 24 Horas`**.
  - **Módulo 03 (`social-link`):** Demo interactiva **100% local y aislada** en `demos/social-link-demo/` y `descargas/Social_Link_Demo.zip` (`311 KB`), con datos ficticios de prueba guardados solo en `localStorage`, alarma sonora de prueba funcional (`8:00 AM / -24h`), sin nube/red ni botón de compartir, y opciones de CRM / Google Drive / CSV **visibles pero deshabilitadas**.
- **Cómo agregar una herramienta nueva:** añadir un objeto a `APLICATIVOS_ECOSISTEMA` en `ecosistema.js`; su esfera aparece sola en la órbita de Dante.

---

## 10. Checkpoint 12 y Ajuste 3.2 — Transiciones, Fluidez de Video y Vista Previa del Ecosistema (16 dic 2026 · Solo local)

- **Respaldo reversible creado antes de editar:** `checkpoints/checkpoint-12/` (copia exacta de los archivos HTML, CSS, JS y documentación previos a esta edición).
  - Para revertir en un paso si algún ajuste visual no agrada: copiar los archivos de `checkpoints/checkpoint-12/` sobre la raíz de `d:\IA\Landing page`.
- **Estado de publicación:** aplicado **únicamente en local** (pendiente de revisión visual antes de subir a GitHub Pages).
- **Cambios incluidos (`index.html`, `styles.css?v=3.1`, `script.js?v=3.0`, `fondo-flujo.js?v=2.3`, `ecosistema.html`):**
  1. **Transición suave entre Portada y Ecosistema IA:** cortina `.page-transition-veil` en `script.js` y `styles.css` para enlaces internos entre `index.html` y `ecosistema.html` (conservando anclas como `#descargas-ecosistema` o `#agendar`, limpiándose en `pageshow` y respetando `prefers-reduced-motion`).
  2. **Activación inteligente y rendimiento de video (`#mayloHeroVideo` + `fondo-flujo.js`):**
     - `#mayloHeroVideo` inicia sin `autoplay` (`preload="metadata"`) para no competir en la carga inicial con el video de portada y se enciende (`.stage-awake`) con su rutina justo cuando la Sección 2 entra en pantalla (`IntersectionObserver`, pausando animaciones fuera de vista con `.stage-offscreen`).
     - `fondo-flujo.js` limita su canvas a ~20 FPS mientras un `<video controls>` principal está en reproducción, se pausa cuando la pestaña queda oculta (`document.hidden`) y dibuja un cuadro estático bajo `prefers-reduced-motion`.
  3. **Coreografía de transiciones y coherencia visual en portada (`styles.css?v=3.1`):**
     - Entrada encontrada en **Problema vs. Solución** (`.reveal-left` / `.reveal-right` en escritorio) y escala suave (`.reveal-scale`) en bloques clave, manteniendo `100%` propiedades GPU (`transform`/`opacity`).
     - Separadores luminosos sutiles entre secciones (`.section::before`), clase `.navbar.scrolled`, y armonización tipográfica con `JetBrains Mono` en etiquetas y numeradores (`section-eyebrow`, `spotlight-tag`, `compare-badge`, `media-tag`, `cap-icon`, `pillar-num`).
     - Grilla editorial simétrica de 6 columnas para los **5 Pilares** (`.pillars-grid`: 3 arriba + 2 abajo llenando el ancho completo).
     - Apertura más orgánica del chat flotante de **Maylo** (`.maylo-panel`) y pulso de foco (`.focus-pulse`) al navegar hacia `#agendar`.
  4. **Nueva Vista Previa del Ecosistema (`#ecosistema-preview` en `index.html`):** franja visual puente entre Pilares y Agendar con **Dante** (`assets/dante-loto.png`) y enlaces directos a **Némesis 2 CRM**, **Maylo IA 24/7** y **Social Link** hacia `ecosistema.html#descargas-ecosistema`.
  5. **Corrección menor de texto autorizada:** reemplazo de la coma suelta al cierre del titular principal `<h1>` (`"que manejas,"` → `"que manejas."`), manteniendo intactos todos los demás textos aprobados.

---

## 11. Checkpoint 13 y Ajuste 3.3 — Flujo «Versión Completa» en Maylo + Visual Cut Demo Local (16 dic 2026 · Solo local)

- **Respaldo reversible previo:** `checkpoints/checkpoint-13/` (incluye `index.html`, `styles.css`, `script.js`, `ecosistema.html`, `ecosistema.js`, `assets/dante-perfil.json`, `DOCUMENTACION.md` y `ESTADO_ECOSISTEMA_DANTE.md`).
- **Estado de publicación:** aplicado **únicamente en local** (pendiente de revisión antes de publicar).
- **1. Respuesta de Maylo para «Versión completa» (`script.js?v=3.1` + `ecosistema.js?v=2.9`):**
  - Al pulsar el botón **`Versión completa ↗`** desde **Némesis 2 CRM**, **Social Link** o **Visual Cut** en `ecosistema.html`, `window.abrirMayloConPrompt(prompt, respuestaDirecta)` responde de inmediato sin pasar tarifas de Maylo ni inventar precios:
    > *"¡Excelente! Puedes conseguir la versión completa de [aplicativo]. Déjanos tus datos (tu nombre, negocio y número de WhatsApp) aquí mismo y un asesor se comunicará contigo para poder cotizarte mejor."*
  - El prompt maestro (sección `F`) y el motor local de respaldo también quedan alineados para responder en la misma línea si el visitante pregunta abiertamente en el chat por la versión completa de **Némesis 2 CRM**, **Visual Cut** o **Social Link**.
- **2. Integración completa de Visual Cut (Módulo 04 + 4.ª esfera en Dante + portada):**
  - Logo oficial copiado a `assets/logo-visual-cut.png` e ícono liviano `192×192` generado en `assets/icon-visual-cut.png`.
  - Agregado como **Módulo 04 (`visual-cut`)** en `ecosistema.js`, 4.ª esfera en la órbita de **Dante**, herramienta registrada en `assets/dante-perfil.json` (con copias sincronizadas en `d:\IA\mailo\DANTE_PERFIL.json` y `d:\IA\mailo\Némesis 2\dante-perfil.json`) y 4.ª tarjeta en `#ecosistema-preview` de `index.html` (grilla simétrica 2×2).
  - **Demo 100% local y sanitizada de Visual Cut:** compilada desde copia aislada en `demos/visual-cut-demo/` y empaquetada en `descargas/Visual_Cut_Demo.zip` (`234 KB`), compatible tanto en servidor web como por doble clic (`Abrir_Visual_Cut_Demo.bat` / `index.html`):
    - Entra directo sin pantalla de login y sin credenciales privadas ni modelos locales/pesados.
    - Bloquea con aviso de Versión Demo las funciones de **Guardar proyecto (`.json`)**, **Exportar video / subtítulos SRT** y **Abrir cualquier archivo desde Google Drive** (tanto en el menú Abrir como en la barra lateral).

---

## 12. Checkpoint 14 y Ajuste 3.4 — Enlaces a Maylo Live Demo, Enfoque Integral de Conectando IA y Cápsula «Socios Comerciales» (16 dic 2026 · Solo local)

- **Respaldo reversible previo:** `checkpoints/checkpoint-14/` (`index.html`, `styles.css`, `script.js`, `ecosistema.html`, `ecosistema.js`, `assets/dante-perfil.json`, `DOCUMENTACION.md` y `ESTADO_ECOSISTEMA_DANTE.md`).
- **Estado de publicación:** aplicado **únicamente en local** (pendiente de revisión antes de publicar).
- **1. Accesos directos a la demo en vivo de Maylo (`https://maylo.logyxco.com/demo/`):**
  - Portada (`index.html`): *Probar a Maylo en vivo* (`#openMayloFromSpotlight`) ahora enlaza directo en pestaña nueva (mientras `#openMayloFromSection` conserva el chat flotante local).
  - Ecosistema (`ecosistema.html` + `ecosistema.js`): *Solicitar Demo de 24 Horas ↗* (`#btnAppDemo24h`), *Consultar arquitectura con Maylo ↗* (`#btnAppMayloArch`), *Simular esta arquitectura en vivo con Maylo ↗* (`#btnSimularSector`) e *Iniciar diagnóstico en vivo con Maylo ↗* (`#btnDiagnosticoMaylo`) abren directo `https://maylo.logyxco.com/demo/`.
  - Se conserva intacto el flujo **Versión completa ↗** en **Némesis 2 CRM**, **Social Link** y **Visual Cut**.
- **2. Nueva cápsula y sección «Socios comerciales» en portada (`index.html` + `styles.css?v=3.3`):**
  - En la barra superior se reemplazó *Demostración* por la cápsula `.nav-partners-pill` (**Socios comerciales**), dejando intactos *Ecosistema IA ↗* y *Distribuye con nosotros*.
  - Creada la sección `#socios-comerciales` antes de `#agendar` con tarjeta inicial de **LOGYX Studio**, espacio preparado para nuevos aliados comerciales y acceso de postulación hacia `#agendar`.
- **3. Renovación integral de textos y conocimiento del agente (`ecosistema.html`, `ecosistema.js`, `index.html`, `script.js?v=3.2`, `assets/dante-perfil.json`):**
  - Sin alterar el Hero ni la Sección 2 de **Maylo** ni sus videos, se renovaron los textos del Ecosistema y secciones redundantes de la portada para reflejar la identidad completa de **Conectando IA**: empresa de desarrollo de programas e integraciones con IA aplicados al mercadeo, empresas y soluciones cotidianas del día a día (como **Social Link** para familia y medicamentos), manteniendo a **Maylo IA** como producto estrella bajo **Dante**.
  - Actualizado `construirPromptMaestro()` y el respaldo offline en `script.js` + `assets/dante-perfil.json` (y sus espejos en `d:\IA\mailo\`) para que el agente comunique e impulse también desarrollos con IA a medida.

---

## 13. Módulo 05 «Urban · Administración de Conjuntos» + Publicación en Vivo (17 dic 2026 · Publicado en GitHub Pages)

- **Estado de publicación:** **Publicado en GitHub Pages** (`conectando-ia`, commit `13b1625` para el ecosistema completo y repositorio independiente `androitecni-cmd/urban-demo` en rama `gh-pages` para la aplicación Urban).
- **URLs en vivo verificadas:**
  - **Portada Conectando IA:** `https://androitecni-cmd.github.io/conectando-ia/`
  - **Ecosistema IA (5 esferas en órbita con Dante):** `https://androitecni-cmd.github.io/conectando-ia/ecosistema.html`
  - **Acceso directo preseleccionando Urban:** `https://androitecni-cmd.github.io/conectando-ia/ecosistema.html?app=urban#descargas-ecosistema`
  - **Demo en vivo Urban (web y celular):** `https://androitecni-cmd.github.io/urban-demo/`
- **Proyecto fuente independiente de Urban:** `d:\IA\crm-urban\` (React 18 + TypeScript + Vite + Tailwind CSS + configuración Firebase Multi-Tenant + soporte instalable en celular).
- **Integración en el Ecosistema de Dante (`d:\IA\Landing page`):**
  1. Ícono oficial generado en `assets/icon-urban.png` (`192×192` desde el logo oficial de Drive) y paquete descargable copiado a `descargas/Urban_Demo_Web.zip` (`676 KB` / `692.568` bytes).
  2. Agregado como **Módulo 05 (`urban`)** en `ecosistema.js?v=2.11` con textos cotidianos accesibles, 5.ª esfera `"Urban"` en la órbita de **Dante**, soporte de apertura inicial mediante parámetro `?app=<id>`, botón principal **`Abrir Demo en Vivo ↗`** hacia `https://androitecni-cmd.github.io/urban-demo/`, descarga `.zip` y flujo **`Versión completa ↗`** enlazado a **Maylo**.
  3. Actualizados `ecosistema.html`, `index.html` (tarjeta destacada **Urban · Conjuntos Residenciales** en `#ecosistema-preview`), `styles.css?v=3.4` (`.eco-bridge-mod-featured`), `assets/dante-perfil.json` y `ESTADO_ECOSISTEMA_DANTE.md` reflejando **Dante + 5 Aplicativos**.
