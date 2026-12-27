// genera carpeta por defecto si no existe
import log from 'cl.jotacalderon.cf.framework/lib/log.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const logger = log(import.meta.filename);

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const host = process.env.TEST_HOST?.trim();

if (host) {
  const domains = path.join(__dirname, 'frontend', 'assets', 'domains');
  const hostDir = path.join(domains, host);

  if (path.dirname(hostDir) !== domains) {
    throw new Error(`TEST_HOST no válido: ${host}`);
  }

  const ruta = path.join(hostDir, 'assets');

  if (!fs.existsSync(ruta)) {
    fs.mkdirSync(ruta, { recursive: true }); // crea todos los niveles que falten
    console.log(`Carpeta creada: ${ruta}`);
  }
  
  logger.info('TEST_HOST');
  logger.info(ruta);
}