// =========================================================
// MOTOR INTERACTIVO DEL ECOSISTEMA CONECTANDO IA (60 FPS)
// 1. Escena técnica que responde al scroll (4 capítulos)
// 2. Matriz interactiva por giro comercial + calculadora oficial
// 3. Disparo directo hacia Maylo en vivo + CRM Landing Page (Némesis)
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  // 1. DATOS DE LAS 4 FASES DEL NÚCLEO GUIADO POR SCROLL
  const FASES_NUCLEO = [
    {
      badge: "FASE 01 // CAPTACIÓN OMNICANAL",
      rotOuter: 0,
      rotInner: 0,
      color: "#00e5ff",
      activeNode: "nodeFase1",
      logs: [
        { ts: "00.12s", msg: "Prospecto captado en activación comercial / Meta CAPI", status: "INGRESO" },
        { ts: "00.38s", msg: "Enrutamiento directo al mismo WhatsApp Business oficial", status: "SIN FUGA" },
        { ts: "00.84s", msg: "Sesión única creada y trazada hacia CRM Landing Page", status: "ACTIVO" }
      ]
    },
    {
      badge: "FASE 02 // CASCADA MULTIMODAL IA",
      rotOuter: 90,
      rotInner: -75,
      color: "#38bdf8",
      activeNode: "nodeFase2",
      logs: [
        { ts: "00.41s", msg: "Transcripción de nota de voz + lectura contextual sin menús", status: "VOZ OK" },
        { ts: "00.92s", msg: "Consulta de disponibilidad y fotos reales en Google Drive", status: "STOCK OK" },
        { ts: "01.18s", msg: "Respuesta natural generada con failover multicapa (3 modelos)", status: "99.9% UP" }
      ]
    },
    {
      badge: "FASE 03 // BLINDAJE BANCARIO & AGENDA",
      rotOuter: 180,
      rotInner: -150,
      color: "#10b981",
      activeNode: "nodeFase3",
      logs: [
        { ts: "00.55s", msg: "Análisis visual de comprobante de transferencia recibido", status: "ESCANEADO" },
        { ts: "01.05s", msg: "Contraste contra notificación real del banco del comercio", status: "VERIFICADO" },
        { ts: "01.34s", msg: "Cita / despacho confirmado en calendario sin cruces", status: "CERRADO" }
      ]
    },
    {
      badge: "FASE 04 // TELEMETRÍA & CRM NÉMESIS",
      rotOuter: 270,
      rotInner: -225,
      color: "#a855f7",
      activeNode: "nodeFase4",
      logs: [
        { ts: "00.29s", msg: "Sincronización de usuario + historial completo en Google Drive", status: "GUARDADO" },
        { ts: "00.64s", msg: "Segmentación ejecutiva disponible en pestaña Landing Page (Némesis)", status: "EN VIVO" },
        { ts: "MENSUAL", msg: "Informe estratégico escrito + blindaje legal personalizado", status: "INCLUIDO" }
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
      eyebrow: "ARQUITECTURA 01 // COMERCIO & STOCK FÍSICO",
      titulo: "Tiendas, Repuestos, Moda y Tecnología",
      flujo:
        "Maylo recibe audios o fotos de referencia del cliente, busca tallas/modelos disponibles en tu catálogo de Google Drive, entrega cotización inmediata, valida el pago real en tu banco antes de despachar y coordina el domicilio 24/7.",
      modulos: [
        "Catálogo Google Drive",
        "Verificación Bancaria Antifraude",
        "Medición Meta CAPI",
        "Fuerza Comercial Conectando IA"
      ],
      convSugeridas: 25,
      promptSimulacion:
        "Vengo desde la página del Ecosistema IA. Tengo un comercio con inventario físico y quiero simular cómo Maylo cotiza, revisa stock y valida pagos reales."
    },
    servicios: {
      eyebrow: "ARQUITECTURA 02 // CLÍNICAS, SERVICIOS & AGENDA",
      titulo: "Consultorios, Estética, Talleres y Asesorías",
      flujo:
        "Califica la necesidad del paciente o cliente en lenguaje natural, presenta horarios reales disponibles en botones conectados a tu calendario, agenda sin cruces de horario y envía recordatorios automáticos para reducir inasistencias.",
      modulos: [
        "Agendamiento Google Calendar",
        "Verificación de Anticipos",
        "Medición Meta CAPI",
        "Blindaje Legal de Datos"
      ],
      convSugeridas: 18,
      promptSimulacion:
        "Vengo desde la página del Ecosistema IA. Manejo un negocio de servicios con citas y quiero ver cómo Maylo califica clientes y agenda horarios automáticamente."
    },
    distribucion: {
      eyebrow: "ARQUITECTURA 03 // DISTRIBUCIÓN B2B & MARCAS ALIADAS",
      titulo: "Fabricantes, Importadores y Productos de Terceros",
      flujo:
        "Unimos los dos motores de Conectando IA: prospección presencial en frío, eventos y apertura de canales en calle respaldados por Maylo atendiendo pedidos mayoristas, listas de precios y seguimiento en nuestro CRM ejecutivo.",
      modulos: [
        "Prospección en Frío + Eventos",
        "Catálogo Mayorista Drive",
        "Verificación Bancaria",
        "Trazabilidad CRM en Vivo"
      ],
      convSugeridas: 40,
      promptSimulacion:
        "Vengo desde la página del Ecosistema IA. Quiero distribuir mi producto o marca combinando la fuerza comercial de Conectando IA con Maylo 24/7."
    },
    multisede: {
      eyebrow: "ARQUITECTURA 04 // ALTO TRÁFICO & MULTI-SEDE",
      titulo: "Operaciones de Alto Volumen y Múltiples Canales",
      flujo:
        "Atiende decenas de chats simultáneos noches, domingos y festivos sobre tu mismo número de WhatsApp Business, sumando asistentes especializados por sede o área (ventas, soporte o cartera) con informes mensuales de conversión.",
      modulos: [
        "Asistentes Multi-Sede",
        "Failover de 3 Modelos IA",
        "Meta CAPI + Informe Mensual",
        "Control Humano en Tiempo Real"
      ],
      convSugeridas: 85,
      promptSimulacion:
        "Vengo desde la página del Ecosistema IA. Recibo alto volumen diario de mensajes y quiero dimensionar una arquitectura multi-sede con Maylo."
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
  const btnSimularSector = document.getElementById("btnSimularSector");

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

  if (btnSimularSector) {
    btnSimularSector.addEventListener("click", () => {
      const s = SECTORES[sectorActivo];
      const conv = convSlider ? convSlider.value : 25;
      const prompt = `${s.promptSimulacion} Recibo aproximadamente ${conv} conversaciones al día.`;
      if (typeof window.abrirMayloConPrompt === "function") {
        window.abrirMayloConPrompt(prompt);
      }
    });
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
      logoSrc: "assets/logo-nemesis.png",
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
        "Hola Maylo, acabo de ver la Demo de Némesis 2 CRM en el Ecosistema y quiero conocer cómo adquirir o implementar la versión completa para mi negocio."
    },
    {
      id: "repo-productividad-02",
      indice: "02",
      nombre: "Próximo Aplicativo Operativo",
      categoria: "Herramienta descargable de uso diario · Ecosistema Conectando IA",
      disponible: false,
      estadoTexto: "PRÓXIMAMENTE",
      version: "REPOSITORIO #02 · EN PREPARACIÓN AUDIOVISUAL",
      videoSrc: "",
      videoChromaVerde: false,
      logoSrc: "assets/maylo.png",
      etiquetaEscenario: "ESPACIO RESERVADO PARA VIDEO Y DESCARGA DEL REPO #02",
      descripcion:
        "Estamos preparando e integrando nuevas herramientas gratuitas y demostrativas de código curado para tareas diarias de inventario, productividad y control operativo, cada una acompañada de su propia guía visual.",
      especificaciones: [
        "Descarga Directa desde esta Consola",
        "Guía en Video Dedicada",
        "Listo para Uso Diario"
      ],
      zipUrl: "",
      zipNombre: "",
      previewUrl: "",
      notaPie: "Muy pronto disponible para descarga directa en este mismo panel.",
      promptMaylo:
        "Hola Maylo, quiero saber qué próximas herramientas descargables vienen en el Ecosistema de Conectando IA."
    },
    {
      id: "repo-automatizacion-03",
      indice: "03",
      nombre: "Módulo de Utilidades & Automatización",
      categoria: "Repositorio complementario para comercios y equipos de trabajo",
      disponible: false,
      estadoTexto: "PRÓXIMAMENTE",
      version: "REPOSITORIO #03 · EN INTEGRACIÓN",
      videoSrc: "",
      videoChromaVerde: false,
      logoSrc: "assets/maylo.png",
      etiquetaEscenario: "ESPACIO RESERVADO PARA VIDEO Y DESCARGA DEL REPO #03",
      descripcion:
        "Espacio listo dentro de la arquitectura del ecosistema para anexar nuevos proyectos descargables con un solo clic, manteniendo toda tu suite organizada en un único portal.",
      especificaciones: [
        "Arquitectura Modular",
        "Empaquetado Seguro",
        "Soporte Conectando IA"
      ],
      zipUrl: "",
      zipNombre: "",
      previewUrl: "",
      notaPie: "Puedes solicitar una herramienta específica conversando con Maylo en vivo.",
      promptMaylo:
        "Hola Maylo, me gustaría sugerir o consultar por una herramienta para mi operación diaria."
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

  function renderRail(activoId) {
    rail.innerHTML = APLICATIVOS_ECOSISTEMA.map(
      (app) => `
      <button type="button" class="eco-app-tab ${app.id === activoId ? "is-active" : ""}" data-app-id="${app.id}" role="tab" aria-selected="${app.id === activoId}">
        <span class="eco-app-tab-idx">${app.indice}</span>
        <span>
          <span class="eco-app-tab-title">${app.nombre}</span>
          <span class="eco-app-tab-cat">${app.categoria}</span>
        </span>
        <span class="eco-app-tab-badge ${app.disponible ? "" : "soon"}">${app.estadoTexto}</span>
      </button>`
    ).join("");

    rail.querySelectorAll(".eco-app-tab").forEach((btn) => {
      btn.addEventListener("click", () => seleccionarApp(btn.dataset.appId));
    });
  }

  function seleccionarApp(id) {
    const app = APLICATIVOS_ECOSISTEMA.find((x) => x.id === id) || APLICATIVOS_ECOSISTEMA[0];
    renderRail(app.id);

    if (app.videoSrc) {
      mediaBox.innerHTML = `
        <video
          class="eco-app-video ${app.videoChromaVerde ? "chroma-green" : ""}"
          src="${app.videoSrc}"
          autoplay
          muted
          loop
          playsinline
          controls
        ></video>`;
    } else {
      mediaBox.innerHTML = `
        <div class="eco-app-holo-preview">
          <div class="eco-app-holo-ring" aria-hidden="true"></div>
          <img src="${app.logoSrc}" alt="${app.nombre}" class="eco-app-holo-logo" />
          <span class="eco-app-video-slot-tag">${app.etiquetaEscenario}</span>
        </div>`;
    }

    statusPill.textContent = app.estadoTexto;
    statusPill.classList.toggle("soon", !app.disponible);
    versionEl.textContent = app.version;
    nameEl.textContent = app.nombre;
    descEl.textContent = app.descripcion;
    specsEl.innerHTML = app.especificaciones
      .map((s) => `<span class="eco-app-spec-chip">${s}</span>`)
      .join("");

    if (app.disponible && app.zipUrl) {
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
          window.abrirMayloConPrompt(app.promptMaylo);
        }
      });
    }

    footnoteEl.textContent = app.notaPie;
  }

  // Compartido con el módulo de Dante (esferas del hero)
  window.__ecoApps = APLICATIVOS_ECOSISTEMA;
  window.__ecoSeleccionarApp = seleccionarApp;

  seleccionarApp(APLICATIVOS_ECOSISTEMA[0].id);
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
  const N = 560;               // resolución del canvas (cuadrado central del video)

  video.loop = false; // jamás se repite: queda sentada hasta refrescar

  /* ---------- Esferas: una por herramienta ---------- */
  const NOMBRES_ESFERA = {
    "nemesis-crm": "Némesis CRM",
    "repo-productividad-02": "Repo #02",
    "repo-automatizacion-03": "Repo #03"
  };
  const herramientas = (window.__ecoApps || []).map((a) => ({
    id: a.id,
    nombre: NOMBRES_ESFERA[a.id] || a.nombre,
    img: a.logoSrc,
    disponible: !!a.disponible,
    tipo: "app"
  }));
  herramientas.push({ id: "maylo", nombre: "Maylo IA", img: "assets/maylo.png", disponible: true, tipo: "maylo" });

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
    if (id === "maylo") {
      if (typeof window.abrirMayloConPrompt === "function") {
        window.abrirMayloConPrompt("Hola Maylo, vengo desde el Ecosistema y quiero conocer todas las herramientas.");
      }
      return;
    }
    const seccion = document.getElementById("descargas-ecosistema");
    if (typeof window.__ecoSeleccionarApp === "function") window.__ecoSeleccionarApp(id);
    if (seccion) seccion.scrollIntoView({ behavior: "smooth", block: "start" });
  });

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

  /* ---------- Chroma key en canvas (quita el verde, conserva cian/azul/dorado) ---------- */
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  canvas.width = N;
  canvas.height = N;
  let modoFallback = false;

  function activarFallback() {
    if (modoFallback) return;
    modoFallback = true;
    wrap.classList.add("dante-fallback"); // muestra el <video> con filtro SVG (p. ej. si se abre como archivo suelto)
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

  function ciclo() {
    pintar();
    actualizarEtapas();
    if (!video.paused && !video.ended) programar();
  }
  function programar() {
    if ("requestVideoFrameCallback" in video) video.requestVideoFrameCallback(ciclo);
    else requestAnimationFrame(ciclo);
  }

  function mostrarFinal() {
    finalActivo = true;
    pintar();
    actualizarEtapas();
  }

  video.addEventListener("loadeddata", pintar);
  video.addEventListener("play", programar);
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
    const p = video.play();
    if (p && typeof p.catch === "function") p.catch(saltarAlFinal); // si el navegador bloquea el autoplay, muestra el estado final
  }
});
