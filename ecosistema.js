// =========================================================
// MOTOR INTERACTIVO DEL ECOSISTEMA CONECTANDO IA (60 FPS)
// 1. Escena técnica que responde al scroll (4 capítulos)
// 2. Matriz interactiva por giro comercial + calculadora oficial
// 3. Disparo directo hacia Maylo en vivo + CRM Landing Page (Némesis)
// =========================================================

const MAYLO_DEMO_URL = "https://maylo.logyxco.com/demo/";

document.addEventListener("DOMContentLoaded", () => {
  // 1. DATOS DE LAS 4 FASES DEL NÚCLEO GUIADO POR SCROLL
  const FASES_NUCLEO = [
    {
      badge: "FASE 01 // MERCADEO & MAYLO IA 24/7",
      rotOuter: 0,
      rotInner: 0,
      color: "#00e5ff",
      activeNode: "nodeFase1",
      logs: [
        { ts: "00.12s", msg: "Prospección omnicanal + pauta optimizada con Meta CAPI", status: "ACTIVO" },
        { ts: "00.41s", msg: "Maylo IA (LOGYX Studio) atiende voz, fotos y Drive en WhatsApp", status: "24/7 OK" },
        { ts: "00.92s", msg: "Verificación bancaria real y agenda automática sin cruces", status: "BLINDADO" }
      ]
    },
    {
      badge: "FASE 02 // GESTIÓN COMERCIAL · NÉMESIS 2 CRM",
      rotOuter: 90,
      rotInner: -75,
      color: "#38bdf8",
      activeNode: "nodeFase2",
      logs: [
        { ts: "00.28s", msg: "Clasificación automática de prospectos por estado y nicho", status: "EMBUDO" },
        { ts: "00.64s", msg: "Historial de conversaciones e interacción comercial en vivo", status: "TRAZADO" },
        { ts: "01.05s", msg: "Acceso multiusuario con marcación ágil y respaldo en nube", status: "LISTO" }
      ]
    },
    {
      badge: "FASE 03 // VIDA COTIDIANA · SOCIAL LINK",
      rotOuter: 180,
      rotInner: -150,
      color: "#10b981",
      activeNode: "nodeFase3",
      logs: [
        { ts: "00.35s", msg: "Perfiles familiares y responsables con turnos cada 15 días", status: "ORGANIZADO" },
        { ts: "00.78s", msg: "Control diario de medicamentos, tomas y recordatorios clave", status: "CUIDADO" },
        { ts: "08:00AM", msg: "Alarmas sonoras persistentes (-24h y día exacto) en uso diario", status: "EN VIVO" }
      ]
    },
    {
      badge: "FASE 04 // VISUAL CUT & DESARROLLO A MEDIDA",
      rotOuter: 270,
      rotInner: -225,
      color: "#a855f7",
      activeNode: "nodeFase4",
      logs: [
        { ts: "00.30s", msg: "Visual Cut: timeline multicapa, cursor rojo y formatos YouTube/TikTok", status: "CREANDO" },
        { ts: "00.74s", msg: "Diseño de integraciones IA para automatizar cualquier situación", status: "A MEDIDA" },
        { ts: "NÚCLEO", msg: "Dante coordina ventas, CRM, contenido y soluciones cotidianas", status: "UNIFICADO" }
      ]
    }
  ];

  const chapters = Array.from(document.querySelectorAll(".eco-chapter"));
  const phaseBadge = document.getElementById("ecoPhaseBadge");
  const ringOuter = document.getElementById("ecoRingOuter");
  const ringInner = document.getElementById("ecoRingInner");
  const corePulse = document.getElementById("ecoCorePulse");
  const consoleLines = document.getElementById("ecoConsoleLines");

  let faseActual = -1;

  function activarFase(idx) {
    if (idx === faseActual || !FASES_NUCLEO[idx]) return;
    faseActual = idx;
    const f = FASES_NUCLEO[idx];

    chapters.forEach((ch, i) => ch.classList.toggle("is-active", i === idx));

    if (phaseBadge) phaseBadge.textContent = f.badge;
    if (ringOuter) {
      ringOuter.style.transform = `rotate(${f.rotOuter}deg)`;
      ringOuter.setAttribute("stroke", f.color);
    }
    if (ringInner) {
      ringInner.style.transform = `rotate(${f.rotInner}deg)`;
    }
    if (corePulse) {
      corePulse.setAttribute("fill", f.color);
    }

    document.querySelectorAll(".eco-node-group").forEach((g) => {
      g.classList.toggle("active", g.id === f.activeNode);
    });

    if (consoleLines) {
      consoleLines.innerHTML = f.logs
        .map(
          (l) =>
            `<div class="eco-log-line"><span class="ts">[${l.ts}]</span><span>${l.msg}</span><span class="ok">● ${l.status}</span></div>`
        )
        .join("");
    }
  }

  activarFase(0);

  if ("IntersectionObserver" in window && chapters.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.phase || 0);
            activarFase(idx);
          }
        });
      },
      { rootMargin: "-28% 0px -42% 0px", threshold: 0.05 }
    );
    chapters.forEach((ch) => obs.observe(ch));
  }

  // Click directo sobre cualquier capítulo también activa la fase
  chapters.forEach((ch) => {
    ch.addEventListener("click", () => activarFase(Number(ch.dataset.phase || 0)));
  });

  // 2. MATRIZ INTERACTIVA DE SECTORES + CALCULADORA DE CAPACIDAD
  const SECTORES = {
    retail: {
      eyebrow: "ESCENARIO 01 // COMERCIO, TIENDAS & STOCK FÍSICO",
      titulo: "Tiendas, Repuestos, Moda y Tecnología",
      flujo:
        "Maylo IA atiende audios o fotos en WhatsApp, consulta stock en Google Drive, valida transferencias reales antes de despachar y registra cada cliente y seguimiento dentro de Némesis 2 CRM.",
      modulos: [
        "Maylo IA 24/7",
        "Catálogo Google Drive",
        "Verificación Bancaria",
        "Némesis 2 CRM"
      ],
      convSugeridas: 25
    },
    servicios: {
      eyebrow: "ESCENARIO 02 // CLÍNICAS, SERVICIOS & AGENDA 24/7",
      titulo: "Consultorios, Estética, Talleres y Asesorías",
      flujo:
        "Califica la necesidad del paciente o cliente en lenguaje natural, muestra horarios libres en botones conectados a Google Calendar, confirma citas sin cruces y organiza el seguimiento diario.",
      modulos: [
        "Agendamiento Calendar",
        "Maylo IA Multimodal",
        "Verificación de Anticipos",
        "Blindaje Legal Incluido"
      ],
      convSugeridas: 18
    },
    distribucion: {
      eyebrow: "ESCENARIO 03 // DISTRIBUCIÓN, MARCAS & CONTENIDO",
      titulo: "Fabricantes, Importadores y Promoción de Productos",
      flujo:
        "Combinamos fuerza comercial presencial en calle y eventos con automatización IA 24/7 para pedidos mayoristas, seguimiento en Némesis CRM y creación ágil de anuncios con Visual Cut.",
      modulos: [
        "Fuerza Comercial en Calle",
        "Visual Cut (Video IA)",
        "Maylo IA + Meta CAPI",
        "Némesis 2 CRM"
      ],
      convSugeridas: 40
    },
    multisede: {
      eyebrow: "ESCENARIO 04 // DÍA A DÍA, FAMILIAS & SOFTWARE A MEDIDA",
      titulo: "Soluciones Cotidianas y Sistemas Personalizados",
      flujo:
        "Llevamos la IA más allá de las ventas: integramos aplicativos cotidianos como Social Link (turnos familiares, cuidado y medicamentos) y desarrollamos software a medida para automatizar cualquier rutina.",
      modulos: [
        "Social Link (Familia & Salud)",
        "Desarrollo IA a Medida",
        "Alertas & Flujos Diarios",
        "Orquestación Dante"
      ],
      convSugeridas: 15
    }
  };

  let sectorActivo = "retail";

  const bpEyebrow = document.getElementById("bpEyebrow");
  const bpTitle = document.getElementById("bpTitle");
  const bpFlow = document.getElementById("bpFlow");
  const bpModules = document.getElementById("bpModules");
  const convSlider = document.getElementById("ecoConvSlider");
  const convLabel = document.getElementById("ecoConvValue");
  const respMesEl = document.getElementById("ecoRespMes");
  const planIdealEl = document.getElementById("ecoPlanIdeal");

  function calcularPlanOficial(convDiarias) {
    const respuestasMes = convDiarias * 6 * 30;
    let plan = "Esencial · $280.000/mes";
    if (respuestasMes > 25000) {
      plan = "Particular · A medida";
    } else if (respuestasMes >= 18600) {
      plan = "Pro · $980.000/mes";
    } else if (respuestasMes >= 8100) {
      plan = "Crecimiento · $525.000/mes";
    } else if (respuestasMes >= 4200) {
      plan = "Impulso · $390.000/mes";
    }
    return {
      respuestasTexto: respuestasMes.toLocaleString("es-CO") + " resp/mes",
      planTexto: plan
    };
  }

  function actualizarCalculadora() {
    if (!convSlider) return;
    const conv = Number(convSlider.value || 20);
    if (convLabel) convLabel.textContent = `${conv} chats / día`;
    const { respuestasTexto, planTexto } = calcularPlanOficial(conv);
    if (respMesEl) respMesEl.textContent = respuestasTexto;
    if (planIdealEl) planIdealEl.textContent = planTexto;
  }

  function seleccionarSector(key) {
    const s = SECTORES[key];
    if (!s) return;
    sectorActivo = key;

    document.querySelectorAll(".eco-sector-row").forEach((row) => {
      row.classList.toggle("is-selected", row.dataset.sector === key);
    });

    if (bpEyebrow) bpEyebrow.textContent = s.eyebrow;
    if (bpTitle) bpTitle.textContent = s.titulo;
    if (bpFlow) bpFlow.textContent = s.flujo;
    if (bpModules) {
      bpModules.innerHTML = s.modulos.map((m) => `<span class="eco-bp-chip">${m}</span>`).join("");
    }
    if (convSlider) {
      convSlider.value = String(s.convSugeridas);
      actualizarCalculadora();
    }
  }

  document.querySelectorAll(".eco-sector-row").forEach((row) => {
    row.addEventListener("click", () => seleccionarSector(row.dataset.sector));
    row.addEventListener("mouseenter", () => seleccionarSector(row.dataset.sector));
  });

  if (convSlider) {
    convSlider.addEventListener("input", actualizarCalculadora);
    actualizarCalculadora();
  }

  document.querySelectorAll("[data-open-maylo-eco]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const msg = btn.getAttribute("data-open-maylo-eco") || "";
      if (typeof window.abrirMayloConPrompt === "function") {
        window.abrirMayloConPrompt(msg);
      }
    });
  });

  // Repetición al pasar el cursor por Maylo holográfico en portada
  const ecoMayloVideo = document.getElementById("ecoMayloVideo");
  if (ecoMayloVideo) {
    ecoMayloVideo.loop = false;
    const replay = () => {
      if (!ecoMayloVideo.paused && !ecoMayloVideo.ended) return;
      ecoMayloVideo.currentTime = 0;
      ecoMayloVideo.play().catch(() => {});
    };
    ecoMayloVideo.addEventListener("mouseenter", replay);
    ecoMayloVideo.addEventListener("click", replay);
  }
});


// =========================================================
// 4. CATÁLOGO ESCALABLE DE APLICATIVOS & DEMOS DESCARGABLES
// Para agregar un nuevo repositorio o conectarle su video propio:
// basta con añadir un objeto a APLICATIVOS_ECOSISTEMA o asignar `videoSrc: "assets/mi-video.mp4"`.
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  const APLICATIVOS_ECOSISTEMA = [
    {
      id: "nemesis-crm",
      indice: "01",
      nombre: "Némesis 2 · CRM Comercial",
      categoria: "Gestión de prospectos, embudo por nichos y seguimiento diario",
      disponible: true,
      estadoTexto: "DEMO DISPONIBLE",
      version: "EDICIÓN DEMO · ZIP 1.2 MB · WINDOWS / WEB",
      // Cuando tengas listo el video del personaje de Némesis, pon aquí la ruta (ej: "assets/nemesis-animado.mp4")
      videoSrc: "",
      videoChromaVerde: false,
      logoSrc: "assets/icon-nemesis.png",
      etiquetaEscenario: "NÉMESIS CRM · DEMO INTERACTIVA LISTA PARA DESCARGAR",
      descripcion:
        "Sistema ágil de control comercial y seguimiento de clientes por estados y nichos. Descarga la versión demostrativa con 20 negocios ficticios precargados, 5 temas visuales dinámicos y entorno 100% desconectado listo para abrir en tu computador sin instalar nada.",
      especificaciones: [
        "20 Clientes Ficticios Incluidos",
        "5 Temas Visuales en Vivo",
        "100% Aislado y Sin Instalación",
        "Doble Clic y Listo (.zip)"
      ],
      zipUrl: "descargas/Nemesis_2_Demo.zip",
      zipNombre: "Nemesis_2_Demo.zip",
      previewUrl: "demos/nemesis-2-demo/index.html",
      notaPie:
        "Descomprime el archivo ZIP y abre 'Abrir_Nemesis_Demo.bat' o 'index.html'. Las integraciones en vivo se activan en la versión completa.",
      promptMaylo:
        "Hola Maylo, acabo de ver la Demo de Némesis 2 CRM en el Ecosistema y quiero conocer cómo adquirir o implementar la versión completa para mi negocio.",
      respuestaDirectaMaylo:
        "¡Excelente! Puedes conseguir la versión completa de <strong>Némesis 2 CRM</strong>. Déjanos tus datos (tu nombre, negocio y número de WhatsApp) aquí mismo y un asesor se comunicará contigo para poder cotizarte mejor."
    },
    {
      id: "maylo-ia",
      indice: "02",
      nombre: "Maylo IA · Empleado Digital 24/7",
      categoria: "Atención multimodal en tu WhatsApp Business + opción demo de 24 horas",
      disponible: true,
      estadoTexto: "DEMO 24H",
      version: "PRESENTACIÓN TÉCNICA · WHATSAPP BUSINESS · 3 MODELOS IA",
      videoSrc: "",
      videoChromaVerde: false,
      logoSrc: "assets/icon-maylo.png",
      etiquetaEscenario: "MAYLO IA · CASCADA MULTIMODAL 24/7 + DEMO 24 HORAS",
      descripcion:
        "Asistente comercial de lenguaje natural (desarrollado por LOGYX Studio y distribuido por Conectando IA) conectado a tu mismo número de WhatsApp Business sin perder tu app ni tus estados. Comprende texto, notas de voz y fotografías, consulta tu catálogo en Google Drive, verifica pagos bancarios reales contra fraudes y agenda citas con respaldo automático de 3 modelos IA.",
      especificaciones: [
        "3 Modelos IA en Cascada",
        "Voz, Fotos y Catálogo Drive",
        "Verificación Bancaria Real",
        "Opción Demo de 24 Horas",
        "2 Meses de Adecuación Incluidos"
      ],
      tipoCta: "maylo-demo",
      landingUrl: "https://androitecni-cmd.github.io/maylo-ia/",
      landingLabel: "Ver Página Oficial de Maylo IA",
      zipUrl: "",
      zipNombre: "",
      previewUrl: "",
      notaPie:
        "Instalación con 2 meses de adecuación incluidos (en 2 pagos) y opción de experiencia demo de 24 horas en tu operación. Sin cláusulas de permanencia.",
      promptDemo24h:
        "Hola Maylo, vengo desde tu presentación técnica en el Ecosistema IA y quiero solicitar el despliegue de la demo de 24 horas para probarlo en mi negocio.",
      promptMaylo:
        "Hola Maylo, estoy viendo tu ficha técnica en el Ecosistema IA y quiero simular la arquitectura para mi negocio."
    },
    {
      id: "social-link",
      indice: "03",
      nombre: "Social Link · Organización Familiar y Alertas",
      categoria: "Control de tareas por perfiles, turnos quincenales y alarmas persistentes",
      disponible: true,
      estadoTexto: "DEMO DISPONIBLE",
      version: "EDICIÓN DEMO LOCAL · ZIP 311 KB · 100% SIN CONEXIÓN",
      videoSrc: "",
      videoChromaVerde: false,
      logoSrc: "assets/icon-social-link.png",
      etiquetaEscenario: "SOCIAL LINK · DEMO LOCAL CON DATOS DE PRUEBA",
      descripcion:
        "Aplicativo de coordinación familiar y cuidado compartido organizado por perfiles, responsables y turnos rotativos cada 15 días, con alertas sonoras persistentes (24 horas antes y el mismo día a las 8:00 AM). Descarga o prueba en el navegador esta versión demo con datos ficticios operando 100% en local, sin conexión a CRM ni sincronización externa.",
      especificaciones: [
        "Datos de Prueba Precargados",
        "100% Local (Sin CRM ni Nube)",
        "Alarmas 8:00 AM / -24h",
        "Turnos cada 15 Días",
        "Privacidad Total · Sin Compartir"
      ],
      zipUrl: "descargas/Social_Link_Demo.zip",
      zipNombre: "Social_Link_Demo.zip",
      previewUrl: "demos/social-link-demo/index.html",
      notaPie:
        "Descomprime el ZIP y abre 'Abrir_Social_Link_Demo.bat' o 'index.html'. Funciona exclusivamente en local; las opciones de sincronizar con CRM / Google Drive se muestran deshabilitadas en esta demo y se activan en la versión completa.",
      promptMaylo:
        "Hola Maylo, probé la Demo local de Social Link en el Ecosistema y quiero conocer cómo adquirir la versión completa con sincronización en la nube y CRM en Google Drive.",
      respuestaDirectaMaylo:
        "¡Excelente! Puedes conseguir la versión completa de <strong>Social Link</strong> con sincronización en la nube y CRM. Déjanos tus datos (tu nombre y número de WhatsApp) aquí mismo y un asesor se comunicará contigo para poder cotizarte mejor."
    },
    {
      id: "visual-cut",
      indice: "04",
      nombre: "Visual Cut · Editor de Video Inteligente",
      categoria: "Edición multicapa, transiciones en cursor rojo y formatos YouTube / TikTok",
      disponible: true,
      estadoTexto: "DEMO DISPONIBLE",
      version: "EDICIÓN DEMO LOCAL · ZIP 234 KB · WINDOWS / WEB",
      videoSrc: "",
      videoChromaVerde: false,
      logoSrc: "assets/icon-visual-cut.png",
      etiquetaEscenario: "VISUAL CUT · EDITOR DEMO CON GUARDADO Y DRIVE BLOQUEADOS",
      descripcion:
        "Editor de video de alta precisión para montar clips en timeline multicapa, aplicar transiciones guiadas por cursor rojo y ajustar formatos YouTube (16:9 Full HD) y TikTok (9:16 Vertical). Prueba la demo interactiva 100% local importando tus archivos; las funciones de guardar proyecto, exportar video/SRT y abrir archivos desde Google Drive están reservadas para la versión completa.",
      especificaciones: [
        "Transiciones en Cursor Rojo",
        "Formatos YouTube y TikTok",
        "Timeline Multicapa en Vivo",
        "Demo Sin Guardar ni Drive"
      ],
      tipoCta: "web-demo",
      landingUrl: "https://androitecni-cmd.github.io/visual-cut/",
      landingLabel: "Ver Página Oficial de Visual Cut",
      zipUrl: "descargas/Visual_Cut_Demo.zip",
      zipNombre: "Visual_Cut_Demo.zip",
      previewUrl: "demos/visual-cut-demo/index.html",
      notaPie:
        "Visita la página oficial de Visual Cut, prueba el editor interactivo en el navegador o descarga el archivo ZIP para abrirlo en tu computador.",
      promptMaylo:
        "Hola Maylo, probé la Demo de Visual Cut en el Ecosistema y quiero adquirir la versión completa.",
      respuestaDirectaMaylo:
        "¡Excelente! Puedes conseguir la versión completa de <strong>Visual Cut</strong> con guardado de proyectos, exportación de video y conexión con Google Drive. Déjanos tus datos (tu nombre, negocio y número de WhatsApp) aquí mismo y un asesor se comunicará contigo para poder cotizarte mejor."
    },
    {
      id: "urban",
      indice: "05",
      nombre: "Urban · Administración de Conjuntos",
      categoria: "Control de torres, residentes, comunicados y solicitudes desde web y celular",
      disponible: true,
      estadoTexto: "DEMO EN VIVO",
      version: "WEB, CELULAR Y PÁGINA OFICIAL · ZIP 715 KB",
      videoSrc: "",
      videoChromaVerde: false,
      logoSrc: "assets/icon-urban.png",
      etiquetaEscenario: "URBAN · RESIDENT MANAGER SOFTWARE — DEMO EN LÍNEA",
      descripcion:
        "Aplicación diseñada para administrar conjuntos residenciales, edificios y copropiedades de forma fácil y ordenada. Visualiza el mapa de tus torres y apartamentos por colores, gestiona reservas de zonas comunes sin cruces, consulta la ficha de cada vivienda con vehículos y mascotas, envía comunicados con confirmación de lectura y atiende solicitudes (PQRS). Explora su página oficial, ábrela en línea o instálala en el celular.",
      especificaciones: [
        "Mapa Visual por Torres y Pisos",
        "Zonas Comunes y Reservas",
        "Ficha Completa de cada Apto",
        "Comunicados y PQRS en Vivo",
        "Web y App para el Celular",
        "4 Perfiles (Admin, Portería y Vecinos)"
      ],
      tipoCta: "web-demo",
      landingUrl: "https://androitecni-cmd.github.io/urban/",
      zipUrl: "descargas/Urban_Demo_Web.zip",
      zipNombre: "Urban_Demo_Web.zip",
      previewUrl: "https://androitecni-cmd.github.io/urban-demo/",
      notaPie:
        "Visita la página comercial oficial de Urban, abre la demo interactiva en línea con los 4 perfiles sin contraseña o descarga el archivo ZIP para tu computador.",
      promptMaylo:
        "Hola Maylo, probé la demo de Urban en el Ecosistema y quiero conocer cómo implementar la versión completa para administrar mi conjunto residencial.",
      respuestaDirectaMaylo:
        "¡Excelente! Puedes tener la versión completa de <strong>Urban — Resident Manager Software</strong> personalizada para tu conjunto o edificio. Déjanos tus datos (tu nombre, nombre del conjunto y número de WhatsApp) aquí mismo y un asesor se comunicará contigo para cotizarte mejor."
    }
  ];

  const rail = document.getElementById("ecoAppsRail");
  const mediaBox = document.getElementById("ecoAppMediaBox");
  const statusPill = document.getElementById("ecoAppStatusPill");
  const versionEl = document.getElementById("ecoAppVersion");
  const nameEl = document.getElementById("ecoAppName");
  const descEl = document.getElementById("ecoAppDesc");
  const specsEl = document.getElementById("ecoAppSpecs");
  const ctaRow = document.getElementById("ecoAppCtaRow");
  const footnoteEl = document.getElementById("ecoAppFootnote");

  if (!rail || !mediaBox) return;

  let appActivaId = null;
  let videoMount = null;

  // Renderizado único del riel izquierdo (cero reconstrucción de DOM al cambiar)
  rail.innerHTML = APLICATIVOS_ECOSISTEMA.map(
    (app) => `
    <button type="button" class="eco-app-tab" data-app-id="${app.id}" role="tab" aria-selected="false">
      <span class="eco-app-tab-idx">${app.indice}</span>
      <span>
        <span class="eco-app-tab-title">${app.nombre}</span>
        <span class="eco-app-tab-cat">${app.categoria}</span>
      </span>
      <span class="eco-app-tab-badge ${app.disponible ? "" : "soon"}">${app.estadoTexto}</span>
    </button>`
  ).join("");

  const railTabs = Array.from(rail.querySelectorAll(".eco-app-tab"));
  railTabs.forEach((btn) => {
    btn.addEventListener("click", () => seleccionarApp(btn.dataset.appId));
    btn.addEventListener("mouseenter", () => seleccionarApp(btn.dataset.appId));
  });

  // Pre-montaje único de las vistas previas (cero descarga/decodificación repetida de imágenes)
  mediaBox.innerHTML = APLICATIVOS_ECOSISTEMA.filter((a) => !a.videoSrc)
    .map(
      (app) => `
      <div class="eco-app-holo-preview is-hidden" data-preview-id="${app.id}">
        <div class="eco-app-holo-ring" aria-hidden="true"></div>
        <img src="${app.logoSrc}" alt="${app.nombre}" class="eco-app-holo-logo" decoding="async" />
        <span class="eco-app-video-slot-tag">${app.etiquetaEscenario}</span>
      </div>`
    )
    .join("");

  const preloadedPreviews = Array.from(mediaBox.querySelectorAll(".eco-app-holo-preview"));

  function seleccionarApp(id) {
    const app = APLICATIVOS_ECOSISTEMA.find((x) => x.id === id) || APLICATIVOS_ECOSISTEMA[0];
    if (app.id === appActivaId) return;
    appActivaId = app.id;

    railTabs.forEach((btn) => {
      const active = btn.dataset.appId === app.id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (videoMount) {
      videoMount.remove();
      videoMount = null;
    }

    if (app.videoSrc) {
      preloadedPreviews.forEach((el) => el.classList.add("is-hidden"));
      videoMount = document.createElement("video");
      videoMount.className = `eco-app-video ${app.videoChromaVerde ? "chroma-green" : ""}`;
      videoMount.src = app.videoSrc;
      videoMount.autoplay = true;
      videoMount.muted = true;
      videoMount.loop = true;
      videoMount.playsInline = true;
      videoMount.controls = true;
      mediaBox.appendChild(videoMount);
    } else {
      preloadedPreviews.forEach((el) => {
        el.classList.toggle("is-hidden", el.dataset.previewId !== app.id);
      });
    }

    statusPill.textContent = app.estadoTexto;
    statusPill.classList.toggle("soon", !app.disponible);
    versionEl.textContent = app.version;
    nameEl.textContent = app.nombre;
    descEl.textContent = app.descripcion;
    specsEl.innerHTML = app.especificaciones
      .map((s) => `<span class="eco-app-spec-chip">${s}</span>`)
      .join("");

    if (app.tipoCta === "maylo-demo") {
      if (app.landingUrl) {
        ctaRow.innerHTML = `
        <a href="${app.landingUrl}" target="_blank" rel="noopener noreferrer" class="eco-btn-download" id="btnAppOpenLanding">
          &#127760; ${app.landingLabel || "Ver Página Oficial de Maylo IA"} &#8599;
        </a>
        <a href="${MAYLO_DEMO_URL}" target="_blank" rel="noopener noreferrer" class="eco-btn-ghost" id="btnAppDemo24h">
          &#9889; Solicitar Demo de 24 Horas &#8599;
        </a>
        <a href="${MAYLO_DEMO_URL}" target="_blank" rel="noopener noreferrer" class="eco-btn-ghost" id="btnAppMayloArch">
          Consultar arquitectura con Maylo &#8599;
        </a>
        <a href="index.html#agendar" class="eco-btn-ghost">
          Agendar llamada consultiva
        </a>`;
      } else {
        ctaRow.innerHTML = `
        <a href="${MAYLO_DEMO_URL}" target="_blank" rel="noopener noreferrer" class="eco-btn-download" id="btnAppDemo24h">
          &#9889; Solicitar Demo de 24 Horas &#8599;
        </a>
        <a href="${MAYLO_DEMO_URL}" target="_blank" rel="noopener noreferrer" class="eco-btn-ghost" id="btnAppMayloArch">
          Consultar arquitectura con Maylo &#8599;
        </a>
        <a href="index.html#agendar" class="eco-btn-ghost">
          Agendar llamada consultiva
        </a>`;
      }
    } else if (app.tipoCta === "web-demo") {
      if (app.landingUrl) {
        const esDemoExterna = /^https?:\/\//i.test(app.previewUrl || "");
        const textoDemo = esDemoExterna ? "Probar Demo en Vivo" : "Vista rápida en navegador";
        ctaRow.innerHTML = `
        <a href="${app.landingUrl}" target="_blank" rel="noopener noreferrer" class="eco-btn-download" id="btnAppOpenLanding">
          &#127760; ${app.landingLabel || "Ver Página Oficial de Urban"} &#8599;
        </a>
        ${
          app.previewUrl
            ? `<a href="${app.previewUrl}" target="_blank" rel="noopener noreferrer" class="eco-btn-ghost" id="btnAppOpenLiveDemo">
                ${textoDemo} &#8599;
              </a>`
            : ""
        }
        <a href="${app.zipUrl}" download="${app.zipNombre}" class="eco-btn-ghost">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Descargar Demo (.zip)
        </a>
        <button type="button" class="eco-btn-ghost" id="btnAppMayloInfo">
          Versión completa &#8599;
        </button>`;
      } else {
        ctaRow.innerHTML = `
        <a href="${app.previewUrl}" target="_blank" rel="noopener noreferrer" class="eco-btn-download" id="btnAppOpenLiveDemo">
          &#128640; Abrir Demo en Vivo &#8599;
        </a>
        <a href="${app.zipUrl}" download="${app.zipNombre}" class="eco-btn-ghost">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Descargar Demo (.zip)
        </a>
        <button type="button" class="eco-btn-ghost" id="btnAppMayloInfo">
          Versión completa &#8599;
        </button>`;
      }
    } else if (app.disponible && app.zipUrl) {
      ctaRow.innerHTML = `
        <a href="${app.zipUrl}" download="${app.zipNombre}" class="eco-btn-download">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Descargar Demo (.zip)
        </a>
        ${
          app.previewUrl
            ? `<a href="${app.previewUrl}" target="_blank" rel="noopener" class="eco-btn-ghost">
                &#128065; Vista rápida en navegador &#8599;
              </a>`
            : ""
        }
        <button type="button" class="eco-btn-ghost" id="btnAppMayloInfo">
          Versión completa &#8599;
        </button>`;
    } else {
      ctaRow.innerHTML = `
        <button type="button" class="eco-btn-solid" id="btnAppMayloInfo">
          Notificarme o consultar con Maylo &#8599;
        </button>`;
    }

    const btnInfo = document.getElementById("btnAppMayloInfo");
    if (btnInfo) {
      btnInfo.addEventListener("click", () => {
        if (typeof window.abrirMayloConPrompt === "function") {
          window.abrirMayloConPrompt(app.promptMaylo, app.respuestaDirectaMaylo);
        }
      });
    }

    footnoteEl.textContent = app.notaPie;
  }

  // Compartido con el módulo de Dante (esferas del hero)
  window.__ecoApps = APLICATIVOS_ECOSISTEMA;
  window.__ecoSeleccionarApp = seleccionarApp;

  const appParam = new URLSearchParams(window.location.search).get("app");
  const initialApp = APLICATIVOS_ECOSISTEMA.find((a) => a.id === appParam) || APLICATIVOS_ECOSISTEMA[0];
  seleccionarApp(initialApp.id);
});


// =========================================================
// 5. DANTE — Inteligencia suprema del ecosistema (androide)
//   - Video 1280x720 con fondo verde -> recorte (chroma key) en canvas.
//   - Etapa final: sentada en flor de loto. NO se repite; solo reinicia al refrescar la página.
//   - Mientras "esculpe", van apareciendo esferas (cada una = una herramienta, con acceso directo).
//   - En la etapa de loto nacen los aros de luz que circulan.
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  const wrap = document.getElementById("danteWrap");
  const video = document.getElementById("danteVideo");
  const canvas = document.getElementById("danteCanvas");
  const orbit = document.getElementById("danteOrbit");
  if (!wrap || !video || !canvas || !orbit) return;

  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const T_AROS = 6.0;          // segundos: ya está sentada en loto -> nacen los aros
  const T_ESFERA_INICIO = 3.4; // segundos: aparece la primera esfera
  const T_ESFERA_PASO = 1.15;  // segundos entre esferas
  const N = 420;               // resolución del canvas (balance óptimo nitidez / GPU)
  const MIN_FRAME_MS = 33;     // ~30 FPS durante el video para no saturar el hilo principal

  video.loop = false; // jamás se repite: queda sentada hasta refrescar

  /* ---------- Esferas: una por herramienta ---------- */
  const NOMBRES_ESFERA = {
    "nemesis-crm": "Némesis CRM",
    "maylo-ia": "Maylo IA",
    "social-link": "Social Link",
    "visual-cut": "Visual Cut",
    "urban": "Urban"
  };
  const herramientas = (window.__ecoApps || []).map((a) => ({
    id: a.id,
    nombre: NOMBRES_ESFERA[a.id] || a.nombre,
    img: a.logoSrc,
    disponible: !!a.disponible
  }));

  const esferas = herramientas.map((h, i) => {
    const pos = document.createElement("div");
    pos.className = "dante-sphere-pos";
    pos.style.setProperty("--a", (i * 360) / herramientas.length + "deg");
    pos.innerHTML = `
      <div class="dante-sphere-pop">
        <button type="button" class="dante-sphere ${h.disponible ? "" : "soon"}" data-esfera="${h.id}"
                aria-label="${h.nombre}${h.disponible ? "" : " (próximamente)"}">
          <img src="${h.img}" alt="" />
          <span class="dante-sphere-tag">${h.nombre}</span>
        </button>
      </div>`;
    orbit.appendChild(pos);
    return { el: pos, t: T_ESFERA_INICIO + i * T_ESFERA_PASO, on: false };
  });

  orbit.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-esfera]");
    if (!btn) return;
    const id = btn.dataset.esfera;
    const seccion = document.getElementById("descargas-ecosistema");
    if (typeof window.__ecoSeleccionarApp === "function") window.__ecoSeleccionarApp(id);
    if (seccion) seccion.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Pausar la órbita únicamente cuando el cursor (o el foco) está encima de alguno de los íconos (.dante-sphere)
  const heroStage = wrap.closest(".eco-hero-stage");
  const pauseOrbit = () => orbit.classList.add("is-paused");
  const resumeOrbit = () => orbit.classList.remove("is-paused");

  orbit.querySelectorAll(".dante-sphere").forEach((sphereBtn) => {
    sphereBtn.addEventListener("mouseenter", pauseOrbit);
    sphereBtn.addEventListener("mouseleave", resumeOrbit);
  });
  orbit.addEventListener("focusin", (ev) => {
    if (ev.target.closest("[data-esfera]")) pauseOrbit();
  });
  orbit.addEventListener("focusout", () => {
    if (!orbit.contains(document.activeElement)) resumeOrbit();
  });

  // Pausar animaciones del hero cuando el usuario baja del todo a otras secciones
  if (heroStage && "IntersectionObserver" in window) {
    const stageObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          heroStage.classList.toggle("is-offscreen", !entry.isIntersecting);
        });
      },
      { threshold: 0.02 }
    );
    stageObs.observe(heroStage);
  }

  /* ---------- Etapas (aros, esferas, placa con nombre) ---------- */
  let finalActivo = false;
  function actualizarEtapas() {
    const t = video.currentTime || 0;
    const fin = video.ended || finalActivo;
    esferas.forEach((e) => {
      if (!e.on && (fin || t >= e.t)) {
        e.on = true;
        e.el.classList.add("is-on");
      }
    });
    if (fin || t >= T_AROS) wrap.classList.add("is-awake");
  }

  /* ---------- Chroma key en canvas + relevo estático dante-loto.png al finalizar ---------- */
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  canvas.width = N;
  canvas.height = N;
  const figureEl = wrap.querySelector(".dante-figure");
  const stillImg = new Image();
  stillImg.className = "dante-still";
  stillImg.alt = "";
  stillImg.decoding = "async";
  let stillLoaded = false;
  stillImg.addEventListener("load", () => {
    stillLoaded = true;
    if (figureEl && !stillImg.parentNode) figureEl.appendChild(stillImg);
    if (finalActivo) wrap.classList.add("dante-still-ready");
  });
  stillImg.src = "assets/dante-loto.png?v=1";

  let modoFallback = false;
  let loopRunning = false;
  let lastPaintTs = 0;
  let vfcId = null;
  let rafId = null;

  function activarFallback() {
    if (modoFallback) return;
    modoFallback = true;
    detenerCiclo();
    wrap.classList.add("dante-fallback"); // muestra el <video> con filtro SVG (p. ej. si se abre como archivo suelto)
    video.addEventListener("timeupdate", actualizarEtapas);
  }

  function pintar() {
    if (modoFallback) return;
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    if (!vw || !vh) return;
    ctx.clearRect(0, 0, N, N);
    ctx.drawImage(video, (vw - vh) / 2, 0, vh, vh, 0, 0, N, N);
    let img;
    try {
      img = ctx.getImageData(0, 0, N, N);
    } catch (err) {
      activarFallback();
      return;
    }
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i];
      const g = d[i + 1];
      const b = d[i + 2];
      const cyanGuard = b > 130 ? (b - 130) * 0.38 : 0; // conserva la energía cian/turquesa en la etapa de loto
      const dom = g - (r > b ? r : b) - cyanGuard;      // cuánto domina el verde puro del fondo
      if (dom > 28) {
        if (dom >= 88) {
          d[i + 3] = 0;
        } else {
          d[i + 3] = (255 * (88 - dom)) / 60; // borde suave
          d[i + 1] = g - dom * 0.75;          // quita el halo verde del borde
        }
      } else if (dom > 0) {
        d[i + 1] = g - dom * 0.6;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  function detenerCiclo() {
    loopRunning = false;
    if (vfcId !== null && "cancelVideoFrameCallback" in video) {
      video.cancelVideoFrameCallback(vfcId);
    }
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
    }
    vfcId = null;
    rafId = null;
  }

  function ciclo(ts) {
    vfcId = null;
    rafId = null;
    if (finalActivo || video.ended || video.paused || modoFallback) {
      loopRunning = false;
      return;
    }
    const now = typeof ts === "number" ? ts : performance.now();
    if (now - lastPaintTs >= MIN_FRAME_MS) {
      lastPaintTs = now;
      pintar();
      actualizarEtapas();
    }
    programar();
  }

  function programar() {
    if (finalActivo || video.ended || video.paused || modoFallback) {
      loopRunning = false;
      return;
    }
    loopRunning = true;
    if ("requestVideoFrameCallback" in video) {
      vfcId = video.requestVideoFrameCallback(ciclo);
    } else {
      rafId = requestAnimationFrame(ciclo);
    }
  }

  function iniciarCicloSiNoCorre() {
    if (!loopRunning && !finalActivo && !video.ended && !video.paused && !modoFallback) {
      programar();
    }
  }

  function mostrarFinal() {
    finalActivo = true;
    detenerCiclo();
    if (!video.paused) video.pause();
    if (stillLoaded) {
      if (figureEl && !stillImg.parentNode) figureEl.appendChild(stillImg);
      wrap.classList.add("dante-still-ready");
    } else {
      pintar();
    }
    actualizarEtapas();
  }

  video.addEventListener("loadeddata", pintar);
  video.addEventListener("play", iniciarCicloSiNoCorre);
  video.addEventListener("ended", mostrarFinal);
  video.addEventListener("seeked", () => { if (finalActivo) mostrarFinal(); });

  const nameplate = document.getElementById("danteNameplate");
  if (nameplate) {
    nameplate.addEventListener("click", () => {
      const msg = "Hola, estoy en el Ecosistema IA frente a Dante y quiero integrar sus herramientas en mi negocio.";
      if (window.DANTE_SUPERAGENTE && typeof window.DANTE_SUPERAGENTE.comunicarConMaylo === "function") {
        window.DANTE_SUPERAGENTE.comunicarConMaylo(msg);
      } else if (typeof window.abrirMayloConPrompt === "function") {
        window.abrirMayloConPrompt(msg);
      }
    });
  }

  function saltarAlFinal() {
    finalActivo = true;
    const ir = () => { video.currentTime = Math.max(0, (video.duration || 12) - 0.15); };
    if (video.readyState >= 1) ir();
    else video.addEventListener("loadedmetadata", ir, { once: true });
  }

  if (reducirMovimiento) {
    video.pause();
    saltarAlFinal();
  } else {
    if (video.ended) {
      mostrarFinal();
    } else if (!video.paused) {
      pintar();
      iniciarCicloSiNoCorre();
    } else {
      const p = video.play();
      if (p && typeof p.then === "function") {
        p.then(iniciarCicloSiNoCorre).catch(saltarAlFinal); // si el navegador bloquea el autoplay, muestra el estado final
      }
    }
  }
});
