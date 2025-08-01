import { z } from 'zod';

export const PostAdminCreateBrand = z.object({
  name: z.string().min(2).max(255),
});
