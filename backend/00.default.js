// genera carpeta por defecto si no existe
import log from 'cl.jotacalderon.cf.framework/lib/log.js';
import fs from 'node:fs';
import path from 'node:path';

const logger = log(import.meta.filename);

const host = process.env.TEST_HOST?.trim();

if (host) {
  const domains = path.join(process.cwd(), 'frontend', 'assets', 'domains');
  const hostDir = path.join(domains, host);

  if (path.dirname(hostDir) !== domains) {
    throw new Error(`TEST_HOST no válido: ${host}`);
  }

  const ruta = path.join(hostDir, 'assets');
  const archivo = path.join(ruta, 'demo.txt');
  
  fs.mkdirSync(ruta, { recursive: true });

  try {
    // 'wx': escribe solo si el archivo no existe
    fs.writeFileSync(archivo, 'hola :) :) :)', { flag: 'wx' });
    logger.info(`Archivo creado: ${archivo}`);
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    logger.info(`El archivo ya existe: ${archivo}`);
  }
  
}