import log from 'cl.jotacalderon.cf.framework/lib/log.js';
import response from 'cl.jotacalderon.cf.framework/lib/response.js';

import constants from './constants.js';
import validator from './validator.js';
import service from './service.js';

const logger = log(import.meta.filename);

export default {
  total: async function (req, res) {
    try {
      const parseResult = validator.total.safeParse(req.params);

      if (!parseResult.success) {
        logger.error(constants.error.validacion, req.headers.host);
        response.renderError(req, res, constants.error.validacion);
        return;
      }

      const respuesta = await service.total({ ...parseResult.data, host: req.headers.host });

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error, req.headers.host);
      response.renderError(
        req,
        res,
        constants.error.rest.total + ' ' + constants.error.controlador
      );
    }
  },

  collection: async function (req, res) {
    try {
      const parseResult = validator.collection.safeParse(req.params);

      if (!parseResult.success) {
        logger.error(constants.error.validacion, req.headers.host);
        response.renderError(req, res, constants.error.validacion);
        return;
      }

      const respuesta = await service.collection({ ...parseResult.data, host: req.headers.host });

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error, req.headers.host);
      response.renderError(
        req,
        res,
        constants.error.rest.collection + ' ' + constants.error.controlador
      );
    }
  },

  read: async function (req, res) {
    try {
      const parseResult = validator.read.safeParse(req.params);

      if (!parseResult.success) {
        logger.error(constants.error.validacion, req.headers.host);
        response.renderError(req, res, constants.error.validacion);
        return;
      }

      const respuesta = await service.read({ ...parseResult.data, host: req.headers.host });

      res.send({ data: respuesta });
    } catch (error) {
      logger.error(error, req.headers.host);
      response.renderError(req, res, constants.error.rest.read + ' ' + constants.error.controlador);
    }
  },

  download: async function (req, res) {
    try {
      const parseResult = validator.download.safeParse(req.params);

      if (!parseResult.success) {
        logger.error(constants.error.validacion, req.headers.host);
        response.renderError(req, res, constants.error.validacion);
        return;
      }

      const respuesta = await service.download({ ...parseResult.data, host: req.headers.host });

      res.download(respuesta);
    } catch (error) {
      logger.error(error, req.headers.host);
      response.renderError(
        req,
        res,
        constants.error.rest.download + ' ' + constants.error.controlador
      );
    }
  },

  get: async function (req, res) {
    try {
      const parseResult = validator.get.safeParse(req.params);

      if (!parseResult.success) {
        logger.error(constants.error.validacion, req.headers.host);
        response.renderError(req, res, constants.error.validacion);
        return;
      }

      const respuesta = await service.get({ ...parseResult.data, host: req.headers.host });

      res.sendFile(respuesta);
    } catch (error) {
      logger.error(error, req.headers.host);
      response.renderError(req, res, constants.error.rest.get + ' ' + constants.error.controlador);
    }
  },
};
