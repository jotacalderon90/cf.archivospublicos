import z from 'zod';

import validator from '../validator.js';

export default {
  total: z.object({
    id: validator.b64,
  }),

  collection: z.object({
    id: validator.b64,
  }),

  read: z.object({
    id: validator.b64,
  }),

  download: z.object({
    id: validator.b64,
  }),

  get: z.object({
    id: validator.b64,
  }),
};
