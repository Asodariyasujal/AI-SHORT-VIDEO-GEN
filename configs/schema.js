import { boolean, serial, varchar, pgTable } from "drizzle-orm/pg-core";

export const userSchema = pgTable("users", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    imageUrl: varchar("image_url"),
    subscripion: boolean("subscription").default(false)
});
