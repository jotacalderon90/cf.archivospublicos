import z from 'zod';

import validator from '../validator.js';

export default {
  total: z.object({
    id: validator.b64,
  }),

  collection: z.object({
    id: validator.b64,
  }),
};
