import { text, integer, sqliteTable } from 'drizzle-orm/sqlite-core';

export const rooms = sqliteTable('rooms', {
  id: text('id').primaryKey(),
  code: text('code').notNull().unique(),
  name: text('name').notNull(),
  createdAt: integer('created_at').notNull(),
});

export const strokes = sqliteTable('strokes', {
  id: text('id').primaryKey(),
  roomId: text('room_id')
    .notNull()
    .references(() => rooms.id, { onDelete: 'cascade' }),
  brushType: text('brush_type').notNull(),
  color: text('color').notNull(),
  points: text('points').notNull(), // JSON string
  createdAt: integer('created_at').notNull(),
});
