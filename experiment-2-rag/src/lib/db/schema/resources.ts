import { pgTable, text, timestamp, varchar } from 'drizzle-orm/pg-core';
import { nanoid } from '@/lib/utils';
import { z } from 'zod';

export const resources = pgTable('resources', {
  id: varchar('id', { length: 191 })
    .primaryKey()
    .$defaultFn(() => nanoid()),
  content: text('content').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export type Resource = typeof resources.$inferSelect;
export type NewResource = typeof resources.$inferInsert;

export const insertResourceSchema = z.object({
  content: z.string().min(1).describe('The content of the resource'),
});

export type NewResourceParams = z.infer<typeof insertResourceSchema>;
