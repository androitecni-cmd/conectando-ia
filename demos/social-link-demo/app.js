// ============================================================================
// SOCIAL LINK (VERSIÓN DEMO 100% LOCAL)
// - Opera exclusivamente en este dispositivo (localStorage) con datos ficticios
// - Sin comunicación de red, sin nube y sin sincronización con CRM / Google Drive
// ============================================================================

const DEMO_STORAGE_KEY = "sociallink_demo_local_data_v1";
const DEMO_ACK_KEY = "sociallink_demo_ack_alarms_v1";

const MAMA_MODULES = [
  {
    key: "cuota_alimentaria",
    title: "Cuota Alimentaria",
    subtitle: "Control de aportes mensuales, montos y fechas de pago",
    icon: "💳",
    extraLabel: "Monto del Aporte ($)",
    extraField: "monto",
    extraPlaceholder: "Ej: $ 250.000"
  },
  {
    key: "necesidades_medicas",
    title: "Necesidades Médicas",
    subtitle: "Insumos, controles de salud y requerimientos especiales",
    icon: "🩺",
    extraLabel: "Prioridad / Insumo",
    extraField: "prioridad",
    extraPlaceholder: "Ej: Alta / Tensiómetro"
  },
  {
    key: "pedir_citas",
    title: "Pedir Citas",
    subtitle: "Solicitudes de citas médicas pendientes por agendar",
    icon: "📞",
    extraLabel: "Especialidad / Entidad",
    extraField: "entidad",
    extraPlaceholder: "Ej: Medicina Interna - EPS"
  },
  {
    key: "citas_programadas",
    title: "Citas Programadas",
    subtitle: "Calendario de citas confirmadas, hora, clínica y acompañante",
    icon: "📅",
    extraLabel: "Hora y Lugar",
    extraField: "lugar",
    extraPlaceholder: "Ej: 09:30 AM - Centro Médico"
  },
  {
    key: "autorizaciones_recaudos",
    title: "Autorizaciones y Recaudos",
    subtitle: "Órdenes médicas, trámites de EPS, copagos y recaudos",
    icon: "📑",
    extraLabel: "Monto / Radicado",
    extraField: "monto",
    extraPlaceholder: "Ej: $ 18.500 / Aut #9482"
  },
  {
    key: "asignaciones_hermano",
    title: "Asignaciones por Hermano",
    subtitle: "Determinar qué hermano o papá realiza cada tarea de Mamá",
    icon: "🤝",
    extraLabel: "Categoría / Apoyo",
    extraField: "categoria",
    extraPlaceholder: "Ej: Diligencias / Acompañamiento"
  }
];

const CARLOS_MODULES = [
  {
    key: "pago_fundacion",
    title: "Pago de Fundación",
    subtitle: "Mensualidades, aportes y comprobantes de la fundación",
    icon: "🏛️",
    extraLabel: "Valor Mensualidad ($)",
    extraField: "monto",
    extraPlaceholder: "Ej: $ 1.200.000"
  },
  {
    key: "visitas_quincenales",
    title: "Visitas de Asignación (Cada 15 días)",
    subtitle: "Programación rotativa de visitas quincenales a Carlos",
    icon: "🗓️",
    extraLabel: "Hora / Frecuencia",
    extraField: "hora",
    extraPlaceholder: "Ej: 02:00 PM (Cada 15 días)",
    isQuincenal: true
  },
  {
    key: "visitas_medicas",
    title: "Visitas Médicas",
    subtitle: "Consultas especializadas, controles y acompañamiento médico",
    icon: "🏥",
    extraLabel: "Clínica / Hora",
    extraField: "lugar",
    extraPlaceholder: "Ej: 10:00 AM - Clínica Especializada"
  },
  {
    key: "medicamentos_reclamos",
    title: "Medicamentos — Reclamos",
    subtitle: "Fórmulas pendientes por reclamar en farmacia o EPS",
    icon: "💊",
    extraLabel: "Farmacia / EPS",
    extraField: "entidad",
    extraPlaceholder: "Ej: Farmacia Central / EPS"
  },
  {
    key: "medicamentos_entregar",
    title: "Medicamentos — Entregar",
    subtitle: "Control de entrega de medicamentos e insumos en la fundación",
    icon: "📦",
    extraLabel: "Lugar / Recibido por",
    extraField: "lugar",
    extraPlaceholder: "Ej: Enfermería Sede Fundación"
  },
  {
    key: "asignaciones_hermano",
    title: "Asignaciones por Hermano",
    subtitle: "Determinar qué hermano o papá realiza cada tarea de Carlos",
    icon: "👥",
    extraLabel: "Categoría / Tarea",
    extraField: "categoria",
    extraPlaceholder: "Ej: Útiles de aseo / Ropa"
  }
];

function getLocalDateStr(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function offsetDateStr(daysOffset) {
  const base = new Date();
  base.setDate(base.getDate() + daysOffset);
  return getLocalDateStr(base);
}

function buildInitialDemoData() {
  const stamp = new Date().toISOString().slice(0, 16).replace("T", " ");
  return {
    familyMembers: [
      { id: "sofia", name: "Sofía", role: "Hermana", color: "#0088ff" },
      { id: "lucas", name: "Lucas", role: "Hermano", color: "#00c8ff" },
      { id: "valeria", name: "Valeria", role: "Hermana", color: "#3b82f6" },
      { id: "tomas", name: "Tomás", role: "Hermano", color: "#06b6d4" },
      { id: "roberto", name: "Roberto", role: "Papá", color: "#1d4ed8" }
    ],
    mama: {
      cuota_alimentaria: [
        {
          id: "m-demo-1",
          titulo: "Aporte mensual mercado y nutrición de Mamá",
          asignadoA: "Sofía",
          estado: "Completado",
          fecha: offsetDateStr(-4),
          monto: "$ 280.000",
          notas: "Transferencia de prueba verificada para víveres y frutas de la semana.",
          creadoPor: "Sofía",
          actualizadoEn: stamp
        },
        {
          id: "m-demo-2",
          titulo: "Cuota complementaria servicios del hogar",
          asignadoA: "Lucas",
          estado: "Pendiente",
          fecha: offsetDateStr(4),
          monto: "$ 220.000",
          notas: "Pendiente comprobante de aporte mensual en modo demo.",
          creadoPor: "Sofía",
          actualizadoEn: stamp
        }
      ],
      necesidades_medicas: [
        {
          id: "m-demo-3",
          titulo: "Revisión de tensiómetro digital y cintas de glucosa",
          asignadoA: "Valeria",
          estado: "En proceso",
          fecha: offsetDateStr(3),
          prioridad: "Alta / Control",
          notas: "Validar pilas de repuesto y calibración antes del fin de semana.",
          creadoPor: "Valeria",
          actualizadoEn: stamp
        }
      ],
      pedir_citas: [
        {
          id: "m-demo-4",
          titulo: "Solicitar cita de control con Medicina Interna",
          asignadoA: "Tomás",
          estado: "Pendiente",
          fecha: offsetDateStr(5),
          entidad: "EPS Salud Norte",
          notas: "Pedir horario en la mañana para evitar congestión.",
          creadoPor: "Tomás",
          actualizadoEn: stamp
        }
      ],
      citas_programadas: [
        {
          id: "m-demo-5",
          titulo: "Control de Oftalmología (Acompañamiento)",
          asignadoA: "Roberto",
          estado: "Programada",
          fecha: offsetDateStr(7),
          lugar: "09:30 AM - Centro Médico Norte",
          notas: "Llevar historia clínica anterior y fórmula de lentes.",
          creadoPor: "Sofía",
          actualizadoEn: stamp
        }
      ],
      autorizaciones_recaudos: [
        {
          id: "m-demo-6",
          titulo: "Autorización examen de laboratorio trimestral",
          asignadoA: "Sofía",
          estado: "Programada",
          fecha: offsetDateStr(6),
          monto: "$ 18.500 / Aut #4021",
          notas: "Orden médica vigente por 30 días en punto de atención principal.",
          creadoPor: "Valeria",
          actualizadoEn: stamp
        }
      ],
      asignaciones_hermano: [
        {
          id: "m-demo-7",
          titulo: "Acompañar diligencia bancaria y paseo dominical",
          asignadoA: "Lucas",
          estado: "Programada",
          fecha: offsetDateStr(8),
          categoria: "Acompañamiento",
          notas: "Recoger a las 10:00 AM y regresar antes de las 4:00 PM.",
          creadoPor: "Lucas",
          actualizadoEn: stamp
        }
      ]
    },
    carlos: {
      pago_fundacion: [
        {
          id: "c-demo-1",
          titulo: "Mensualidad sede campestre de Carlos",
          asignadoA: "Roberto",
          estado: "Completado",
          fecha: offsetDateStr(-2),
          monto: "$ 1.250.000",
          notas: "Pago mensual registrado correctamente en prueba local.",
          creadoPor: "Roberto",
          actualizadoEn: stamp
        }
      ],
      visitas_quincenales: [
        {
          id: "c-demo-2",
          titulo: "Visita Quincenal Rotativa a Carlos (Turno #1)",
          frecuencia: "Cada 15 días",
          asignadoA: "Valeria",
          estado: "Programada",
          fecha: offsetDateStr(6),
          hora: "02:30 PM",
          notas: "Usa el botón '+15 días' para comprobar la rotación automática al siguiente hermano.",
          creadoPor: "Sofía",
          actualizadoEn: stamp
        }
      ],
      visitas_medicas: [
        {
          id: "c-demo-3",
          titulo: "Valoración nutricional de seguimiento",
          asignadoA: "Tomás",
          estado: "Programada",
          fecha: offsetDateStr(9),
          lugar: "10:15 AM - Sede Campestre",
          notas: "Confirmar asistencia en portería 15 minutos antes.",
          creadoPor: "Tomás",
          actualizadoEn: stamp
        }
      ],
      medicamentos_reclamos: [
        {
          id: "c-demo-4",
          titulo: "Reclamar tratamiento mensual en farmacia",
          asignadoA: "Lucas",
          estado: "Pendiente",
          fecha: offsetDateStr(4),
          entidad: "Farmacia Central - Sede Sur",
          notas: "Presentar copia de autorización y documento del titular.",
          creadoPor: "Lucas",
          actualizadoEn: stamp
        }
      ],
      medicamentos_entregar: [
        {
          id: "c-demo-5",
          titulo: "Entregar kit de medicamentos y vitaminas en enfermería",
          asignadoA: "Sofía",
          estado: "En proceso",
          fecha: offsetDateStr(5),
          lugar: "Enfermería Bloque A",
          notas: "Solicitar firma de recibido en planilla de turnos.",
          creadoPor: "Sofía",
          actualizadoEn: stamp
        }
      ],
      asignaciones_hermano: [
        {
          id: "c-demo-6",
          titulo: "Reposición de útiles de aseo y ropa cómoda",
          asignadoA: "Valeria",
          estado: "Pendiente",
          fecha: offsetDateStr(10),
          categoria: "Útiles e Indumentaria",
          notas: "Marcar prendas nuevas antes de llevarlas en la visita.",
          creadoPor: "Valeria",
          actualizadoEn: stamp
        }
      ]
    },
    historial: [
      {
        id: "h-demo-1",
        fecha: stamp,
        usuario: "Sofía",
        perfil: "Sistema Demo",
        modulo: "Modo Local",
        accion: "Cargó 13 registros ficticios de prueba (100% desconectado de CRM y Drive)"
      },
      {
        id: "h-demo-2",
        fecha: stamp,
        usuario: "Valeria",
        perfil: "Carlos",
        modulo: "Visitas Quincenales",
        accion: "Programó turno rotativo cada 15 días en entorno local"
      },
      {
        id: "h-demo-3",
        fecha: stamp,
        usuario: "Roberto",
        perfil: "Carlos",
        modulo: "Pago de Fundación",
        accion: "Registró comprobante demostrativo local"
      }
    ],
    acknowledgedAlarms: {}
  };
}

let appData = null;
const currentUser = { id: "sofia", name: "Sofía", role: "Hermana" };
let currentProfile = "mama";
let selectedMemberFilter = "ALL";
let activeIndividualMember = "Sofía";

const activePointScreen = {
  mama: "cuota_alimentaria",
  carlos: "pago_fundacion"
};

document.addEventListener("DOMContentLoaded", () => {
  setupModalEvents();
  loadDemoData();
  updateUserBadge();
  renderAll();
  initAlarmSystem();
  updateDemoStatusUI("🧪 Modo Demo Local • Datos guardados solo en este dispositivo (sin CRM ni nube)");
});

function loadDemoData() {
  const cached = localStorage.getItem(DEMO_STORAGE_KEY);
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (parsed && parsed.mama && parsed.carlos && parsed.familyMembers) {
        appData = parsed;
        return;
      }
    } catch (e) {}
  }
  appData = buildInitialDemoData();
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(appData));
}

function resetDemoData() {
  localStorage.removeItem(DEMO_ACK_KEY);
  appData = buildInitialDemoData();
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(appData));
  renderAll();
  updateDemoStatusUI("↺ Datos ficticios originales restaurados en local ✓", "#4d8b55");
}

function saveData(accionLog, perfilLog, moduloLog) {
  const stamp = new Date().toISOString().slice(0, 16).replace("T", " ");
  if (accionLog) {
    appData.historial = appData.historial || [];
    appData.historial.unshift({
      id: "h-" + Date.now(),
      fecha: stamp,
      usuario: currentUser.name,
      perfil: perfilLog || currentProfile.toUpperCase(),
      modulo: moduloLog || "General",
      accion: accionLog
    });
  }
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(appData));
  renderAll();
  updateDemoStatusUI("💾 Guardado solo en tu navegador local (Modo Demo — sin envío a CRM/Drive)", "#4d8b55");
}

function updateDemoStatusUI(text, color) {
  const el = document.getElementById("bottom-sync-status");
  if (!el) return;
  el.textContent = text;
  el.style.color = color || "var(--text-muted)";
}

function updateUserBadge() {
  const av = document.getElementById("active-user-avatar");
  const nm = document.getElementById("active-user-name");
  if (av) av.textContent = currentUser.name.charAt(0).toUpperCase();
  if (nm) nm.textContent = `${currentUser.name} (${currentUser.role})`;
}

function switchProfile(profileName) {
  currentProfile = profileName;
  if (profileName === "mama" && !activePointScreen.mama) {
    activePointScreen.mama = MAMA_MODULES[0].key;
  }
  if (profileName === "carlos" && !activePointScreen.carlos) {
    activePointScreen.carlos = CARLOS_MODULES[0].key;
  }
  ["mama", "carlos", "asignaciones", "crm"].forEach((p) => {
    const tab = document.getElementById(`tab-${p}`);
    const view = document.getElementById(`view-${p}`);
    if (tab) tab.classList.toggle("active", p === profileName);
    if (view) view.classList.toggle("hidden", p !== profileName);
  });
  renderAll();
}

function openPointScreen(profileKey, moduleKey) {
  currentProfile = profileKey;
  activePointScreen[profileKey] = moduleKey;
  ["mama", "carlos", "asignaciones", "crm"].forEach((p) => {
    const tab = document.getElementById(`tab-${p}`);
    const view = document.getElementById(`view-${p}`);
    if (tab) tab.classList.toggle("active", p === profileKey);
    if (view) view.classList.toggle("hidden", p !== profileKey);
  });
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closePointScreen(profileKey) {
  activePointScreen[profileKey] = null;
  renderAll();
}

function setMemberFilter(memberName) {
  selectedMemberFilter = memberName;
  activeIndividualMember = memberName === "ALL" ? "ALL_COLUMNS" : memberName;
  renderMemberFilterChips();
  renderSiblingsBoard();
}

function renderAll() {
  if (!appData) return;
  renderMemberFilterChips();
  renderProfileCounters();
  renderModulesGrid("mama", MAMA_MODULES, "grid-mama", "stats-mama");
  renderModulesGrid("carlos", CARLOS_MODULES, "grid-carlos", "stats-carlos");
  renderSiblingsBoard();
  renderCrmView();
}

function renderMemberFilterChips() {
  const container = document.getElementById("member-filter-chips");
  if (!container) return;
  const members = appData.familyMembers || [];
  let html = `<button type="button" class="filter-chip ${selectedMemberFilter === "ALL" ? "active" : ""}" onclick="setMemberFilter('ALL')">Todos (${members.length})</button>`;
  members.forEach((m) => {
    const active = selectedMemberFilter === m.name ? "active" : "";
    html += `<button type="button" class="filter-chip ${active}" onclick="setMemberFilter('${m.name}')">${m.name} (${m.role})</button>`;
  });
  container.innerHTML = html;
}

function renderProfileCounters() {
  const mamaTotal = countTasksInProfile("mama");
  const carlosTotal = countTasksInProfile("carlos");
  const cm = document.getElementById("count-mama");
  const cc = document.getElementById("count-carlos");
  if (cm) cm.textContent = `${mamaTotal} registros`;
  if (cc) cc.textContent = `${carlosTotal} registros`;
}

function countTasksInProfile(profileKey) {
  const prof = appData[profileKey] || {};
  return Object.values(prof).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
}

function renderModulesGrid(profileKey, modulesDef, gridId, statsId) {
  const hubContainer = document.getElementById(`${profileKey}-hub-container`);
  const singleScreen = document.getElementById(`${profileKey}-single-point-screen`);
  const grid = document.getElementById(gridId);
  const statsBox = document.getElementById(statsId);
  const profileObj = appData[profileKey] || {};
  const profileTitle = profileKey === "mama" ? "Mamá" : "Carlos";

  let total = 0;
  let pending = 0;
  let completed = 0;

  modulesDef.forEach((mod) => {
    const rawItems = profileObj[mod.key] || [];
    rawItems.forEach((it) => {
      total++;
      if (it.estado === "Completado") completed++;
      else pending++;
    });
  });

  if (statsBox) {
    statsBox.innerHTML = `
      <div class="stat-box">
        <span class="stat-num">${total}</span>
        <span class="stat-label">Total</span>
      </div>
      <div class="stat-box">
        <span class="stat-num">${pending}</span>
        <span class="stat-label">Activas</span>
      </div>
      <div class="stat-box">
        <span class="stat-num">${completed}</span>
        <span class="stat-label">Completadas</span>
      </div>
    `;
  }

  const selectedModuleKey = activePointScreen[profileKey];

  if (selectedModuleKey) {
    if (hubContainer) hubContainer.classList.add("hidden");
    if (singleScreen) singleScreen.classList.remove("hidden");

    const activeMod = modulesDef.find((m) => m.key === selectedModuleKey) || modulesDef[0];
    const rawItems = profileObj[activeMod.key] || [];
    const modPending = rawItems.filter((it) => it.estado !== "Completado").length;
    const modCompleted = rawItems.filter((it) => it.estado === "Completado").length;

    const navSubtabsHtml = modulesDef.map((m) => {
      const mCount = (profileObj[m.key] || []).length;
      const isAct = m.key === activeMod.key ? "active" : "";
      return `
        <button type="button" class="point-subtab ${isAct}" onclick="openPointScreen('${profileKey}', '${m.key}')">
          <span>${m.icon}</span>
          <span>${m.title}</span>
          <span style="opacity:0.8;">(${mCount})</span>
        </button>
      `;
    }).join("");

    let listHtml = "";
    if (rawItems.length === 0) {
      listHtml = `
        <div class="empty-point-screen">
          <div style="font-size:2.4rem;">${activeMod.icon}</div>
          <h3 style="font-size:1.15rem;color:var(--text-main);">No hay asignaciones de prueba en ${activeMod.title}</h3>
          <p style="color:var(--text-muted);font-size:0.88rem;max-width:460px;">
            Usa el botón <strong>+ Nueva Asignación</strong> para crear un registro local en este punto de ${profileTitle}.
          </p>
          <button type="button" class="btn-plus-big" onclick="openItemModal('${profileKey}', '${activeMod.key}')">
            <span style="font-size:1.3rem;line-height:1;">+</span> Ingresar Asignación en ${activeMod.title}
          </button>
        </div>
      `;
    } else {
      listHtml = rawItems.map((item) => renderTaskCardHtml(profileKey, activeMod, item)).join("");
    }

    singleScreen.innerHTML = `
      <div class="point-nav-tabs">
        <button type="button" class="btn-back-hub" onclick="closePointScreen('${profileKey}')">
          ← Todos los puntos de ${profileTitle}
        </button>
        ${navSubtabsHtml}
      </div>

      <div class="point-screen-header">
        <div class="point-screen-title-box">
          <div class="point-icon-lg" style="width:62px;height:62px;font-size:1.9rem;">${activeMod.icon}</div>
          <div>
            <div class="point-kicker">
              PERFIL ${profileTitle.toUpperCase()} — PANTALLA INDIVIDUAL (DEMO LOCAL)
            </div>
            <h2 class="point-main-heading">${activeMod.title}</h2>
            <p class="point-main-subtitle">${activeMod.subtitle}</p>
          </div>
        </div>

        <div class="point-screen-actions">
          <div class="stat-box">
            <span class="stat-num">${rawItems.length}</span>
            <span class="stat-label">Ingresadas</span>
          </div>
          <div class="stat-box">
            <span class="stat-num">${modPending}</span>
            <span class="stat-label">Activas</span>
          </div>
          <div class="stat-box">
            <span class="stat-num">${modCompleted}</span>
            <span class="stat-label">Completadas</span>
          </div>
          <button type="button" class="btn-plus-big" onclick="openItemModal('${profileKey}', '${activeMod.key}')" title="Ingresar nueva asignación de prueba en ${activeMod.title}">
            <span style="font-size:1.35rem;line-height:1;">+</span> Nueva Asignación
          </button>
        </div>
      </div>

      <div class="point-screen-list">
        ${listHtml}
      </div>
    `;
    return;
  }

  if (hubContainer) hubContainer.classList.remove("hidden");
  if (singleScreen) singleScreen.classList.add("hidden");

  let cardsHtml = "";
  modulesDef.forEach((mod) => {
    const rawItems = profileObj[mod.key] || [];
    const activeCount = rawItems.filter((it) => it.estado !== "Completado").length;

    let previewHtml = "";
    if (rawItems.length === 0) {
      previewHtml = `<div class="preview-row" style="color:var(--text-muted);">Sin asignaciones ingresadas aún</div>`;
    } else {
      previewHtml = rawItems.slice(0, 2).map((it) => `
        <div class="preview-row">
          <span class="truncate">• ${escapeHtml(it.titulo)}</span>
          <strong style="color:var(--primary-bright);flex-shrink:0;">${escapeHtml(it.asignadoA)}</strong>
        </div>
      `).join("");
      if (rawItems.length > 2) {
        previewHtml += `<div class="preview-row" style="color:var(--primary-bright);font-weight:600;">+ ${rawItems.length - 2} más en la pantalla...</div>`;
      }
    }

    cardsHtml += `
      <article class="point-selector-card" onclick="openPointScreen('${profileKey}', '${mod.key}')">
        <div class="point-card-top">
          <div style="display:flex;align-items:flex-start;gap:13px;flex:1;">
            <div class="point-icon-lg">${mod.icon}</div>
            <div class="point-card-info">
              <h3 class="point-card-title">${mod.title}</h3>
              <p class="point-card-desc">${mod.subtitle}</p>
            </div>
          </div>
          <button type="button" class="btn-add-point" onclick="event.stopPropagation(); openPointScreen('${profileKey}', '${mod.key}'); openItemModal('${profileKey}', '${mod.key}');" title="Abrir e ingresar nueva asignación en ${mod.title}">+</button>
        </div>

        <div class="point-card-preview">
          ${previewHtml}
        </div>

        <div class="point-card-footer">
          <div class="point-pills">
            <span class="pill-stat">${rawItems.length} ingresadas</span>
            <span class="pill-stat">${activeCount} activas</span>
          </div>
          <div class="point-card-actions">
            <span class="btn-secondary btn-sm">Abrir pantalla →</span>
          </div>
        </div>
      </article>
    `;
  });

  if (grid) grid.innerHTML = cardsHtml;
}

function renderTaskCardHtml(profileKey, mod, item) {
  const statusClass = "status-" + (item.estado || "Pendiente").replace(/\s+/g, "-");
  const extraVal = item[mod.extraField] || item.monto || item.lugar || item.entidad || item.hora || item.prioridad || item.categoria || "";

  const memberOptions = (appData.familyMembers || []).map((m) => {
    const sel = m.name === item.asignadoA ? "selected" : "";
    return `<option value="${m.name}" ${sel}>${m.name} (${m.role})</option>`;
  }).join("");

  const nextQuincenaBtn = mod.isQuincenal
    ? `<button type="button" class="btn-icon" onclick="scheduleNext15Days('${profileKey}', '${mod.key}', '${item.id}')" title="Agendar siguiente visita en +15 días con el siguiente integrante">⏭ +15 días</button>`
    : "";

  return `
    <div class="task-item">
      <div class="task-top">
        <span class="task-title">${escapeHtml(item.titulo)}</span>
        <div class="task-badges">
          <span class="status-badge ${statusClass}">${escapeHtml(item.estado || "Pendiente")}</span>
        </div>
      </div>

      <div class="task-meta">
        <span class="meta-pill">📅 Día asignado: ${escapeHtml(item.fecha || "Sin fecha")}</span>
        <span class="meta-pill" title="Doble alerta automática a las 8:00 AM">🔔 Alertas: -24h y Día (8:00 AM)</span>
        ${extraVal ? `<span class="meta-pill">📌 ${escapeHtml(extraVal)}</span>` : ""}
        ${item.frecuencia ? `<span class="meta-pill">🔁 ${escapeHtml(item.frecuencia)}</span>` : ""}
      </div>

      ${item.notas ? `<div class="task-notes">${escapeHtml(item.notas)}</div>` : ""}

      <div class="task-footer">
        <div class="assign-select-wrap">
          <span>Responsable:</span>
          <select class="inline-select" onchange="changeAssignee('${profileKey}', '${mod.key}', '${item.id}', this.value)">
            ${memberOptions}
          </select>
        </div>

        <div class="task-actions">
          ${nextQuincenaBtn}
          <button type="button" class="btn-icon" onclick="toggleComplete('${profileKey}', '${mod.key}', '${item.id}')" title="Marcar completado / pendiente">✓</button>
          <button type="button" class="btn-icon" onclick="openItemModal('${profileKey}', '${mod.key}', '${item.id}')" title="Editar">✎</button>
          <button type="button" class="btn-icon danger" onclick="deleteItem('${profileKey}', '${mod.key}', '${item.id}')" title="Eliminar">🗑</button>
        </div>
      </div>
    </div>
  `;
}

function selectIndividualMember(memberName) {
  activeIndividualMember = memberName;
  selectedMemberFilter = memberName === "ALL_COLUMNS" ? "ALL" : memberName;
  renderMemberFilterChips();
  renderSiblingsBoard();
}

function renderSiblingsBoard() {
  const tabsContainer = document.getElementById("individual-member-tabs");
  const indPanel = document.getElementById("individual-member-panel");
  const board = document.getElementById("siblings-board");
  if (!board || !tabsContainer || !indPanel) return;

  const allTasks = getAllTasksFlat();
  const members = appData.familyMembers || [];

  if (activeIndividualMember !== "ALL_COLUMNS" && !members.some((m) => m.name === activeIndividualMember)) {
    activeIndividualMember = currentUser.name || (members[0] && members[0].name) || "Sofía";
  }

  let tabsHtml = members.map((member) => {
    const mTasks = allTasks.filter((t) => t.item.asignadoA === member.name);
    const pendingCount = mTasks.filter((t) => t.item.estado !== "Completado").length;
    const isActive = activeIndividualMember === member.name ? "active" : "";
    return `
      <button type="button" class="member-view-tab ${isActive}" onclick="selectIndividualMember('${member.name}')">
        <div class="member-tab-avatar">${member.name.charAt(0)}</div>
        <div class="member-tab-meta">
          <span class="member-tab-name">${member.name} (${member.role})</span>
          <span class="member-tab-sub">${mTasks.length} asignadas • ${pendingCount} activas</span>
        </div>
      </button>
    `;
  }).join("");

  tabsHtml += `
    <button type="button" class="member-view-tab ${activeIndividualMember === "ALL_COLUMNS" ? "active" : ""}" onclick="selectIndividualMember('ALL_COLUMNS')">
      <div class="member-tab-avatar">👥</div>
      <div class="member-tab-meta">
        <span class="member-tab-name">Comparar Todos</span>
        <span class="member-tab-sub">Vista en 5 columnas</span>
      </div>
    </button>
  `;
  tabsContainer.innerHTML = tabsHtml;

  if (activeIndividualMember !== "ALL_COLUMNS") {
    indPanel.classList.remove("hidden");
    board.classList.add("hidden");

    const memberObj = members.find((m) => m.name === activeIndividualMember) || members[0];
    const memberTasks = allTasks.filter((t) => t.item.asignadoA === memberObj.name);
    const totalMama = memberTasks.filter((t) => t.profileKey === "mama").length;
    const totalCarlos = memberTasks.filter((t) => t.profileKey === "carlos").length;
    const totalPending = memberTasks.filter((t) => t.item.estado !== "Completado").length;
    const totalCompleted = memberTasks.filter((t) => t.item.estado === "Completado").length;

    const renderNeedsForProfile = (profileKey, modulesDef) => {
      return modulesDef.map((mod) => {
        const rawList = (appData[profileKey] && appData[profileKey][mod.key]) || [];
        const assignedToMember = rawList.filter((it) => it.asignadoA === memberObj.name);

        const bodyHtml = assignedToMember.length === 0
          ? `<div class="ind-empty-need">
               <span>Sin asignaciones en <strong>${mod.title}</strong> para ${memberObj.name}.</span>
               <button type="button" class="btn-secondary btn-sm" onclick="openItemModal('${profileKey}', '${mod.key}', '', '${memberObj.name}')">+ Asignar manualmente</button>
             </div>`
          : assignedToMember.map((it) => renderTaskCardHtml(profileKey, mod, it)).join("");

        return `
          <div class="ind-need-block">
            <div class="ind-need-header">
              <div class="ind-need-title">
                <span>${mod.icon}</span>
                <span>${mod.title}</span>
                <span class="ind-need-count">${assignedToMember.length}</span>
              </div>
              <button type="button" class="btn-add-point" style="width:32px;height:32px;font-size:1.2rem;" onclick="openItemModal('${profileKey}', '${mod.key}', '', '${memberObj.name}')" title="Agregar manualmente en ${mod.title} para ${memberObj.name}">+</button>
            </div>
            <div class="ind-need-body">
              ${bodyHtml}
            </div>
          </div>
        `;
      }).join("");
    };

    indPanel.innerHTML = `
      <div class="individual-header-card">
        <div class="ind-user-info">
          <div class="ind-avatar-lg">${memberObj.name.charAt(0)}</div>
          <div>
            <h3 style="font-size:1.3rem;font-weight:800;color:var(--text-main);">Panel Individual: ${memberObj.name} (${memberObj.role})</h3>
            <p style="font-size:0.86rem;color:var(--text-muted);">Control individual de todas las necesidades de <strong>Mamá</strong> y <strong>Carlos</strong> asignadas a ${memberObj.name} en esta demo local.</p>
          </div>
        </div>
        <div class="banner-stats">
          <div class="stat-box">
            <span class="stat-num">${memberTasks.length}</span>
            <span class="stat-label">Total Asignadas</span>
          </div>
          <div class="stat-box">
            <span class="stat-num">${totalPending}</span>
            <span class="stat-label">Pendientes</span>
          </div>
          <div class="stat-box">
            <span class="stat-num">${totalCompleted}</span>
            <span class="stat-label">Completadas</span>
          </div>
          <button type="button" class="btn-primary" onclick="openManualAssignModal('${memberObj.name}')">+ Agregar Asignación Manual a ${memberObj.name}</button>
        </div>
      </div>

      <div class="ind-profiles-split">
        <div class="ind-profile-column">
          <div class="ind-profile-header">
            <h3>👩🏼‍⚕️ Necesidades de MAMÁ — Asignadas a ${memberObj.name} (${totalMama})</h3>
            <button type="button" class="btn-secondary btn-sm" onclick="openManualAssignModal('${memberObj.name}', 'mama')">+ Manual Mamá</button>
          </div>
          ${renderNeedsForProfile("mama", MAMA_MODULES)}
        </div>

        <div class="ind-profile-column">
          <div class="ind-profile-header">
            <h3>🧑🏻‍🤝‍🧑🏼 Necesidades de CARLOS — Asignadas a ${memberObj.name} (${totalCarlos})</h3>
            <button type="button" class="btn-secondary btn-sm" onclick="openManualAssignModal('${memberObj.name}', 'carlos')">+ Manual Carlos</button>
          </div>
          ${renderNeedsForProfile("carlos", CARLOS_MODULES)}
        </div>
      </div>
    `;
    return;
  }

  indPanel.classList.add("hidden");
  board.classList.remove("hidden");

  board.innerHTML = members.map((member) => {
    const memberTasks = allTasks.filter((t) => t.item.asignadoA === member.name);
    const itemsHtml = memberTasks.length === 0
      ? `<div class="empty-module">Sin tareas asignadas actualmente.</div>`
      : memberTasks.map((t) => {
          const badgeColor = t.profileKey === "mama" ? "#8c5630" : "#6b5a2b";
          const statusClass = "status-" + (t.item.estado || "Pendiente").replace(/\s+/g, "-");
          return `
            <div class="task-item">
              <div class="task-top">
                <span class="task-title">${escapeHtml(t.item.titulo)}</span>
                <span class="status-badge ${statusClass}">${escapeHtml(t.item.estado)}</span>
              </div>
              <div class="task-meta">
                <span class="meta-pill" style="color:${badgeColor};font-weight:700;">${t.profileLabel} • ${t.moduleTitle}</span>
                <span class="meta-pill">📅 ${escapeHtml(t.item.fecha || "-")}</span>
              </div>
              <div class="task-footer">
                <button type="button" class="btn-icon" onclick="toggleComplete('${t.profileKey}', '${t.moduleKey}', '${t.item.id}')">✓ Estado</button>
                <button type="button" class="btn-icon" onclick="openItemModal('${t.profileKey}', '${t.moduleKey}', '${t.item.id}')">✎ Editar</button>
              </div>
            </div>
          `;
        }).join("");

    return `
      <div class="sibling-column">
        <div class="sibling-header">
          <div class="sibling-info" style="cursor:pointer;" onclick="selectIndividualMember('${member.name}')" title="Ver control individual de ${member.name}">
            <div class="sibling-avatar">${member.name.charAt(0)}</div>
            <div>
              <strong>${member.name}</strong>
              <div style="font-size:0.74rem;color:var(--text-muted);">${member.role} • ${memberTasks.length} asignadas</div>
            </div>
          </div>
          <button type="button" class="btn-add-point" style="width:30px;height:30px;font-size:1.1rem;" onclick="openManualAssignModal('${member.name}')" title="Asignar nueva tarea manual a ${member.name}">+</button>
        </div>
        <div class="sibling-body">
          ${itemsHtml}
        </div>
      </div>
    `;
  }).join("");
}

function getAllTasksFlat() {
  const list = [];
  MAMA_MODULES.forEach((m) => {
    const arr = (appData.mama && appData.mama[m.key]) || [];
    arr.forEach((item) => list.push({ profileKey: "mama", profileLabel: "Mamá", moduleKey: m.key, moduleTitle: m.title, modDef: m, item }));
  });
  CARLOS_MODULES.forEach((m) => {
    const arr = (appData.carlos && appData.carlos[m.key]) || [];
    arr.forEach((item) => list.push({ profileKey: "carlos", profileLabel: "Carlos", moduleKey: m.key, moduleTitle: m.title, modDef: m, item }));
  });
  return list;
}

function renderCrmView() {
  const tbody = document.getElementById("crm-master-tbody");
  const histTbody = document.getElementById("crm-history-tbody");
  const totalBadge = document.getElementById("crm-total-records");

  const all = getAllTasksFlat();
  if (totalBadge) totalBadge.textContent = `${all.length} registros locales (solo demo)`;

  if (tbody) {
    tbody.innerHTML = all.map((row) => {
      const it = row.item;
      const detail = it.monto || it.lugar || it.entidad || it.hora || it.prioridad || it.categoria || "-";
      const statusClass = "status-" + (it.estado || "Pendiente").replace(/\s+/g, "-");
      return `
        <tr>
          <td><strong>${row.profileLabel}</strong></td>
          <td>${escapeHtml(row.moduleTitle)}</td>
          <td>${escapeHtml(it.titulo)}</td>
          <td><strong>${escapeHtml(it.asignadoA)}</strong></td>
          <td>${escapeHtml(it.fecha || "-")}</td>
          <td>${escapeHtml(detail)}</td>
          <td><span class="status-badge ${statusClass}">${escapeHtml(it.estado)}</span></td>
          <td>${escapeHtml(it.notas || "-")}</td>
          <td>${escapeHtml(it.actualizadoEn || "-")}</td>
        </tr>
      `;
    }).join("");
  }

  if (histTbody) {
    const hist = appData.historial || [];
    histTbody.innerHTML = hist.slice(0, 40).map((h) => `
      <tr>
        <td>${escapeHtml(h.fecha)}</td>
        <td><strong>${escapeHtml(h.usuario)}</strong></td>
        <td>${escapeHtml(h.perfil)}</td>
        <td>${escapeHtml(h.modulo)}</td>
        <td>${escapeHtml(h.accion)}</td>
      </tr>
    `).join("");
  }
}

// ACCIONES LOCALES SOBRE TAREAS DE PRUEBA
function changeAssignee(profileKey, moduleKey, itemId, newAssignee) {
  const list = appData[profileKey][moduleKey] || [];
  const item = list.find((x) => x.id === itemId);
  if (!item) return;
  const old = item.asignadoA;
  item.asignadoA = newAssignee;
  item.actualizadoEn = new Date().toISOString().slice(0, 16).replace("T", " ");
  saveData(`Reasignó '${item.titulo}' de ${old} a ${newAssignee}`, profileKey === "mama" ? "Mamá" : "Carlos", moduleKey);
}

function toggleComplete(profileKey, moduleKey, itemId) {
  const list = appData[profileKey][moduleKey] || [];
  const item = list.find((x) => x.id === itemId);
  if (!item) return;
  item.estado = item.estado === "Completado" ? "Pendiente" : "Completado";
  item.actualizadoEn = new Date().toISOString().slice(0, 16).replace("T", " ");
  saveData(`Cambió estado de '${item.titulo}' a ${item.estado}`, profileKey === "mama" ? "Mamá" : "Carlos", moduleKey);
}

function deleteItem(profileKey, moduleKey, itemId) {
  const list = appData[profileKey][moduleKey] || [];
  const idx = list.findIndex((x) => x.id === itemId);
  if (idx === -1) return;
  const removed = list.splice(idx, 1)[0];
  saveData(`Eliminó registro local '${removed.titulo}'`, profileKey === "mama" ? "Mamá" : "Carlos", moduleKey);
}

function scheduleNext15Days(profileKey, moduleKey, itemId) {
  const list = appData[profileKey][moduleKey] || [];
  const currentItem = list.find((x) => x.id === itemId);
  if (!currentItem) return;

  const baseDate = currentItem.fecha ? new Date(currentItem.fecha + "T12:00:00") : new Date();
  baseDate.setDate(baseDate.getDate() + 15);
  const nextDateStr = getLocalDateStr(baseDate);

  const members = appData.familyMembers || [];
  const currIdx = members.findIndex((m) => m.name === currentItem.asignadoA);
  const nextMember = members[(currIdx + 1) % members.length] || members[0];

  const newVisit = {
    id: "c-vq-" + Date.now(),
    titulo: `Visita Quincenal Carlos (${nextDateStr})`,
    frecuencia: "Cada 15 días",
    fecha: nextDateStr,
    hora: currentItem.hora || "02:30 PM",
    asignadoA: nextMember.name,
    estado: "Programada",
    notas: `Programada en demo local 15 días después del turno de ${currentItem.asignadoA}`,
    creadoPor: currentUser.name,
    actualizadoEn: new Date().toISOString().slice(0, 16).replace("T", " ")
  };

  list.push(newVisit);
  saveData(`Programó siguiente visita quincenal (+15 días: ${nextDateStr}) para ${nextMember.name}`, "Carlos", "Visitas Quincenales");
}

function getModuleDef(profileKey, moduleKey) {
  const list = profileKey === "mama" ? MAMA_MODULES : CARLOS_MODULES;
  return list.find((m) => m.key === moduleKey) || list[0];
}

function openItemModal(profileKey, moduleKey, itemId = "", preselectedMember = "", allowManualTargetSelect = false) {
  const modDef = getModuleDef(profileKey, moduleKey);
  document.getElementById("item-profile").value = profileKey;
  document.getElementById("item-module").value = moduleKey;
  document.getElementById("item-id").value = itemId;

  const manualGroup = document.getElementById("group-manual-target");
  if (manualGroup) {
    if (allowManualTargetSelect && !itemId) {
      manualGroup.classList.remove("hidden");
      document.getElementById("manual-select-profile").value = profileKey;
      updateManualModuleOptions(moduleKey);
    } else {
      manualGroup.classList.add("hidden");
    }
  }

  const selectAsignado = document.getElementById("item-asignado");
  selectAsignado.innerHTML = (appData.familyMembers || []).map((m) =>
    `<option value="${m.name}">${m.name} (${m.role})</option>`
  ).join("");

  document.getElementById("label-extra1").textContent = modDef.extraLabel || "Detalle / Valor";
  document.getElementById("item-extra1").placeholder = modDef.extraPlaceholder || "";

  const quincenalGroup = document.getElementById("group-quincenal");
  if (modDef.isQuincenal) {
    quincenalGroup.classList.remove("hidden");
  } else {
    quincenalGroup.classList.add("hidden");
    document.getElementById("item-auto-quincena").checked = false;
  }

  if (itemId) {
    const list = appData[profileKey][moduleKey] || [];
    const existing = list.find((x) => x.id === itemId);
    if (existing) {
      document.getElementById("modal-title").textContent = `Editar en ${modDef.title} (Local)`;
      document.getElementById("item-titulo").value = existing.titulo || "";
      selectAsignado.value = existing.asignadoA || currentUser.name;
      document.getElementById("item-estado").value = existing.estado || "Pendiente";
      document.getElementById("item-fecha").value = existing.fecha || getLocalDateStr(new Date());
      document.getElementById("item-extra1").value = existing[modDef.extraField] || "";
      document.getElementById("item-notas").value = existing.notas || "";
    }
  } else {
    const profileTitle = profileKey === "mama" ? "Mamá" : "Carlos";
    document.getElementById("modal-title").textContent = allowManualTargetSelect
      ? `+ Asignación de Prueba ${preselectedMember ? "para " + preselectedMember : ""}`
      : `+ Agregar en ${modDef.title} (${profileTitle})`;
    document.getElementById("item-titulo").value = "";
    selectAsignado.value = preselectedMember || (currentProfile === "asignaciones" && selectedMemberFilter !== "ALL" ? selectedMemberFilter : currentUser.name);
    document.getElementById("item-estado").value = modDef.isQuincenal ? "Programada" : "Pendiente";
    document.getElementById("item-fecha").value = offsetDateStr(3);
    document.getElementById("item-extra1").value = modDef.isQuincenal ? "02:30 PM" : "";
    document.getElementById("item-notas").value = "";
  }

  document.getElementById("item-modal").classList.remove("hidden");
}

function updateManualModuleOptions(selectedModuleKey = "") {
  const profKey = document.getElementById("manual-select-profile").value;
  document.getElementById("item-profile").value = profKey;
  const mods = profKey === "mama" ? MAMA_MODULES : CARLOS_MODULES;
  const modSelect = document.getElementById("manual-select-module");
  modSelect.innerHTML = mods.map((m) => `<option value="${m.key}">${m.icon} ${m.title}</option>`).join("");
  if (selectedModuleKey && mods.some((m) => m.key === selectedModuleKey)) {
    modSelect.value = selectedModuleKey;
  }
  onManualModuleChange();
}

function onManualModuleChange() {
  const profKey = document.getElementById("manual-select-profile").value;
  const modKey = document.getElementById("manual-select-module").value;
  document.getElementById("item-profile").value = profKey;
  document.getElementById("item-module").value = modKey;
  const modDef = getModuleDef(profKey, modKey);
  document.getElementById("label-extra1").textContent = modDef.extraLabel || "Detalle / Valor";
  document.getElementById("item-extra1").placeholder = modDef.extraPlaceholder || "";
  const quincenalGroup = document.getElementById("group-quincenal");
  if (modDef.isQuincenal) {
    quincenalGroup.classList.remove("hidden");
  } else {
    quincenalGroup.classList.add("hidden");
    document.getElementById("item-auto-quincena").checked = false;
  }
}

function openManualAssignModal(memberName = "", defaultProfile = "mama") {
  const targetMember = memberName || (activeIndividualMember !== "ALL_COLUMNS" ? activeIndividualMember : currentUser.name);
  const firstMod = defaultProfile === "carlos" ? CARLOS_MODULES[0].key : MAMA_MODULES[0].key;
  openItemModal(defaultProfile, firstMod, "", targetMember, true);
}

function closeItemModal() {
  document.getElementById("item-modal").classList.add("hidden");
}

function setupModalEvents() {
  const form = document.getElementById("item-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const profileKey = document.getElementById("item-profile").value;
    const moduleKey = document.getElementById("item-module").value;
    const itemId = document.getElementById("item-id").value;
    const modDef = getModuleDef(profileKey, moduleKey);

    const titulo = document.getElementById("item-titulo").value.trim();
    const asignadoA = document.getElementById("item-asignado").value;
    const estado = document.getElementById("item-estado").value;
    const fecha = document.getElementById("item-fecha").value;
    const extraVal = document.getElementById("item-extra1").value.trim();
    const notas = document.getElementById("item-notas").value.trim();
    const autoQuincena = document.getElementById("item-auto-quincena").checked;
    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");

    appData[profileKey][moduleKey] = appData[profileKey][moduleKey] || [];
    const list = appData[profileKey][moduleKey];

    if (itemId) {
      const existing = list.find((x) => x.id === itemId);
      if (existing) {
        existing.titulo = titulo;
        existing.asignadoA = asignadoA;
        existing.estado = estado;
        existing.fecha = fecha;
        existing[modDef.extraField] = extraVal;
        existing.notas = notas;
        existing.actualizadoEn = nowStr;
      }
      closeItemModal();
      saveData(`Actualizó en local '${titulo}' (Asignado a ${asignadoA})`, profileKey === "mama" ? "Mamá" : "Carlos", modDef.title);
    } else {
      const newItem = {
        id: `${profileKey.charAt(0)}-${Date.now()}`,
        titulo,
        asignadoA,
        estado,
        fecha,
        notas,
        creadoPor: currentUser.name,
        actualizadoEn: nowStr
      };
      newItem[modDef.extraField] = extraVal;
      if (modDef.isQuincenal) {
        newItem.frecuencia = "Cada 15 días";
      }
      list.push(newItem);

      if (modDef.isQuincenal && autoQuincena) {
        const d = new Date(fecha + "T12:00:00");
        d.setDate(d.getDate() + 15);
        const nextDate = getLocalDateStr(d);
        const members = appData.familyMembers || [];
        const currIdx = members.findIndex((m) => m.name === asignadoA);
        const nextMember = members[(currIdx + 1) % members.length] || members[0];
        list.push({
          id: `c-vq-${Date.now() + 1}`,
          titulo: `${titulo} (Siguiente Quincena)`,
          frecuencia: "Cada 15 días",
          fecha: nextDate,
          hora: extraVal || "02:30 PM",
          asignadoA: nextMember.name,
          estado: "Programada",
          notas: `Generada localmente cada 15 días después de ${asignadoA}`,
          creadoPor: currentUser.name,
          actualizadoEn: nowStr
        });
      }

      closeItemModal();
      saveData(`Agregó en local '${titulo}' asignado a ${asignadoA}`, profileKey === "mama" ? "Mamá" : "Carlos", modDef.title);
    }
  });
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ============================================================================
// SISTEMA DE ALARMA SONORA PERSISTENTE (MODO PRUEBA LOCAL)
// ============================================================================
const ALARM_HOUR_SHARP = 8;
let alarmAudioCtx = null;
let alarmLoopInterval = null;
let currentlyRingingAlarms = [];
let isTestAlarmActive = false;
let alarmSystemInitialized = false;

function initAlarmSystem() {
  if (alarmSystemInitialized) return;
  alarmSystemInitialized = true;

  const unlockAudio = () => {
    try {
      if (!alarmAudioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) alarmAudioCtx = new AudioContextClass();
      }
      if (alarmAudioCtx && alarmAudioCtx.state === "suspended") {
        alarmAudioCtx.resume();
      }
    } catch (e) {}
  };
  document.addEventListener("click", unlockAudio, { once: false });
  document.addEventListener("keydown", unlockAudio, { once: false });

  checkScheduledAlarms();
  setInterval(checkScheduledAlarms, 15000);
}

function checkScheduledAlarms() {
  if (!appData || isTestAlarmActive) return;

  const now = new Date();
  if (now.getHours() < ALARM_HOUR_SHARP) return;

  const todayStr = getLocalDateStr(now);
  const tomorrowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const tomorrowStr = getLocalDateStr(tomorrowDate);

  appData.acknowledgedAlarms = appData.acknowledgedAlarms || {};
  const localAck = JSON.parse(localStorage.getItem(DEMO_ACK_KEY) || "{}");

  const dueAlarms = [];
  getAllTasksFlat().forEach((entry) => {
    const it = entry.item;
    if (!it.fecha || it.estado === "Completado") return;

    if (it.fecha === tomorrowStr) {
      const ackKey = `${it.id}_24h_${it.fecha}`;
      if (!appData.acknowledgedAlarms[ackKey] && !localAck[ackKey]) {
        dueAlarms.push({
          ackKey,
          type: "24H_BEFORE",
          typeLabel: "⏰ FALTAN 24 HORAS (MAÑANA) • ALERTA 8:00 AM",
          entry
        });
      }
    }

    if (it.fecha === todayStr) {
      const ackKey = `${it.id}_day_${it.fecha}`;
      if (!appData.acknowledgedAlarms[ackKey] && !localAck[ackKey]) {
        dueAlarms.push({
          ackKey,
          type: "SAME_DAY",
          typeLabel: "🚨 HOY ES EL DÍA DE LA ASIGNACIÓN • 8:00 AM",
          entry
        });
      }
    }
  });

  if (dueAlarms.length > 0) {
    currentlyRingingAlarms = dueAlarms;
    showPersistentAlarmOverlay(dueAlarms, false);
  }
}

function showPersistentAlarmOverlay(alarmsList, isTest) {
  const modal = document.getElementById("alarm-modal");
  const listContainer = document.getElementById("alarm-items-list");
  const badge = document.getElementById("alarm-type-badge");
  if (!modal || !listContainer || !badge) return;

  badge.textContent = isTest
    ? "MODO PRUEBA • ALARMA PERSISTENTE 8:00 AM / -24 HORAS"
    : "NOTIFICACIÓN OBLIGATORIA • 8:00 AM EN PUNTO";

  listContainer.innerHTML = alarmsList.map((al) => {
    const t = al.entry.item;
    const extra = t.monto || t.lugar || t.entidad || t.hora || t.prioridad || t.categoria || "";
    const rowClass = al.type === "SAME_DAY" ? "alarm-item-row same-day" : "alarm-item-row";
    return `
      <div class="${rowClass}">
        <span class="alarm-item-tag">${escapeHtml(al.typeLabel)}</span>
        <div class="alarm-item-title">${escapeHtml(al.entry.profileLabel)} (${escapeHtml(al.entry.moduleTitle)}): ${escapeHtml(t.titulo)}</div>
        <div class="alarm-item-meta">
          👤 Responsable: <strong>${escapeHtml(t.asignadoA)}</strong> &nbsp;|&nbsp;
          📅 Fecha límite: <strong>${escapeHtml(t.fecha)}</strong>
          ${extra ? ` &nbsp;|&nbsp; 📌 ${escapeHtml(extra)}` : ""}
        </div>
      </div>
    `;
  }).join("");

  modal.classList.remove("hidden");
  startContinuousAlarmSound();
}

function playSingleAlarmChime() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!alarmAudioCtx) alarmAudioCtx = new AudioContextClass();
    if (alarmAudioCtx.state === "suspended") {
      alarmAudioCtx.resume();
    }

    const now = alarmAudioCtx.currentTime;
    const notes = [880, 1108.73, 880, 1318.51];
    notes.forEach((freq, idx) => {
      const osc = alarmAudioCtx.createOscillator();
      const gain = alarmAudioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.22);

      gain.gain.setValueAtTime(0.001, now + idx * 0.22);
      gain.gain.exponentialRampToValueAtTime(0.35, now + idx * 0.22 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.22 + 0.19);

      osc.connect(gain);
      gain.connect(alarmAudioCtx.destination);
      osc.start(now + idx * 0.22);
      osc.stop(now + idx * 0.22 + 0.2);
    });
  } catch (e) {}
}

function startContinuousAlarmSound() {
  if (alarmLoopInterval) return;
  playSingleAlarmChime();
  alarmLoopInterval = setInterval(playSingleAlarmChime, 1800);
}

function stopContinuousAlarmSound() {
  if (alarmLoopInterval) {
    clearInterval(alarmLoopInterval);
    alarmLoopInterval = null;
  }
}

function acknowledgeActiveAlarms() {
  stopContinuousAlarmSound();
  const modal = document.getElementById("alarm-modal");
  if (modal) modal.classList.add("hidden");

  if (isTestAlarmActive) {
    isTestAlarmActive = false;
    currentlyRingingAlarms = [];
    return;
  }

  if (currentlyRingingAlarms.length > 0) {
    appData.acknowledgedAlarms = appData.acknowledgedAlarms || {};
    const localAck = JSON.parse(localStorage.getItem(DEMO_ACK_KEY) || "{}");
    const stamp = new Date().toISOString().slice(0, 16).replace("T", " ");
    const titles = [];

    currentlyRingingAlarms.forEach((al) => {
      appData.acknowledgedAlarms[al.ackKey] = { acceptedBy: currentUser.name, acceptedAt: stamp };
      localAck[al.ackKey] = true;
      titles.push(`${al.entry.profileLabel}: ${al.entry.item.titulo}`);
    });

    localStorage.setItem(DEMO_ACK_KEY, JSON.stringify(localAck));
    currentlyRingingAlarms = [];
    saveData(`Confirmó (ACEPTAR) alarma local: ${titles.join("; ")}`, "Alertas 8:00 AM", "Notificaciones");
  }
}

function triggerTestAlarm() {
  isTestAlarmActive = true;
  const all = getAllTasksFlat();
  const sampleEntry = all[0] || {
    profileLabel: "Mamá",
    moduleTitle: "Cuota Alimentaria",
    item: {
      id: "demo-test-1",
      titulo: "Ejemplo de Asignación Programada",
      asignadoA: currentUser.name,
      fecha: getLocalDateStr(new Date()),
      monto: "$ 280.000"
    }
  };

  showPersistentAlarmOverlay([
    {
      ackKey: "test_24h",
      type: "24H_BEFORE",
      typeLabel: "⏰ PRUEBA ALERTA #1 • 24 HORAS ANTES (8:00 AM)",
      entry: sampleEntry
    },
    {
      ackKey: "test_day",
      type: "SAME_DAY",
      typeLabel: "🚨 PRUEBA ALERTA #2 • DÍA DE LA ASIGNACIÓN (8:00 AM EN PUNTO)",
      entry: sampleEntry
    }
  ], true);
}
