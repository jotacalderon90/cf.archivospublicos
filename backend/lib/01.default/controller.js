import fs from 'fs';

import log from 'cl.jotacalderon.cf.framework/lib/log.js';
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import constants from './constants.js';

const logger = log(import.meta.filename);

const fileCache = new Map();

export default {
  favicon: async function (req, res) {
    try {
      if (fileCache.has(req.headers.host)) {
        res.sendFile(fileCache.get(req.headers.host));
        return;
      }

      const filepath =
        process.cwd() + '/frontend/assets/domains/' + req.headers.host + '/assets/img/favicon.ico';

      const exists = await fs.promises
        .access(filepath)
        .then(() => true)
        .catch(() => false);

      if (exists) {
        fileCache.set(req.headers.host, filepath);
        res.sendFile(filepath);
        return;
      }

      throw new Error(constants.error.rest.favicon_inexistente + ' para ' + req.headers.host);
    } catch (error) {
      logger.error(error, req.headers.host);
      response.APIError(req, res, constants.error.rest.favicon + ' ' + constants.error.controlador);
    }
  },

  robots: async function (req, res) {
    try {
      res.setHeader('content-type', 'text/plain');
      res.send('User-agent: *\n\nDisallow: /');
    } catch (error) {
      logger.error(error, req.headers.host);
      response.APIError(req, res, constants.error.rest.robots + ' ' + constants.error.controlador);
    }
  },
};
