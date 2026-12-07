import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// TODO: Add your tables here
export const enquiries = mysqlTable("enquiries", { id: int("id").autoincrement().primaryKey(), businessName: varchar("businessName",{length:180}).notNull(), contactName: varchar("contactName",{length:180}).notNull(), email: varchar("email",{length:254}), phone: varchar("phone",{length:40}), businessType: varchar("businessType",{length:180}), services: text("services").notNull(), problem: text("problem").notNull(), outcome: text("outcome").notNull(), budget: varchar("budget",{length:80}), preferredContact: varchar("preferredContact",{length:20}).notNull(), createdAt: timestamp("createdAt").defaultNow().notNull() });
