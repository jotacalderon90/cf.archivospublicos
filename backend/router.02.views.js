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
   *     responses:
   *       200:
   *         description: Respuesta en HTML
   *         content:
   *           text/html:
   *             schema:
   *               type: string
   */
  //@route('/')
  //@method(['get'])
  index: controlador.index,
};
