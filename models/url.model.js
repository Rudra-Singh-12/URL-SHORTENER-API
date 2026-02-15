import { pgTable, text, uuid, varchar,timestamp } from "drizzle-orm/pg-core";
import { UsersTable } from "./user.model.js";


export const urlsTable = pgTable('urls', {
    id: uuid().primaryKey().defaultRandom(),

    shortCode: varchar('code', { length: 155 }).notNull().unique(),
    targetUrl: text('target_url').notNull(),

    userId: uuid('user_id')
        .references(() => UsersTable.id)
        .notNull(),

    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').$onUpdate(() => new Date()),
})