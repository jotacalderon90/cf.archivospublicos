import controlador from './lib/04.file/controller.js';

export default {
  /**
   * @swagger
   * /api/filemanager/file/{id}/total:
   *   get:
   *     tags:
   *       - File
   *     summary: total de archivos
   *     description: total de archivos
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
  //@route('/api/filemanager/file/:id/total')
  //@method(['get'])
  total: controlador.total,

  /**
   * @swagger
   * /api/filemanager/file/{id}/collection:
   *   get:
   *     tags:
   *       - File
   *     summary: colección de archivos
   *     description: colección de archivos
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
  //@route('/api/filemanager/file/:id/collection')
  //@method(['get'])
  collection: controlador.collection,

  /**
   * @swagger
   * /api/filemanager/file/{id}:
   *   get:
   *     tags:
   *       - File
   *     summary: leer contenido de archivo
   *     description: leer contenido de archivo
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Identificador del archivo codificado en base64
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
  //@route('/api/filemanager/file/:id')
  //@method(['get'])
  read: controlador.read,

  /**
   * @swagger
   * /api/filemanager/file/{id}/download:
   *   get:
   *     tags:
   *       - File
   *     summary: descargar archivo
   *     description: descargar archivo
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Identificador del archivo codificado en base64
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Archivo descargado correctamente
   *         content:
   *           application/octet-stream:
   *             schema:
   *               type: string
   *               format: binary
   */
  //@route('/api/filemanager/file/:id/download')
  //@method(['get'])
  download: controlador.download,

  /**
   * @swagger
   * /api/filemanager/file/{id}/getfile:
   *   get:
   *     tags:
   *       - File
   *     summary: leer archivo directamente
   *     description: leer archivo directamente
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: Identificador del archivo codificado en base64
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Archivo obtenido correctamente
   *         content:
   *           application/octet-stream:
   *             schema:
   *               type: string
   *               format: binary
   */
  //@route('/api/filemanager/file/:id/getfile')
  //@method(['get'])
  get: controlador.get,
};
