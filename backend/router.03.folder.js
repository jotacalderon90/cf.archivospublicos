import controlador from './lib/03.folder/controller.js';

export default {
  /**
   * @swagger
   * /api/filemanager/folder/{id}/total:
   *   get:
   *     tags:
   *       - Folder
   *     summary: total de carpetas
   *     description: total de carpetas
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Identificador de la carpeta codificado en base64
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/api/filemanager/folder/:id/total')
  //@method(['get'])
  total: controlador.total,

  /**
   * @swagger
   * /api/filemanager/folder/{id}/collection:
   *   get:
   *     tags:
   *       - Folder
   *     summary: colección de carpetas
   *     description: colección de carpetas
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Identificador de la carpeta codificado en base64
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   */
  //@route('/api/filemanager/folder/:id/collection')
  //@method(['get'])
  collection: controlador.collection,
};
