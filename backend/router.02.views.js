import controlador from './lib/02.views/controller.js';

export default {
  /**
   * @swagger
   * /:
   *   get:
   *     tags:
   *       - Views
   *     summary: vista de inicio
   *     description: vista de inicio
   */
  //@route('/')
  //@method(['get'])
  index: controlador.index,
};
