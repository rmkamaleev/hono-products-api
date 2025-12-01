import { z } from 'zod';

export const numericIdSchema = z.number().int().positive();
export const currencySchema = z.string().length(3).default('USD');