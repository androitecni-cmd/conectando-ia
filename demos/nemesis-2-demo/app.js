// Controlador Visual de Némesis CRM · Versión de Prueba (Demo).
// 100% desconectado de servidores externos, telefonía real, Firebase y Google Sheets.

const ESTADOS = ['No contactado', 'Volver a llamar', 'No le interesa', 'Visita agendada', 'Ventas'];
const MEDIOS_BASE = ['Llamada', 'WhatsApp', 'Visita', 'Correo', 'Otro'];
const NICHOS_DEMO = ['Restaurantes', 'Odontología', 'Gimnasios', 'Inmobiliarias', 'Ferreterías', 'Veterinarias', 'Estética y Spa', 'Automotriz'];

const TEMAS = [
  {
    id: 'clasico',
    nombre: 'Clásico',
    descripcion: 'El diseño original claro, limpio y minimalista en tonos blanco y azul.',
    colores: ['#f5f7fb', '#ffffff', '#2563eb', '#16a34a', '#1f2937']
  },
  {
    id: 'nemesis',
    nombre: 'Némesis (Dark Premium Gold)',
    descripcion: 'Estilo oscuro profundo con acentos dorados y brillos azul neón.',
    colores: ['#050a18', '#0f285a', '#f59e0b', '#fde68a', '#ffffff']
  },
  {
    id: 'esmeralda',
    nombre: 'Esmeralda (Emerald Premium)',
    descripcion: 'Fondo verde bosque profundo con bordes y brillos en verde esmeralda neón.',
    colores: ['#031a11', '#064e3b', '#10b981', '#a7f3d0', '#ffffff']
  },
  {
    id: 'cyber',
    nombre: 'Cyber Blue',
    descripcion: 'Estilo tecnológico en azul marino profundo con destellos cian eléctrico.',
    colores: ['#030d22', '#0c4a6e', '#06b6d4', '#bae6fd', '#ffffff']
  },
  {
    id: 'rojo',
    nombre: 'Black & Red',
    descripcion: 'Acabado carbono oscuro con energía e iluminación en rojo carmesí.',
    colores: ['#0c0809', '#27272a', '#dc2626', '#f87171', '#ffffff']
  }
];

// Datos ficticios para las vistas demostrativas de Landing IA y Equipo Multiusuario
const LANDING_FICTICIOS_DEMO = [
  {
    id: 'lp_demo_1',
    nombre: 'Bistro La Candelaria (Ficticio)',
    representante: 'Camilo Santamaría',
    telefono: '57 300 555 0191',
    correo: 'contacto@lacandelaria-demo.test',
    ciudad: 'Bogotá',
    nicho: 'Restaurantes',
    estado: 'Visita agendada',
    origen: 'Chat IA Ecosistema',
    ultimaInteraccion: 'Hoy · 10:25 AM',
    resumen: 'Solicitó demostración del CRM y automatización de reservas para 2 sedes.',
    interacciones: [
      { role: 'client', time: '10:21 AM', text: 'Hola, vi el video del ecosistema y me interesa organizar el seguimiento de reservas de mi restaurante.' },
      { role: 'maylo', time: '10:21 AM', text: '¡Bienvenido! Con gusto te ayudo. ¿Cuántas sedes manejas actualmente y en qué ciudad te encuentras?' },
      { role: 'client', time: '10:23 AM', text: 'Tenemos 2 sedes en Bogotá. Soy Camilo Santamaría, mi número es 300 555 0191.' },
      { role: 'maylo', time: '10:25 AM', text: 'Perfecto Camilo, ya registré tu solicitud prioritaria para agendarte una demostración personalizada.' }
    ]
  },
  {
    id: 'lp_demo_2',
    nombre: 'Clínica Estética Aura (Ficticio)',
    representante: 'Daniela Mejía',
    telefono: '57 311 555 0192',
    correo: 'gerencia@auraestetica-demo.test',
    ciudad: 'Medellín',
    nicho: 'Estética y Spa',
    estado: 'Contactado',
    origen: 'Chat IA Ecosistema',
    ultimaInteraccion: 'Ayer · 4:40 PM',
    resumen: 'Consultó por el módulo multiusuario para 3 recepcionistas.',
    interacciones: [
      { role: 'client', time: '4:36 PM', text: 'Buenas tardes, ¿el sistema permite tener varias recepcionistas llamando al tiempo?' },
      { role: 'maylo', time: '4:36 PM', text: '¡Sí! El módulo Equipo permite autorizar a cada asesora y asignarle su propia carpeta de prospectos.' },
      { role: 'client', time: '4:40 PM', text: 'Excelente, déjame información al correo gerencia@auraestetica-demo.test, hablas con Daniela Mejía.' }
    ]
  },
  {
    id: 'lp_demo_3',
    nombre: 'Ferretería Central del Valle (Ficticio)',
    representante: 'Rodrigo Salcedo',
    telefono: '57 315 555 0193',
    correo: 'ventas@centralvalle-demo.test',
    ciudad: 'Cali',
    nicho: 'Ferreterías',
    estado: 'No contactado',
    origen: 'Formulario Web',
    ultimaInteraccion: 'Ayer · 11:10 AM',
    resumen: 'Dejó sus datos en el formulario de la página principal para cotización.',
    interacciones: []
  }
];

const EQUIPO_FICTICIO_DEMO = [
  { nombre: 'Coordinador Comercial (Ficticio)', email: 'coordinador@empresa-demo.test', rol: 'admin', online: true, autorizado: true, vistaActual: 'equipo', actividad: 'Hace unos segundos', hojaNombre: 'Base General Demo (20 prospectos)' },
  { nombre: 'Ana María Martínez (Ficticio)', email: 'asesor1@empresa-demo.test', rol: 'vendedor', online: true, autorizado: true, vistaActual: 'clientes', actividad: 'Hace 2 min', hojaNombre: 'Ruta Comercial Norte (Demo)' },
  { nombre: 'Carlos Alberto Ruiz (Ficticio)', email: 'asesor2@empresa-demo.test', rol: 'vendedor', online: false, autorizado: true, vistaActual: 'pendientes', actividad: 'Hace 3 h', hojaNombre: 'Ruta Comercial Sur (Demo)' },
  { nombre: 'Laura Fernanda Gómez (Ficticio)', email: 'nuevo.ingreso@empresa-demo.test', rol: 'vendedor', online: false, autorizado: false, vistaActual: 'espera', actividad: 'Hace 15 min', hojaNombre: '' }
];

const CARPETAS_FICTICIAS_DEMO = [
  { id: 'c_demo_1', nombre: 'Ruta Comercial Norte (Ficticia)', detalle: 'Hoja demostrativa · 120 prospectos asignados' },
  { id: 'c_demo_2', nombre: 'Ruta Comercial Sur (Ficticia)', detalle: 'Hoja demostrativa · 95 prospectos asignados' }
];

const MENSAJES_BLOQUEO = {
  'nuevo-cliente': {
    icono: '🔒',
    titulo: 'Creación de clientes deshabilitada en Demo',
    desc: 'Esta versión demostrativa incluye 20 clientes ficticios precargados para explorar la interfaz. No permite agregar prospectos propios ni bases externas.'
  },
  'crm-externo': {
    icono: '🚫',
    titulo: 'Integración de CRM externo bloqueada',
    desc: 'En la versión de prueba están desconectadas las importaciones desde Google Sheets, Google Drive, archivos CSV y copias JSON para impedir la carga de bases propias.'
  },
  'exportar': {
    icono: '🛡️',
    titulo: 'Descarga y exportación deshabilitadas',
    desc: 'La exportación de copias de seguridad (.json y .csv) está disponible únicamente en la versión completa de Némesis 2.'
  },
  'editar-cliente': {
    icono: '🔒',
    titulo: 'Edición y borrado protegidos en Demo',
    desc: 'Los datos base de los 20 clientes ficticios están protegidos en esta demostración. Puedes probar abajo el registro rápido de estados para ver cómo se actualiza el embudo.'
  },
  'adb': {
    icono: '📱',
    titulo: 'Telefonía por Celular desconectada en Demo',
    desc: 'Todas las conexiones por USB/Wi-Fi con teléfonos móviles y mensajería directa están totalmente desconectadas en esta versión visual de prueba.'
  },
  'landing': {
    icono: '🤖',
    titulo: 'Conexión en vivo de Landing IA deshabilitada',
    desc: 'Estás viendo una vista previa visual con conversaciones ficticias. La sincronización en vivo con Google Drive y el asistente IA es exclusiva de la versión completa.'
  },
  'equipo': {
    icono: '👥',
    titulo: 'Gestión Multiusuario en modo solo lectura',
    desc: 'Estás viendo una demostración visual del Panel de Equipo. Autorizar vendedores reales y asignar hojas de Google Sheets requiere la versión completa.'
  },
  'config': {
    icono: '⚙️',
    titulo: 'Parámetros de conexión bloqueados en Demo',
    desc: 'En esta versión de prueba puedes cambiar libremente entre los 5 temas visuales, pero los webhooks, marcas y listas personalizadas están restringidos.'
  }
};

const Config = {
  cargar() {
    try {
      const g = JSON.parse(localStorage.getItem('nemesis_demo_tema_v1') || '{}');
      return {
        nombreApp: 'Némesis',
        subtituloApp: 'CRM · DEMO',
        prefijoPais: '57',
        tema: TEMAS.some(x => x.id === g.tema) ? g.tema : 'nemesis',
        nichosExtra: [...NICHOS_DEMO],
        medios: [...MEDIOS_BASE]
      };
    } catch {
      return {
        nombreApp: 'Némesis',
        subtituloApp: 'CRM · DEMO',
        prefijoPais: '57',
        tema: 'nemesis',
        nichosExtra: [...NICHOS_DEMO],
        medios: [...MEDIOS_BASE]
      };
    }
  },
  guardarTema(temaId) {
    try { localStorage.setItem('nemesis_demo_tema_v1', JSON.stringify({ tema: temaId })); } catch {}
    aplicarConfigVisual();
  }
};

let cfgActual = Config.cargar();
let subvistaConfig = 'temas';
let vista = 'panel';
let clienteActual = null;
let landingActual = null;
const filtros = { texto: '', estado: '', nicho: '' };
const filtrosLanding = { texto: '', estado: '', origen: '' };

function aplicarConfigVisual() {
  cfgActual = Config.cargar();
  document.body.dataset.tema = cfgActual.tema;
}
aplicarConfigVisual();

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const fmt = f => (f ? f.split('-').reverse().join('/') : '');
const slug = e => (e || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-');

function normalizarEstado(e) {
  if (!e) return 'No contactado';
  const s = String(e).trim().toLowerCase();
  if (s === 'nuevo' || s.includes('sin contactar') || s.includes('no contactado')) return 'No contactado';
  if (s.includes('venta') || s.includes('vendido') || s.includes('cerrad') || s.includes('facturad')) return 'Ventas';
  if (s.includes('volver') || s.includes('reintentar')) return 'Volver a llamar';
  if (s.includes('visita') || s.includes('agenda') || s.includes('cita')) return 'Visita agendada';
  if (s.includes('no') || s.includes('rechaz') || s.includes('no le interesa') || s.includes('no interesado')) return 'No le interesa';
  if (s.includes('interesado') || s.includes('contactado')) return 'Volver a llamar';
  return e;
}

function mostrarBloqueoDemo(clave = 'crm-externo') {
  const info = MENSAJES_BLOQUEO[clave] || MENSAJES_BLOQUEO['crm-externo'];
  $('#iconoBloqueoDemo').textContent = info.icono;
  $('#tituloBloqueoDemo').textContent = info.titulo;
  $('#descBloqueoDemo').textContent = info.desc;
  const dlg = $('#dlgBloqueoDemo');
  if (dlg && !dlg.open) dlg.showModal();
}

$('#btnCerrarBloqueoDemo').addEventListener('click', () => $('#dlgBloqueoDemo').close());
$('#dlgBloqueoDemo').addEventListener('click', e => {
  if (e.target === $('#dlgBloqueoDemo')) $('#dlgBloqueoDemo').close();
});

function nichos() {
  const todos = [...cfgActual.nichosExtra, ...Datos.clientes().map(c => c.nicho).filter(Boolean)];
  return [...new Set(todos)].sort((a, b) => a.localeCompare(b, 'es'));
}

function ir(v, id) {
  vista = v;
  if (vista === 'landing-detalle') {
    landingActual = id || null;
  } else {
    clienteActual = id || null;
  }
  render();
  window.scrollTo(0, 0);
}

function render() {
  if (vista === 'detalle' && !Datos.cliente(clienteActual)) vista = 'clientes';
  if (vista === 'landing-detalle' && !LANDING_FICTICIOS_DEMO.some(x => x.id === landingActual)) vista = 'landing';
  const btnNuevo = $('#nuevoCliente');
  if (btnNuevo) btnNuevo.style.display = (vista === 'landing' || vista === 'landing-detalle' || vista === 'equipo' || vista === 'ventas') ? 'none' : '';
  document.querySelectorAll('nav button, #btnConfigurar').forEach(b =>
    b.classList.toggle('activo',
      b.dataset.vista === vista
      || (vista === 'ventas' && b.dataset.vista === 'panel')
      || (vista === 'detalle' && b.dataset.vista === 'clientes')
      || (vista === 'landing-detalle' && b.dataset.vista === 'landing')
    ));
  const html = {
    panel: vistaPanel,
    ventas: vistaVentasDemo,
    clientes: vistaClientes,
    pendientes: vistaPendientes,
    detalle: vistaDetalle,
    configurar: vistaConfigurar,
    equipo: vistaEquipoDemo,
    landing: vistaLandingDemo,
    'landing-detalle': vistaLandingDetalleDemo
  }[vista]();
  $('#contenido').innerHTML = html;
}

const ICONOS_TARJETA = {
  '': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  'No contactado': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 14 14"/></svg>`,
  'Volver a llamar': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  'No le interesa': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
  'Visita agendada': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></svg>`,
  'Ventas': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`
};

function tarjeta(titulo, valor, filtro) {
  const cls = filtro ? `t-${slug(filtro)}` : 't-total';
  const ico = ICONOS_TARJETA[filtro] || ICONOS_TARJETA[''];
  return `<button class="tarjeta ${cls}" data-filtro-estado="${esc(filtro)}">
    <span class="ico-tarjeta">${ico}</span>
    <div><b>${valor}</b><span>${esc(titulo)}</span></div>
  </button>`;
}

function bannerDemoSuperior() {
  return `<div class="banner-demo">
    <div>🧪 <strong>Versión de Demostración Visual:</strong> Explora los menús con <b>20 clientes ficticios</b>. Las conexiones externas, telefonía y carga de CRM propio están deshabilitadas.</div>
    <button type="button" class="mini primario" data-accion="restaurar-demo" title="Volver a los estados originales de los 20 clientes de prueba">🔄 Reiniciar Demo</button>
  </div>`;
}

function vistaPanel() {
  const cs = Datos.clientes().map(c => ({ ...c, estado: normalizarEstado(c.estado) }));
  const esClasico = cfgActual.tema === 'clasico';
  const porNicho = {};
  cs.forEach(c => {
    const n = c.nicho || 'Sin nicho';
    porNicho[n] = porNicho[n] || { total: 0, agendadas: 0, volver: 0, noContactados: 0, ventas: 0 };
    porNicho[n].total++;
    if (c.estado === 'Visita agendada') porNicho[n].agendadas++;
    if (c.estado === 'Volver a llamar') porNicho[n].volver++;
    if (c.estado === 'No contactado') porNicho[n].noContactados++;
    if (c.estado === 'Ventas') porNicho[n].ventas++;
  });
  const filas = Object.entries(porNicho)
    .sort((a, b) => b[1].total - a[1].total)
    .map(([n, v]) => `<tr><td class="td-nicho-titulo">${esClasico ? '' : '<span style="color:var(--dorado);margin-right:8px">◆</span>'}${esc(n)}</td><td data-label="Total">${v.total}</td><td data-label="Visitas" style="color:#10b981;font-weight:600">${v.agendadas}</td><td data-label="Volver" style="color:#f59e0b">${v.volver}</td><td data-label="Nuevos" style="color:var(--suave)">${v.noContactados}</td><td data-label="Ventas" style="color:#fde047;font-weight:700">${v.ventas}</td></tr>`)
    .join('');

  return `
    ${bannerDemoSuperior()}
    <h2>${esClasico ? 'Resumen de llamadas y prospectos' : '<span class="ico-sec">📊</span> Resumen de llamadas y prospectos'}</h2>
    <section class="tarjetas">
      ${tarjeta('Clientes (Demo)', cs.length, '')}
      ${ESTADOS.map(e => tarjeta(e, cs.filter(c => c.estado === e).length, e)).join('')}
    </section>
    <h2>${esClasico ? 'Por nicho' : '<span class="ico-sec">❖</span> Por nicho'}</h2>
    <table class="tabla">
      <thead><tr><th>${esClasico ? 'Nicho' : '🏷️ Nicho'}</th><th>${esClasico ? 'Total' : '👥 Total'}</th><th>${esClasico ? 'Visitas Agendadas' : '📅 Visitas Agendadas'}</th><th>${esClasico ? 'Volver a llamar' : '🔄 Volver a llamar'}</th><th>${esClasico ? 'No contactados' : '⏳ No contactados'}</th><th>${esClasico ? 'Ventas' : '💰 Ventas'}</th></tr></thead>
      <tbody>${filas}</tbody>
    </table>
    ${bloqueRespaldoDemo()}`;
}

function numValorVenta(v) {
  const n = Number(String(v ?? '').replace(/[^\d]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

function fmtMoneda(v) {
  const n = numValorVenta(v);
  return n ? '$ ' + n.toLocaleString('es-CO') : '$ 0';
}

function evaluarFactibilidadVenta(c) {
  const v = c.venta || {};
  const ch = v.checklist || {};
  const puntos = [!!ch.datos, !!ch.acuerdo, !!ch.pago, !!ch.entrega];
  const cumplidos = puntos.filter(Boolean).length;
  return { cumplidos, total: 4, factible: cumplidos === 4 };
}

function vistaVentasDemo() {
  const ventas = Datos.clientes().filter(c => normalizarEstado(c.estado) === 'Ventas');
  const totalMonto = ventas.reduce((acc, c) => acc + numValorVenta(c.venta && c.venta.valor), 0);
  const totalFactibles = ventas.filter(c => evaluarFactibilidadVenta(c).factible).length;

  const listaHtml = ventas.map(c => {
    const v = c.venta || {};
    const ev = evaluarFactibilidadVenta(c);
    return `
      <article class="fila" data-cliente="${esc(c.id)}">
        <div style="min-width:0;flex:1;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <strong class="nombre-negocio">${esc(c.nombre)}</strong>
            <span class="pill-factibilidad ${ev.factible ? 'ok' : 'pend'}">${ev.factible ? '✅ Venta 100% Factible' : `⏳ Factibilidad ${ev.cumplidos}/4`}</span>
          </div>
          <div class="dueno-fila">👤 <strong>${esc(c.representante)}</strong> · 🪪 NIT: <strong>${esc(c.nit || '—')}</strong></div>
          <small>📦 <b>${esc(v.producto || 'Plan Demo')}</b> · 💵 <b>${fmtMoneda(v.valor)}</b> · ${esc(v.estadoPago || '')}</small>
          ${v.notas ? `<small style="color:var(--dorado);">📝 ${esc(v.notas)}</small>` : ''}
        </div>
        <div class="derecha">
          <span class="estado ventas">💰 Ventas</span>
          <small>${fmt(v.fechaCierre || c.fechaRegistro)}</small>
        </div>
      </article>`;
  }).join('') || '<p class="vacio">Sin ventas demostrativas activas.</p>';

  return `
    ${bannerDemoSuperior()}
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;">
      <div>
        <button class="volver" data-accion="ir-panel" style="margin-bottom:6px;">← Volver al Panel</button>
        <h2 style="margin:0;"><span class="ico-sec">💰</span> Ventas y Requisitos de Factibilidad (Vista Demo)</h2>
      </div>
      <button type="button" class="btn-bloqueado" data-bloqueo-demo="nuevo-cliente">🔒 + Registrar Venta Propia (Pro)</button>
    </div>
    <div class="venta-kpis">
      <div class="venta-kpi"><b>${ventas.length}</b><span>💰 Ventas demostrativas</span></div>
      <div class="venta-kpi"><b>${totalFactibles}</b><span>✅ Ventas 100% factibles (4/4)</span></div>
      <div class="venta-kpi"><b>${fmtMoneda(totalMonto)}</b><span>💵 Valor demostrativo</span></div>
    </div>
    <div>${listaHtml}</div>
  `;
}

function bloqueRespaldoDemo() {
  const esClasico = cfgActual.tema === 'clasico';
  return `<h2>${esClasico ? 'Integración CRM y Copias de seguridad' : '<span class="ico-sec">🛡️</span> Integración CRM y Copias de seguridad'}</h2>
    <div class="botones">
      <button type="button" class="btn-bloqueado" data-bloqueo-demo="crm-externo">🔒 Sincronizar Google Sheets</button>
      <button type="button" class="btn-bloqueado" data-bloqueo-demo="crm-externo">🔒 Importar CRM / Drive / CSV</button>
      <button type="button" class="btn-bloqueado" data-bloqueo-demo="exportar">🔒 Descargar copia</button>
    </div>
    <p class="nota">🔒 En esta <b>Versión Demo</b> no se permite vincular hojas de cálculo propias ni importar bases de datos externas.</p>`;
}

/* ---------- Lista de 20 clientes ficticios ---------- */
function vistaClientes() {
  return `
    ${bannerDemoSuperior()}
    <div class="filtros">
      <input id="fTexto" type="search" placeholder="Buscar entre los 20 clientes ficticios por nombre, ciudad o teléfono…" value="${esc(filtros.texto)}">
      <select id="fEstado"><option value="">Todos los estados</option>
        ${ESTADOS.map(e => `<option ${filtros.estado === e ? 'selected' : ''}>${e}</option>`).join('')}</select>
      <select id="fNicho"><option value="">Todos los nichos</option>
        ${nichos().map(n => `<option ${filtros.nicho === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
    </div>
    <div id="lista">${listaClientes()}</div>`;
}

function listaClientes() {
  const t = filtros.texto.toLowerCase();
  const cs = Datos.clientes()
    .map(c => ({ ...c, estado: normalizarEstado(c.estado) }))
    .filter(c => (!filtros.estado || c.estado === filtros.estado)
      && (!filtros.nicho || c.nicho === filtros.nicho)
      && (!t || [c.nombre, c.representante, c.telefono, c.ciudad, c.correo].some(v => (v || '').toLowerCase().includes(t))))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  if (!cs.length) return '<p class="vacio">No hay clientes ficticios que coincidan con el filtro seleccionado.</p>';
  return cs.map(c => filaCliente(c)).join('');
}

function filaCliente(c, extra = '') {
  const u = Datos.ultimoContacto(c.id);
  const est = normalizarEstado(c.estado);
  const tel = c.telefono || c.whatsapp || '';
  const dirTxt = [c.direccion, c.ciudad].filter(Boolean).join(' · ') || 'Sin dirección registrada';
  const meta1 = [c.nicho, tel ? `📞 ${esc(tel)}` : ''].filter(Boolean).join(' · ') || '—';
  const duenoHtml = c.representante ? `<div class="dueno-fila" title="Dueño / Representante ficticio">👤 <strong>${esc(c.representante)}</strong></div>` : '';
  return `<article class="fila" data-cliente="${c.id}">
    <div><strong class="nombre-negocio">${esc(c.nombre)}</strong>
      ${duenoHtml}
      <small>${meta1}</small>
      <small class="fila-dir"><span>📍 ${esc(dirTxt)}</span></small>${extra}</div>
    <div class="derecha"><span class="estado ${slug(est)}">${esc(est)}</span>
      <small>${u ? 'Último: ' + fmt(u.fecha) : 'Sin llamadas previas'}</small></div>
  </article>`;
}

/* ---------- Pendientes ---------- */
function vistaPendientes() {
  const h = hoy();
  const cs = Datos.clientes().map(c => ({ ...c, estado: normalizarEstado(c.estado) }));

  const visitas = cs.filter(c => c.estado === 'Visita agendada');
  const porVolver = cs.filter(c => c.estado === 'Volver a llamar');

  const seguimientos = cs
    .filter(c => c.estado !== 'No le interesa')
    .map(c => ({ c, k: Datos.ultimoContacto(c.id) }))
    .filter(x => x.k && x.k.fechaProximo)
    .sort((a, b) => a.k.fechaProximo.localeCompare(b.k.fechaProximo));

  const sinContactar = cs.filter(c => c.estado === 'No contactado');

  const filasSeg = seguimientos.map(({ c, k }) => {
    const cls = k.fechaProximo < h ? 'atrasado' : k.fechaProximo === h ? 'hoy' : '';
    const cuando = cls === 'atrasado' ? 'Atrasado' : cls === 'hoy' ? 'Hoy' : fmt(k.fechaProximo);
    return filaCliente(c, `<small class="proximo ${cls}">➜ ${esc(k.proximo || 'Seguimiento')} · ${cuando}</small>`);
  }).join('');

  return `
    ${bannerDemoSuperior()}
    <h2>📅 Visitas agendadas (${visitas.length})</h2>
    ${visitas.map(c => filaCliente(c)).join('') || '<p class="vacio">No hay visitas agendadas aún.</p>'}

    <h2>🔄 Volver a llamar (${porVolver.length})</h2>
    ${porVolver.map(c => filaCliente(c)).join('') || '<p class="vacio">No hay llamadas pendientes de reintento.</p>'}

    <h2>⏰ Seguimientos programados (${seguimientos.length})</h2>
    ${filasSeg || '<p class="vacio">No tienes seguimientos programados con fecha.</p>'}

    <h2>📇 No contactados (${sinContactar.length})</h2>
    ${sinContactar.map(c => filaCliente(c)).join('') || '<p class="vacio">¡Ya contactaste a todos los prospectos de prueba!</p>'}`;
}

/* ---------- Ficha del cliente ficticio ---------- */
function dato(nombre, valor) {
  return `<div><dt>${nombre}</dt><dd>${esc(valor) || '—'}</dd></div>`;
}

function vistaDetalle() {
  const c = Datos.cliente(clienteActual);
  const ks = Datos.contactos(c.id);
  const historial = ks.map(k => `
    <article class="contacto">
      <div class="contacto-cab"><strong>${fmt(k.fecha)} · ${esc(k.medio)}</strong></div>
      <p>${esc(k.resumen)}</p>
      ${k.proximo || k.fechaProximo ? `<p class="proximo">➜ ${esc(k.proximo || 'Seguimiento')}${k.fechaProximo ? ' (' + fmt(k.fechaProximo) + ')' : ''}</p>` : ''}
    </article>`).join('');

  return `
    <button class="volver" data-accion="volver">← Volver a los 20 clientes</button>
    <section class="ficha">
      <div class="ficha-cab"><h2>${esc(c.nombre)}</h2><span class="estado ${slug(normalizarEstado(c.estado))}">${esc(normalizarEstado(c.estado))}</span></div>
      <dl>
        ${c.representante ? dato('Dueño / Rep. legal', c.representante) : ''}
        ${dato('Teléfono (Ficticio)', c.telefono)}
        ${c.whatsapp ? dato('WhatsApp (Ficticio)', c.whatsapp) : ''}
        ${dato('Correo', c.correo)}
        ${dato('Dirección', c.direccion)}
        ${dato('Ciudad', c.ciudad)}
        ${dato('Nicho', c.nicho)}
        ${c.nit ? dato('NIT', c.nit) : ''}
        ${c.instagram ? dato('Instagram', c.instagram) : ''}
        ${dato('Fecha de registro', fmt(c.fechaRegistro))}
      </dl>
      <div class="botones">
        <button type="button" class="btn-bloqueado" data-bloqueo-demo="adb">🔒 📞 Llamar desde celular</button>
        <button type="button" class="btn-bloqueado" data-bloqueo-demo="adb">🔒 💬 Abrir WhatsApp</button>
        <button type="button" class="btn-bloqueado" data-bloqueo-demo="editar-cliente">🔒 Editar datos</button>
        <button type="button" class="btn-bloqueado peligro" data-bloqueo-demo="editar-cliente">🔒 Eliminar</button>
      </div>
    </section>

    <section class="ficha">
      <h3>🧪 Probar calificación comercial sobre este cliente ficticio</h3>
      <p class="nota" style="margin:0 0 12px;">Puedes cambiar el estado o registrar una nota de prueba para ver cómo se actualizan las métricas del Panel y Pendientes.</p>
      <form id="formContacto" class="rejilla">
        <label>Fecha<input type="date" name="fecha" value="${hoy()}" required></label>
        <label>Medio<select name="medio">${cfgActual.medios.map(m => `<option>${esc(m)}</option>`).join('')}</select></label>
        <label class="ancho">Nota de demostración<textarea name="resumen" rows="2" placeholder="Escribe una nota de prueba (opcional)..."></textarea></label>
        <label class="ancho">Próximo paso<input name="proximo" placeholder="Ej.: Enviar propuesta comercial"></label>
        <label>Fecha del próximo paso<input type="date" name="fechaProximo"></label>
        <label class="ancho">Estado resultante
          <div class="botones-estado-rapido" style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0;">
            <button type="button" class="mini" data-set-estado="No contactado">⏳ No contactado</button>
            <button type="button" class="mini" data-set-estado="Volver a llamar">🔄 Volver a llamar</button>
            <button type="button" class="mini" data-set-estado="No le interesa">❌ No le interesa</button>
            <button type="button" class="mini verde" data-set-estado="Visita agendada">📅 Visita agendada</button>
            <button type="button" class="mini btn-venta-dorado" data-set-estado="Ventas">💰 Ventas</button>
          </div>
          <select name="estado" id="selEstadoContacto">
            <option value="">(Automático según contacto)</option>
            ${ESTADOS.map(e => `<option ${normalizarEstado(c.estado) === e ? 'selected' : ''}>${e}</option>`).join('')}
          </select>
        </label>

        <div id="bloqueDatosVentaContacto" class="ancho bloque-datos-venta rejilla" style="${normalizarEstado(c.estado) === 'Ventas' ? '' : 'display:none;'}">
          <div class="ancho"><strong style="color:var(--dorado);">💰 Datos requeridos para que la venta sea factible (Vista Demo):</strong></div>
          <label>Producto / Plan vendido<input name="ventaProducto" value="${esc((c.venta && c.venta.producto) || 'Maylo con IA · Instalación + Plan Impulso')}"></label>
          <label>Valor acordado ($ COP)<input name="ventaValor" value="${esc((c.venta && c.venta.valor) || '2000000')}"></label>
          <label>Estado del pago / anticipo
            <select name="ventaEstadoPago">
              <option>Pago 100% verificado</option>
              <option>Anticipo 50% verificado</option>
              <option>Pendiente de pago / comprobante</option>
            </select>
          </label>
          <label>Medio de pago / Banco
            <select name="ventaMedioPago">
              <option>Transferencia Bancolombia</option>
              <option>Nequi</option>
              <option>Daviplata</option>
            </select>
          </label>
          <div class="ancho checklist-venta">
            <strong>✅ Verificación de factibilidad:</strong>
            <label class="chk-item"><input type="checkbox" name="vChkDatos" checked> Datos fiscales y decisor completos</label>
            <label class="chk-item"><input type="checkbox" name="vChkAcuerdo" checked> Alcance comercial confirmado</label>
            <label class="chk-item"><input type="checkbox" name="vChkPago" checked> Pago o anticipo validado</label>
            <label class="chk-item"><input type="checkbox" name="vChkEntrega"> Listo para instalación o despacho</label>
          </div>
        </div>

        <button class="primario ancho" type="submit">Probar cambio de estado (Demo)</button>
      </form>
    </section>

    <h3>Historial demostrativo (${ks.length})</h3>
    ${historial || '<p class="vacio">Sin interacciones previas.</p>'}`;
}

/* ---------- Vista Demo: Landing IA ---------- */
function tarjetaLandingDemo(titulo, valor, filtro) {
  const cls = filtro ? `t-${slug(filtro)}` : 't-total';
  const ico = ICONOS_TARJETA[filtro] || ICONOS_TARJETA[''];
  const activo = filtrosLanding.estado === filtro ? 'style="outline:2px solid var(--dorado);"' : '';
  return `<button class="tarjeta ${cls}" data-lp-filtro-estado="${esc(filtro)}" ${activo}>
    <span class="ico-tarjeta">${ico}</span>
    <div><b>${valor}</b><span>${esc(titulo)}</span></div>
  </button>`;
}

function listaLandingDemoHtml() {
  const todos = LANDING_FICTICIOS_DEMO;
  const t = filtrosLanding.texto.trim().toLowerCase();
  const filtrados = todos.filter(u =>
    (!filtrosLanding.estado || u.estado === filtrosLanding.estado)
    && (!filtrosLanding.origen || u.origen.includes(filtrosLanding.origen))
    && (!t || [u.nombre, u.representante, u.ciudad, u.resumen].some(v => (v || '').toLowerCase().includes(t)))
  );

  return filtrados.map(u => `
    <article class="fila" data-lp-id="${esc(u.id)}">
      <div style="min-width:0;flex:1;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
          <strong class="nombre-negocio">${esc(u.nombre)}</strong>
          <span class="lp-pill-origen">${u.origen.includes('Formulario') ? '📝' : '🤖'} ${esc(u.origen)}</span>
          <span class="lp-pill-msgs">💬 ${u.interacciones.length} interacciones</span>
        </div>
        <div class="dueno-fila">👤 <strong>${esc(u.representante)}</strong></div>
        <small>🏷️ ${esc(u.nicho)} · 📍 ${esc(u.ciudad)} · 📞 ${esc(u.telefono)}</small>
        <span class="lp-resumen-corto">Resumen IA: “${esc(u.resumen)}”</span>
      </div>
      <div class="derecha">
        <span class="estado ${slug(u.estado)}">${esc(u.estado)}</span>
        <small>${esc(u.ultimaInteraccion)}</small>
      </div>
    </article>`).join('') || '<p class="vacio">Sin prospectos demostrativos con ese filtro.</p>';
}

function vistaLandingDemo() {
  const todos = LANDING_FICTICIOS_DEMO;
  const filasHtml = listaLandingDemoHtml();

  return `
    ${bannerDemoSuperior()}
    <div class="lp-cabecera">
      <div>
        <h2><span class="ico-sec">🌐</span> Landing Page · Conversaciones IA (Vista Demo)</h2>
        <p class="nota" style="margin:4px 0 0;">Vista previa demostrativa con conversaciones ficticias · Sin conexión a la nube.</p>
      </div>
      <div class="lp-acciones">
        <button type="button" class="btn-bloqueado" data-bloqueo-demo="landing">🔒 Sincronizar desde Drive</button>
        <button type="button" class="btn-bloqueado" data-bloqueo-demo="landing">🔒 Ver Hoja en Drive</button>
        <button type="button" class="btn-bloqueado" data-bloqueo-demo="landing">🔒 Configurar Puente</button>
      </div>
    </div>

    <section class="tarjetas" style="margin-bottom:18px;">
      ${tarjetaLandingDemo('Prospectos IA (Demo)', todos.length, '')}
      ${ESTADOS.map(e => tarjetaLandingDemo(e, todos.filter(u => u.estado === e).length, e)).join('')}
    </section>

    <div class="filtros">
      <input id="fLpTexto" type="search" placeholder="Buscar en prospectos demostrativos de Landing IA…" value="${esc(filtrosLanding.texto)}">
      <select id="fLpEstado">
        <option value="">Todos los estados</option>
        ${ESTADOS.map(e => `<option ${filtrosLanding.estado === e ? 'selected' : ''}>${e}</option>`).join('')}
      </select>
      <select id="fLpOrigen">
        <option value="">Todos los orígenes</option>
        <option value="Chat" ${filtrosLanding.origen === 'Chat' ? 'selected' : ''}>🤖 Chat IA Ecosistema</option>
        <option value="Formulario" ${filtrosLanding.origen === 'Formulario' ? 'selected' : ''}>📝 Formulario Web</option>
      </select>
    </div>

    <div id="listaLanding">${filasHtml}</div>
  `;
}

function vistaLandingDetalleDemo() {
  const u = LANDING_FICTICIOS_DEMO.find(x => x.id === landingActual);
  if (!u) return vistaLandingDemo();

  const burbujasHtml = u.interacciones.length
    ? u.interacciones.map(m => {
        const esIa = m.role === 'maylo';
        return `<div class="lp-burbuja ${esIa ? 'maylo' : 'client'}">
          <div class="lp-burbuja-autor">
            <span>${esIa ? '🤖 Asistente IA (Demo)' : '👤 ' + esc(u.representante)}</span>
            <span>${esc(m.time)}</span>
          </div>
          <div>${esc(m.text)}</div>
        </div>`;
      }).join('')
    : '<p class="nota" style="text-align:center;margin:20px 0;">Registro demostrativo ingresado por formulario web sin chat previo.</p>';

  return `
    <button class="volver" data-accion="volver-landing">← Volver a Landing IA (Demo)</button>
    <div class="lp-grid-detalle">
      <section class="ficha">
        <div class="ficha-cab">
          <h2>${esc(u.nombre)}</h2>
          <span class="estado ${slug(u.estado)}">${esc(u.estado)}</span>
        </div>
        <dl>
          ${dato('Contacto ficticio', u.representante)}
          ${dato('Teléfono ficticio', u.telefono)}
          ${dato('Correo ficticio', u.correo)}
          ${dato('Ciudad', u.ciudad)}
          ${dato('Nicho', u.nicho)}
          <div class="ancho"><dt>Resumen automático IA</dt><dd>${esc(u.resumen)}</dd></div>
        </dl>
        <div class="botones">
          <button type="button" class="btn-bloqueado" data-bloqueo-demo="adb">🔒 📞 Llamar</button>
          <button type="button" class="btn-bloqueado" data-bloqueo-demo="landing">🔒 📥 Copiar a Clientes</button>
          <button type="button" class="btn-bloqueado" data-bloqueo-demo="landing">🔒 Guardar seguimiento</button>
        </div>
      </section>

      <section class="ficha">
        <div class="ficha-cab" style="margin-bottom:10px;">
          <h3 style="margin:0;">💬 Conversación demostrativa (${u.interacciones.length})</h3>
          <button type="button" class="mini btn-bloqueado" data-bloqueo-demo="landing">🔒 Refrescar en vivo</button>
        </div>
        <div class="lp-chat-box">${burbujasHtml}</div>
      </section>
    </div>
  `;
}

/* ---------- Vista Demo: Panel de Equipo ---------- */
function vistaEquipoDemo() {
  const listaUsuariosHtml = EQUIPO_FICTICIO_DEMO.map(u => `
    <div class="usuario-card ${!u.autorizado ? 'pendiente' : ''}">
      <div class="usuario-top">
        <div class="usuario-info">
          <strong>${esc(u.nombre)}</strong>
          <small>${esc(u.email)} · Última actividad: ${esc(u.actividad)}${u.online ? ' · Viendo: ' + esc(u.vistaActual) : ''}</small>
        </div>
        <div class="usuario-badges">
          <span class="pill-estado ${u.online ? 'pill-online' : 'pill-offline'}">${u.online ? '🟢 En línea (Demo)' : '⚪ Desconectado'}</span>
          ${u.rol === 'admin'
            ? '<span class="pill-estado pill-admin">👑 Coordinador</span>'
            : (u.autorizado ? '<span class="pill-estado pill-ok">✅ Autorizado</span>' : '<span class="pill-estado pill-pend">⏳ Pendiente de acceso</span>')}
        </div>
      </div>
      <div class="usuario-asignacion">
        <button type="button" class="mini btn-bloqueado" data-bloqueo-demo="equipo">🔒 Asignar carpeta CRM</button>
        <button type="button" class="mini btn-bloqueado" data-bloqueo-demo="equipo">🔒 ${u.autorizado ? 'Revocar acceso' : 'Dar acceso'}</button>
      </div>
      <small style="color:var(--suave);">${u.hojaNombre ? 'Carpeta asignada: <b>' + esc(u.hojaNombre) + '</b>' : 'Sin carpeta asignada todavía.'}</small>
    </div>`).join('');

  const listaCarpetasHtml = CARPETAS_FICTICIAS_DEMO.map(c => `
    <div class="carpeta-item">
      <div>
        <strong>📂 ${esc(c.nombre)}</strong>
        <small>${esc(c.detalle)}</small>
      </div>
      <div class="botones">
        <button type="button" class="mini btn-bloqueado" data-bloqueo-demo="equipo">🔒 Abrir Sheet</button>
      </div>
    </div>`).join('');

  return `
    ${bannerDemoSuperior()}
    <h2><span class="ico-sec">🛡️</span> Panel de Control · Equipo y Carpetas CRM (Vista Demo)</h2>
    <p class="nota" style="margin-bottom:16px;">Demostración visual de presencia en tiempo real y distribución de hojas de prospectos por asesor (desconectado en versión de prueba).</p>

    <div class="equipo-kpis">
      <div class="equipo-kpi"><b>2</b><span>🟢 Conectados (Demo)</span></div>
      <div class="equipo-kpi"><b>3</b><span>✅ Usuarios autorizados</span></div>
      <div class="equipo-kpi"><b>1</b><span>⏳ Solicitud pendiente</span></div>
      <div class="equipo-kpi"><b>2</b><span>📂 Carpetas CRM</span></div>
    </div>

    <section class="equipo-seccion">
      <h3>👥 Equipo comercial de ejemplo</h3>
      <div style="margin-bottom:12px;">
        <button type="button" class="btn-bloqueado" data-bloqueo-demo="equipo">🔒 + Autorizar nuevo vendedor</button>
      </div>
      <div class="equipo-lista">${listaUsuariosHtml}</div>
    </section>

    <section class="equipo-seccion">
      <h3>📂 Carpetas / Hojas CRM de ejemplo</h3>
      <div style="margin-bottom:12px;">
        <button type="button" class="btn-bloqueado" data-bloqueo-demo="crm-externo">🔒 + Vincular nueva hoja de Google Sheets</button>
      </div>
      <div class="equipo-lista">${listaCarpetasHtml}</div>
    </section>
  `;
}

/* ---------- Vista Configurar (Temas habilitados · Conexiones bloqueadas) ---------- */
function vistaConfigurar() {
  const pestanas = [
    { id: 'temas', icono: '🎨', titulo: 'Temas Visuales' },
    { id: 'general', icono: '🪪', titulo: 'Identidad (Demo)' },
    { id: 'listas', icono: '🏷️', titulo: 'Nichos y Medios (Demo)' }
  ];

  const navInterno = `
    <div class="subnav-config">
      ${pestanas.map(p => `
        <button type="button" class="btn-subconfig ${subvistaConfig === p.id ? 'activo' : ''}" data-subconfig="${p.id}">
          <span>${p.icono}</span>
          <span>${esc(p.titulo)}</span>
        </button>`).join('')}
    </div>`;

  if (subvistaConfig === 'temas') {
    const tarjetasTemas = TEMAS.map((t, idx) => {
      const activo = cfgActual.tema === t.id;
      const muestras = t.colores.map(col => `<span class="muestra-color" style="background:${col}"></span>`).join('');
      return `
        <article class="tarjeta-tema ${activo ? 'seleccionado' : ''}" data-seleccionar-tema="${t.id}">
          <div class="cab-tema">
            <span class="orden-tema">#${idx + 1}</span>
            <strong>${esc(t.nombre)}</strong>
            ${activo ? '<span class="badge-tema-activo">✓ Activo</span>' : '<span class="badge-tema-inactivo">Probar tema</span>'}
          </div>
          <p class="desc-tema">${esc(t.descripcion)}</p>
          <div class="paleta-tema">${muestras}</div>
        </article>`;
    }).join('');

    return `
      <h2><span class="ico-sec">⚙️</span> Configuración</h2>
      ${navInterno}
      <section class="ficha">
        <h3>🎨 Menú de 5 Temas Dinámicos (Habilitado en Demo)</h3>
        <p class="nota">Haz clic en cualquier estilo visual para cambiar toda la apariencia de Némesis al instante.</p>
        <div class="rejilla-temas">${tarjetasTemas}</div>
      </section>`;
  }

  if (subvistaConfig === 'general') {
    return `
      <h2><span class="ico-sec">⚙️</span> Configuración</h2>
      ${navInterno}
      <section class="ficha">
        <h3>🪪 Identidad corporativa y conexiones (Solo lectura en Demo)</h3>
        <div class="rejilla">
          <label>Nombre del programa<input value="Némesis" disabled></label>
          <label>Subtítulo<input value="CRM · DEMO" disabled></label>
          <label>Código de país<input value="57" disabled></label>
          <label class="ancho">URL Webhook Google Sheets<input value="🔒 Desconectado en Versión Demo" disabled></label>
          <div class="botones ancho derecha-alineado">
            <button type="button" class="btn-bloqueado" data-bloqueo-demo="config">🔒 Guardar cambios (Versión Completa)</button>
          </div>
        </div>
      </section>`;
  }

  const chipsNichos = cfgActual.nichosExtra.map(n => `<span class="chip-editable">${esc(n)}</span>`).join('');
  const chipsMedios = cfgActual.medios.map(m => `<span class="chip-editable">${esc(m)}</span>`).join('');

  return `
    <h2><span class="ico-sec">⚙️</span> Configuración</h2>
    ${navInterno}
    <section class="ficha">
      <h3>🏷️ Nichos incluidos en la demostración</h3>
      <div class="chips-config">${chipsNichos}</div>
      <button type="button" class="btn-bloqueado" data-bloqueo-demo="config">🔒 + Personalizar nichos (Versión Completa)</button>
    </section>
    <section class="ficha">
      <h3>📞 Medios de contacto</h3>
      <div class="chips-config">${chipsMedios}</div>
      <button type="button" class="btn-bloqueado" data-bloqueo-demo="config">🔒 + Personalizar medios (Versión Completa)</button>
    </section>`;
}

/* ---------- Eventos globales ---------- */
document.addEventListener('click', e => {
  const bBloqueo = e.target.closest('[data-bloqueo-demo]');
  if (bBloqueo) {
    e.preventDefault();
    e.stopPropagation();
    mostrarBloqueoDemo(bBloqueo.dataset.bloqueoDemo);
    return;
  }
});

document.querySelector('nav').addEventListener('click', e => {
  const b = e.target.closest('button[data-vista]');
  if (b) ir(b.dataset.vista);
});

$('#btnConfigurar').addEventListener('click', () => ir('configurar'));

$('#btnTeclado').addEventListener('click', () => {
  const dlg = $('#dlgMarcador');
  if (dlg.open) {
    dlg.close();
    document.body.classList.remove('marcador-abierto');
  } else {
    $('#inputMarcador').value = '';
    dlg.show();
    document.body.classList.add('marcador-abierto');
  }
});

$('#cerrarMarcador').addEventListener('click', () => {
  $('#dlgMarcador').close();
  document.body.classList.remove('marcador-abierto');
});

$('#dlgMarcador').addEventListener('close', () => {
  document.body.classList.remove('marcador-abierto');
});

$('#tecladoNum').addEventListener('click', e => {
  const b = e.target.closest('button[data-tecla]');
  if (b) $('#inputMarcador').value += b.dataset.tecla;
});

$('#formMarcador').addEventListener('submit', e => {
  e.preventDefault();
  $('#dlgMarcador').close();
  mostrarBloqueoDemo('adb');
});

const contenido = $('#contenido');

contenido.addEventListener('click', e => {
  const bSub = e.target.closest('[data-subconfig]');
  if (bSub) {
    subvistaConfig = bSub.dataset.subconfig;
    return render();
  }
  const bTema = e.target.closest('[data-seleccionar-tema]');
  if (bTema) {
    Config.guardarTema(bTema.dataset.seleccionarTema);
    return render();
  }
  const bEstado = e.target.closest('[data-set-estado]');
  if (bEstado) {
    const sel = $('#selEstadoContacto');
    if (sel) {
      sel.value = bEstado.dataset.setEstado;
      sel.style.borderColor = 'var(--dorado)';
      setTimeout(() => { if (sel) sel.style.borderColor = ''; }, 1200);
      const blqV = $('#bloqueDatosVentaContacto');
      if (blqV) blqV.style.display = sel.value === 'Ventas' ? '' : 'none';
    }
    return;
  }
  const bLpFiltro = e.target.closest('[data-lp-filtro-estado]');
  if (bLpFiltro) {
    filtrosLanding.estado = bLpFiltro.dataset.lpFiltroEstado;
    return render();
  }
  const filaLp = e.target.closest('[data-lp-id]');
  if (filaLp && !e.target.closest('button')) {
    return ir('landing-detalle', filaLp.dataset.lpId);
  }
  const el = e.target.closest('[data-accion],[data-cliente],[data-filtro-estado]');
  if (!el) return;
  if (el.dataset.accion === 'ir-panel') return ir('panel');
  if (el.dataset.cliente) return ir('detalle', el.dataset.cliente);
  if (el.dataset.filtroEstado !== undefined) {
    if (el.dataset.filtroEstado === 'Ventas') return ir('ventas');
    Object.assign(filtros, { texto: '', nicho: '', estado: el.dataset.filtroEstado });
    return ir('clientes');
  }
  switch (el.dataset.accion) {
    case 'volver': return ir('clientes');
    case 'volver-landing': return ir('landing');
    case 'restaurar-demo':
      Datos.restaurarDemo();
      filtros.texto = '';
      filtros.estado = '';
      filtros.nicho = '';
      render();
      return;
  }
});

contenido.addEventListener('input', e => {
  if (e.target.id === 'fTexto') { filtros.texto = e.target.value; $('#lista').innerHTML = listaClientes(); }
  if (e.target.id === 'fLpTexto') { filtrosLanding.texto = e.target.value; $('#listaLanding').innerHTML = listaLandingDemoHtml(); }
});

contenido.addEventListener('change', e => {
  if (e.target.id === 'selEstadoContacto') {
    const blqV = $('#bloqueDatosVentaContacto');
    if (blqV) blqV.style.display = e.target.value === 'Ventas' ? '' : 'none';
  }
  if (e.target.id === 'fEstado') { filtros.estado = e.target.value; $('#lista').innerHTML = listaClientes(); }
  if (e.target.id === 'fNicho') { filtros.nicho = e.target.value; $('#lista').innerHTML = listaClientes(); }
  if (e.target.id === 'fLpEstado') { filtrosLanding.estado = e.target.value; render(); }
  if (e.target.id === 'fLpOrigen') { filtrosLanding.origen = e.target.value; render(); }
});

contenido.addEventListener('submit', e => {
  if (e.target.id !== 'formContacto') return;
  e.preventDefault();
  const fd = new FormData(e.target);
  const d = Object.fromEntries(fd);
  const estado = d.estado;
  let ventaDemo = null;
  if (estado === 'Ventas') {
    ventaDemo = {
      producto: (d.ventaProducto || 'Plan Demo').trim(),
      valor: String(numValorVenta(d.ventaValor || '2000000')),
      estadoPago: d.ventaEstadoPago || 'Pago 100% verificado',
      medioPago: d.ventaMedioPago || 'Transferencia Bancolombia',
      fechaCierre: hoy(),
      notas: (d.resumen || '').trim(),
      checklist: {
        datos: fd.has('vChkDatos'),
        acuerdo: fd.has('vChkAcuerdo'),
        pago: fd.has('vChkPago'),
        entrega: fd.has('vChkEntrega')
      }
    };
  }
  Datos.agregarContacto({
    fecha: d.fecha,
    medio: d.medio,
    resumen: (d.resumen || '').trim() || (estado === 'Ventas' ? `💰 Venta demostrativa: ${ventaDemo.producto}` : 'Nota de prueba registrada en modo Demo.'),
    proximo: (d.proximo || '').trim(),
    fechaProximo: d.fechaProximo || '',
    clienteId: clienteActual
  }, estado, ventaDemo);
  ir(estado === 'Ventas' ? 'ventas' : 'clientes');
});

Nube.iniciar({
  alListo: () => render()
});
