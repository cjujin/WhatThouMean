// backend/lib/db/schema.ts
import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const translations = pgTable('translations', {
  id: serial('id').primaryKey(),
  originalText: text('original_text').notNull().unique(), 
  modernText: text('modern_text').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});