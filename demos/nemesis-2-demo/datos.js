// Capa de datos de Némesis CRM · Versión de Prueba (Demo).
// Incluye exactamente 20 clientes ficticios precargados y bloquea la carga de CRMs externos o clientes reales.

function hoy() {
  return new Date().toLocaleDateString('en-CA');
}

function fechaRelativa(dias) {
  const f = new Date();
  f.setDate(f.getDate() + dias);
  return f.toLocaleDateString('en-CA');
}

const Datos = (() => {
  const CLAVE = 'nemesis-demo-ventas-v2';

  function construirSemillaDemo() {
    const clientes = [
      { id: 'demo_01', nombre: 'Asados & Parrilla El Roble (Ficticio)', representante: 'Martín Saldarriaga', telefono: '57 300 555 0101', whatsapp: '57 300 555 0101', correo: 'contacto@elroble-demo.test', direccion: 'Cra 43A # 14-52, El Poblado', ciudad: 'Medellín', nicho: 'Restaurantes', nit: '900.101.202-1', instagram: '@elroble.demo', redes: 'elroble-demo.test', estado: 'Ventas', fechaRegistro: fechaRelativa(-12), venta: { producto: 'Maylo con IA · Instalación + Plan Impulso', valor: '2000000', estadoPago: 'Pago 100% verificado', medioPago: 'Transferencia Bancolombia', fechaCierre: fechaRelativa(-1), notas: 'Catálogo de carta y reservas sincronizado.', checklist: { datos: true, acuerdo: true, pago: true, entrega: true } } },
      { id: 'demo_02', nombre: 'Clínica Dental Sonrisa Vital (Ficticio)', representante: 'Dra. Laura Mendoza', telefono: '57 310 555 0102', whatsapp: '57 310 555 0102', correo: 'citas@sonrisavital-demo.test', direccion: 'Calle 93B # 17-12, Chicó', ciudad: 'Bogotá', nicho: 'Odontología', nit: '901.204.331-4', instagram: '@sonrisavital.demo', redes: 'sonrisavital-demo.test', estado: 'Visita agendada', fechaRegistro: fechaRelativa(-10) },
      { id: 'demo_03', nombre: 'Gimnasio Titanes Fitness Club (Ficticio)', representante: 'Andrés Felipe Ríos', telefono: '57 315 555 0103', whatsapp: '57 315 555 0103', correo: 'gerencia@titanes-demo.test', direccion: 'Av. 6N # 28N-45, Santa Mónica', ciudad: 'Cali', nicho: 'Gimnasios', nit: '900.445.118-9', instagram: '@titanesgym.demo', redes: '', estado: 'Volver a llamar', fechaRegistro: fechaRelativa(-9) },
      { id: 'demo_04', nombre: 'Inmobiliaria Horizonte Urbano (Ficticio)', representante: 'Carolina Vélez', telefono: '57 320 555 0104', whatsapp: '57 320 555 0104', correo: 'comercial@horizonteurbano-demo.test', direccion: 'Cra 51B # 82-110, Alto Prado', ciudad: 'Barranquilla', nicho: 'Inmobiliarias', nit: '900.872.650-2', instagram: '@horizonteurbano.demo', redes: 'horizonteurbano-demo.test', estado: 'Ventas', fechaRegistro: fechaRelativa(-8), venta: { producto: 'Maylo con IA · Instalación + Plan Crecimiento', valor: '2000000', estadoPago: 'Anticipo 50% verificado', medioPago: 'Transferencia Bancolombia', fechaCierre: fechaRelativa(0), notas: 'Pendiente integrar agenda de 4 asesores el martes.', checklist: { datos: true, acuerdo: true, pago: true, entrega: false } } },
      { id: 'demo_05', nombre: 'Ferretería Industrial El Tornillo (Ficticio)', representante: 'Jorge Eliécer Duarte', telefono: '57 311 555 0105', whatsapp: '57 311 555 0105', correo: 'ventas@eltornillo-demo.test', direccion: 'Calle 36 # 19-40, Centro', ciudad: 'Bucaramanga', nicho: 'Ferreterías', nit: '804.112.908-5', instagram: '', redes: 'eltornillo-demo.test', estado: 'Volver a llamar', fechaRegistro: fechaRelativa(-8) },
      { id: 'demo_06', nombre: 'Centro Veterinario Huellas Felices (Ficticio)', representante: 'Dra. Camila Restrepo', telefono: '57 301 555 0106', whatsapp: '57 301 555 0106', correo: 'info@huellasfelices-demo.test', direccion: 'Av. Circunvalar # 8-24', ciudad: 'Pereira', nicho: 'Veterinarias', nit: '901.009.442-7', instagram: '@huellasfelices.demo', redes: '', estado: 'Visita agendada', fechaRegistro: fechaRelativa(-7) },
      { id: 'demo_07', nombre: 'Trattoria Bella Napoli (Ficticio)', representante: 'Esteban Castellanos', telefono: '57 312 555 0107', whatsapp: '57 312 555 0107', correo: 'reservas@bellanapoli-demo.test', direccion: 'Calle 70 # 5-31, Zona G', ciudad: 'Bogotá', nicho: 'Restaurantes', nit: '900.556.320-8', instagram: '@bellanapoli.demo', redes: '', estado: 'Volver a llamar', fechaRegistro: fechaRelativa(-7) },
      { id: 'demo_08', nombre: 'Lumière Estética & Spa (Ficticio)', representante: 'Valentina Osorio', telefono: '57 316 555 0108', whatsapp: '57 316 555 0108', correo: 'recepcion@lumierespa-demo.test', direccion: 'Circular 74B # 39-65, Laureles', ciudad: 'Medellín', nicho: 'Estética y Spa', nit: '901.334.781-0', instagram: '@lumierespa.demo', redes: 'lumierespa-demo.test', estado: 'No contactado', fechaRegistro: fechaRelativa(-6) },
      { id: 'demo_09', nombre: 'Serviteca & Taller MotorMax (Ficticio)', representante: 'Hernán Darío Gómez', telefono: '57 318 555 0109', whatsapp: '57 318 555 0109', correo: 'taller@motormax-demo.test', direccion: 'Autopista Sur # 44-18', ciudad: 'Cali', nicho: 'Automotriz', nit: '890.312.445-3', instagram: '@motormax.demo', redes: '', estado: 'Volver a llamar', fechaRegistro: fechaRelativa(-6) },
      { id: 'demo_10', nombre: 'Odontología Integral Bocagrande (Ficticio)', representante: 'Dr. Santiago Herrera', telefono: '57 302 555 0110', whatsapp: '57 302 555 0110', correo: 'direccion@odontobocagrande-demo.test', direccion: 'Av. San Martín # 7-88, Bocagrande', ciudad: 'Cartagena', nicho: 'Odontología', nit: '900.710.229-6', instagram: '@odontobocagrande.demo', redes: '', estado: 'Visita agendada', fechaRegistro: fechaRelativa(-5) },
      { id: 'demo_11', nombre: 'CrossFit Pulso Activo (Ficticio)', representante: 'Mateo Arango', telefono: '57 314 555 0111', whatsapp: '57 314 555 0111', correo: 'coach@pulsoactivo-demo.test', direccion: 'Av. Santander # 62-15', ciudad: 'Manizales', nicho: 'Gimnasios', nit: '901.418.902-1', instagram: '@pulsoactivo.demo', redes: '', estado: 'No contactado', fechaRegistro: fechaRelativa(-5) },
      { id: 'demo_12', nombre: 'Grupo Inmobiliario Altavista (Ficticio)', representante: 'Patricia Londoño', telefono: '57 317 555 0112', whatsapp: '57 317 555 0112', correo: 'asesoria@altavista-demo.test', direccion: 'Cra 15 # 119-43, Usaquén', ciudad: 'Bogotá', nicho: 'Inmobiliarias', nit: '900.629.104-2', instagram: '@altavista.demo', redes: 'altavista-demo.test', estado: 'No le interesa', fechaRegistro: fechaRelativa(-5) },
      { id: 'demo_13', nombre: 'Café & Bistro Origen Andino (Ficticio)', representante: 'Juliana Giraldo', telefono: '57 304 555 0113', whatsapp: '57 304 555 0113', correo: 'hola@origenandino-demo.test', direccion: 'Cra 35 # 8A-19, Provenza', ciudad: 'Medellín', nicho: 'Restaurantes', nit: '901.552.819-4', instagram: '@origenandino.demo', redes: '', estado: 'Ventas', fechaRegistro: fechaRelativa(-4), venta: { producto: 'Maylo Chat (Sin IA)', valor: '600000', estadoPago: 'Pago 100% verificado', medioPago: 'Nequi', fechaCierre: fechaRelativa(0), notas: 'Activado y operando en sede Provenza.', checklist: { datos: true, acuerdo: true, pago: true, entrega: true } } },
      { id: 'demo_14', nombre: 'Depósito & Materiales ConstruFácil (Ficticio)', representante: 'Óscar Iván Peña', telefono: '57 313 555 0114', whatsapp: '57 313 555 0114', correo: 'compras@construfacil-demo.test', direccion: 'Av. Pedro de Heredia # 31-50', ciudad: 'Cartagena', nicho: 'Ferreterías', nit: '806.014.772-9', instagram: '', redes: '', estado: 'No contactado', fechaRegistro: fechaRelativa(-4) },
      { id: 'demo_15', nombre: 'Clínica Veterinaria San Francisco (Ficticio)', representante: 'Dr. Nicolás Pardo', telefono: '57 321 555 0115', whatsapp: '57 321 555 0115', correo: 'urgencias@vetsanfrancisco-demo.test', direccion: 'Cra 27 # 52-14, Cabecera', ciudad: 'Bucaramanga', nicho: 'Veterinarias', nit: '900.918.334-7', instagram: '@vetsanfrancisco.demo', redes: '', estado: 'Volver a llamar', fechaRegistro: fechaRelativa(-3) },
      { id: 'demo_16', nombre: 'Armonía Derma & Láser Center (Ficticio)', representante: 'Natalia Quintero', telefono: '57 305 555 0116', whatsapp: '57 305 555 0116', correo: 'agenda@armoniaderma-demo.test', direccion: 'Calle 5B # 38-20, San Fernando', ciudad: 'Cali', nicho: 'Estética y Spa', nit: '901.667.120-5', instagram: '@armoniaderma.demo', redes: 'armoniaderma-demo.test', estado: 'Volver a llamar', fechaRegistro: fechaRelativa(-3) },
      { id: 'demo_17', nombre: 'AutoCentro Premium Diagnóstico (Ficticio)', representante: 'Ricardo Montoya', telefono: '57 319 555 0117', whatsapp: '57 319 555 0117', correo: 'servicio@autocentro-demo.test', direccion: 'Calle 80 # 69P-22', ciudad: 'Bogotá', nicho: 'Automotriz', nit: '900.381.559-1', instagram: '@autocentro.demo', redes: '', estado: 'No le interesa', fechaRegistro: fechaRelativa(-2) },
      { id: 'demo_18', nombre: ' Marisquería Puerto Azul (Ficticio)', representante: 'Gustavo Adolfo Meza', telefono: '57 300 555 0118', whatsapp: '57 300 555 0118', correo: 'gerencia@puertoazul-demo.test', direccion: 'Cra 53 # 76-89, Villa Country', ciudad: 'Barranquilla', nicho: 'Restaurantes', nit: '802.119.430-8', instagram: '@puertoazul.demo', redes: '', estado: 'No contactado', fechaRegistro: fechaRelativa(-2) },
      { id: 'demo_19', nombre: 'Centro Odontológico NovaDent (Ficticio)', representante: 'Dra. Marcela Patiño', telefono: '57 310 555 0119', whatsapp: '57 310 555 0119', correo: 'info@novadent-demo.test', direccion: 'Cra 14 # 18-30, Los Alpes', ciudad: 'Pereira', nicho: 'Odontología', nit: '901.778.004-3', instagram: '@novadent.demo', redes: '', estado: 'No contactado', fechaRegistro: fechaRelativa(-1) },
      { id: 'demo_20', nombre: 'Inmobiliaria Llave Maestra (Ficticio)', representante: 'Mauricio Cárdenas', telefono: '57 315 555 0120', whatsapp: '57 315 555 0120', correo: 'ventas@llavemaestra-demo.test', direccion: 'Av. El Poblado # 5A-113', ciudad: 'Medellín', nicho: 'Inmobiliarias', nit: '900.994.120-0', instagram: '@llavemaestra.demo', redes: 'llavemaestra-demo.test', estado: 'No contactado', fechaRegistro: fechaRelativa(0) }
    ].map(c => ({ ...c, nombre: c.nombre.trim() }));

    const contactos = [
      { id: 'k_demo_01', clienteId: 'demo_01', fecha: fechaRelativa(-2), medio: 'Llamada', resumen: 'El dueño quiere automatizar reservas y seguimiento de clientes frecuentes.', proximo: 'Demostración presencial en el restaurante a las 3:00 PM', fechaProximo: fechaRelativa(0) },
      { id: 'k_demo_02', clienteId: 'demo_02', fecha: fechaRelativa(-1), medio: 'WhatsApp', resumen: 'Revisó el video del ecosistema y agendó cita con su socia.', proximo: 'Reunión virtual para activar licencias de recepción', fechaProximo: fechaRelativa(1) },
      { id: 'k_demo_03', clienteId: 'demo_03', fecha: fechaRelativa(-3), medio: 'Llamada', resumen: 'Estaba en entrenamiento, pidió llamarlo de nuevo para revisar planes.', proximo: 'Llamar después de las 10:00 AM', fechaProximo: fechaRelativa(-1) },
      { id: 'k_demo_04', clienteId: 'demo_04', fecha: fechaRelativa(-2), medio: 'Llamada', resumen: 'Tienen 4 asesores comerciales y buscan organizar prospectos por ciudad.', proximo: 'Enviar cotización corporativa multiusuario', fechaProximo: fechaRelativa(2) },
      { id: 'k_demo_05', clienteId: 'demo_05', fecha: fechaRelativa(-4), medio: 'Llamada', resumen: 'Interesado en el marcador rápido desde PC; pidió llamada de seguimiento.', proximo: 'Confirmar presupuesto con contabilidad', fechaProximo: fechaRelativa(0) },
      { id: 'k_demo_06', clienteId: 'demo_06', fecha: fechaRelativa(-1), medio: 'Llamada', resumen: 'Quieren controlar recordatorios de vacunación y controles mensuales.', proximo: 'Visita técnica de implementación', fechaProximo: fechaRelativa(3) },
      { id: 'k_demo_07', clienteId: 'demo_07', fecha: fechaRelativa(-2), medio: 'Correo', resumen: 'Se envió portafolio completo del ecosistema digital.', proximo: 'Confirmar lectura de propuesta', fechaProximo: fechaRelativa(2) },
      { id: 'k_demo_09', clienteId: 'demo_09', fecha: fechaRelativa(-3), medio: 'Llamada', resumen: 'Solicitó que lo contactemos al cierre de inventario.', proximo: 'Reintentar llamada en la tarde', fechaProximo: fechaRelativa(-1) },
      { id: 'k_demo_10', clienteId: 'demo_10', fecha: fechaRelativa(-1), medio: 'WhatsApp', resumen: 'Le gustó el panel por nichos y estados comerciales.', proximo: 'Agendar demostración con administración', fechaProximo: fechaRelativa(4) },
      { id: 'k_demo_12', clienteId: 'demo_12', fecha: fechaRelativa(-2), medio: 'Llamada', resumen: 'Indican que acaban de renovar contrato anual con otro proveedor.', proximo: '', fechaProximo: '' },
      { id: 'k_demo_13', clienteId: 'demo_13', fecha: fechaRelativa(-1), medio: 'Llamada', resumen: 'Excelente recepción, desean integrar atención IA + CRM.', proximo: 'Presentación en sede Provenza', fechaProximo: fechaRelativa(1) },
      { id: 'k_demo_15', clienteId: 'demo_15', fecha: fechaRelativa(-1), medio: 'Llamada', resumen: 'Pidió información sobre el funcionamiento sin internet.', proximo: 'Enviar video demostrativo', fechaProximo: fechaRelativa(1) },
      { id: 'k_demo_16', clienteId: 'demo_16', fecha: fechaRelativa(-2), medio: 'WhatsApp', resumen: 'La administradora sale de turno a las 4 PM, volver a marcar.', proximo: 'Llamar a las 4:30 PM', fechaProximo: fechaRelativa(0) },
      { id: 'k_demo_17', clienteId: 'demo_17', fecha: fechaRelativa(-1), medio: 'Llamada', resumen: 'Por el momento manejan pocos clientes al mes y no requieren CRM.', proximo: '', fechaProximo: '' }
    ];

    return { clientes, contactos };
  }

  function leerLocal() {
    try {
      const db = JSON.parse(localStorage.getItem(CLAVE));
      if (db && Array.isArray(db.clientes) && db.clientes.length === 20 && Array.isArray(db.contactos)) {
        return db;
      }
    } catch (e) { /* usar semilla limpia */ }
    const semilla = construirSemillaDemo();
    try { localStorage.setItem(CLAVE, JSON.stringify(semilla)); } catch (e) {}
    return semilla;
  }

  let mem = leerLocal();

  function guardarLocal() {
    try { localStorage.setItem(CLAVE, JSON.stringify(mem)); } catch (e) {}
  }

  function nuevoId() {
    return 'kd_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function ordenarContactos(lista) {
    return lista.sort((a, b) => (b.fecha + b.id).localeCompare(a.fecha + a.id));
  }

  return {
    get modo() { return 'demo'; },

    clientes() {
      return mem.clientes;
    },

    cliente(id) {
      return mem.clientes.find(c => c.id === id);
    },

    // Bloqueado en Demo: impide crear clientes reales o sobrescribir los 20 ficticios
    guardarCliente() {
      throw new Error('DEMO_BLOQUEADO_CLIENTES');
    },

    eliminarCliente() {
      throw new Error('DEMO_BLOQUEADO_CLIENTES');
    },

    fusionarHoja() {
      throw new Error('DEMO_BLOQUEADO_CRM_EXTERNO');
    },

    importar() {
      throw new Error('DEMO_BLOQUEADO_CRM_EXTERNO');
    },

    exportar() {
      throw new Error('DEMO_BLOQUEADO_EXPORTAR');
    },

    contactos(clienteId) {
      return ordenarContactos(mem.contactos.filter(k => k.clienteId === clienteId));
    },

    ultimoContacto(clienteId) {
      return this.contactos(clienteId)[0];
    },

    // Permitido en Demo sobre los 20 clientes ficticios para probar calificación y factibilidad de venta
    agregarContacto(contacto, nuevoEstado, ventaDemo = null) {
      const c = mem.clientes.find(x => x.id === contacto.clienteId);
      if (!c) return null;
      const k = { ...contacto, id: nuevoId() };
      mem.contactos.push(k);
      if (nuevoEstado) c.estado = nuevoEstado;
      else if (c.estado === 'No contactado' || c.estado === 'Nuevo') c.estado = 'Volver a llamar';
      if (ventaDemo) c.venta = ventaDemo;
      guardarLocal();
      return c;
    },

    eliminarContacto(id) {
      mem.contactos = mem.contactos.filter(k => k.id !== id);
      guardarLocal();
    },

    restaurarDemo() {
      mem = construirSemillaDemo();
      guardarLocal();
      return mem;
    }
  };
})();
