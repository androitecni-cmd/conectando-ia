// Módulo de Nube deshabilitado para la Versión de Prueba (Demo).
// Garantiza aislamiento total sin acceso a cuentas externas ni bases de datos reales.

const Nube = (() => {
  const estado = e => { document.body.dataset.estado = e; };

  async function iniciar({ alListo }) {
    estado('listo');
    if (alListo) alListo();
  }

  return {
    iniciar,
    obtenerToken: async () => null,
    reportarVista: () => {},
    estaEnLinea: () => false,
    get adminEmail() { return ''; },
    get usuario() { return null; },
    get perfil() { return null; },
    get esAdmin() { return false; },
    get fsAdmin() { return null; },
    get equipo() { return []; },
    get carpetas() { return []; }
  };
})();
