// genera carpeta por defecto si no existe
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const host = process.env.TEST_HOST?.trim();

if (host) {
  const base = path.join(__dirname, 'frontend', 'assets', 'domains');
  const ruta = path.join(base, host);

  // evita valores como "../../algo"
  if (path.dirname(ruta) !== base) {
    throw new Error(`TEST_HOST no válido: ${host}`);
  }

  // si ya existe no hace nada; si no, la crea junto con las carpetas padre
  fs.mkdirSync(ruta, { recursive: true });
}