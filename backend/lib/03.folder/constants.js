import constants from '../constants.js';

const _constants = structuredClone(constants);

_constants.error.rest.total = 'Error al obtener total de carpetas';
_constants.error.rest.collection = 'Error al obtener colleccion de carpetas';

export default _constants;
