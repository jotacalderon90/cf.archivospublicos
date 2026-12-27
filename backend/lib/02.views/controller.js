import log from 'cl.jotacalderon.cf.framework/lib/log.js';
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import constants from './constants.js';

import domain from '../domain.js';

const logger = log(import.meta.filename);

export default {
  index: async function (req, res) {
    try {
      res.render('filemanager/_', {
        __hostArchivosPublicos: domain.getHostArchivosPublicos(req),
      });
    } catch (error) {
      logger.error(error, req.headers.host);
      response.renderError(req, res, constants.error.rest.index + ' ' + constants.error.controlador);
    }
  },
};
