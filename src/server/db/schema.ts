import {
  pgTable,
  text,
  timestamp,
  integer,
  decimal,
  boolean,
  jsonb,
  uuid,
  varchar,
  primaryKey,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// === NEXT AUTH ADAPTER TABLES ===
export const accounts = pgTable(
  "accounts",
  {
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    type: varchar("type", { length: 255 }).notNull(),
    provider: varchar("provider", { length: 255 }).notNull(),
    providerAccountId: varchar("provider_account_id", { length: 255 }).notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: varchar("token_type", { length: 255 }),
    scope: varchar("scope", { length: 255 }),
    id_token: text("id_token"),
    session_state: varchar("session_state", { length: 255 }),
  },
  (account) => ({
    compoundKey: primaryKey({ columns: [account.provider, account.providerAccountId] }),
  })
);

export const sessions = pgTable("sessions", {
  sessionToken: varchar("session_token", { length: 255 }).notNull().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
  "verification_tokens",
  {
    identifier: varchar("identifier", { length: 255 }).notNull(),
    token: varchar("token", { length: 255 }).notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (vt) => ({
    compoundKey: primaryKey({ columns: [vt.identifier, vt.token] }),
  })
);

// === USERS ===
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  avatarUrl: text("avatar_url"),
  role: varchar("role", { length: 20 }).notNull().default("manager"),
  subscriptionTier: varchar("subscription_tier", { length: 20 }).notNull().default("free"),
  subscriptionStatus: varchar("subscription_status", { length: 20 }).notNull().default("inactive"),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  automationMode: varchar("automation_mode", { length: 20 }).notNull().default("manual_review"),
  emailVerified: timestamp("email_verified"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// === TEAMS ===
export const teams = pgTable("teams", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  ownerId: uuid("owner_id").notNull().references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const teamMembers = pgTable("team_members", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamId: uuid("team_id").notNull().references(() => teams.id),
  userId: uuid("user_id").notNull().references(() => users.id),
  role: varchar("role", { length: 20 }).notNull().default("member"),
  profitShare: decimal("profit_share", { precision: 5, scale: 2 }).default("0"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// === JOBS ===
export const jobs = pgTable("jobs", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamId: uuid("team_id").notNull().references(() => teams.id),
  title: text("title").notNull(),
  description: text("description"),
  category: varchar("category", { length: 50 }).notNull(),
  source: varchar("source", { length: 50 }).notNull(),
  sourceJobId: text("source_job_id"),
  sourceUrl: text("source_url"),
  budgetMin: decimal("budget_min", { precision: 10, scale: 2 }),
  budgetMax: decimal("budget_max", { precision: 10, scale: 2 }),
  budgetType: varchar("budget_type", { length: 20 }),
  clientCountry: varchar("client_country", { length: 100 }),
  clientRating: decimal("client_rating", { precision: 3, scale: 2 }),
  clientSpent: decimal("client_spent", { precision: 10, scale: 2 }),
  clientReviews: integer("client_reviews"),
  skills: text("skills").array(),
  keywords: text("keywords").array(),
  urgency: varchar("urgency", { length: 10 }),
  status: varchar("status", { length: 20 }).notNull().default("discovered"),
  qualityScore: integer("quality_score"),
  isScam: boolean("is_scam").notNull().default(false),
  isHighValue: boolean("is_high_value").notNull().default(false),
  estimatedOutsourceCost: decimal("estimated_outsource_cost", { precision: 10, scale: 2 }),
  estimatedProfitMargin: decimal("estimated_profit_margin", { precision: 5, scale: 2 }),
  aiRecommendation: varchar("ai_recommendation", { length: 10 }),
  aiAnalysis: jsonb("ai_analysis"),
  postedAt: timestamp("posted_at"),
  discoveredAt: timestamp("discovered_at").notNull().defaultNow(),
  appliedAt: timestamp("applied_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// === PROPOSALS ===
export const proposals = pgTable("proposals", {
  id: uuid("id").defaultRandom().primaryKey(),
  jobId: uuid("job_id").notNull().references(() => jobs.id),
  teamId: uuid("team_id").notNull().references(() => teams.id),
  userId: uuid("user_id").notNull().references(() => users.id),
  content: text("content").notNull(),
  style: varchar("style", { length: 30 }).notNull().default("premium_agency"),
  tone: text("tone"),
  cta: text("cta"),
  aiGenerated: boolean("ai_generated").notNull().default(true),
  status: varchar("status", { length: 20 }).notNull().default("draft"),
  score: integer("score"),
  portfolioItems: text("portfolio_items").array(),
  sentAt: timestamp("sent_at"),
  replyAt: timestamp("reply_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// === PORTFOLIO ===
export const portfolioItems = pgTable("portfolio_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamId: uuid("team_id").notNull().references(() => teams.id),
  title: text("title").notNull(),
  description: text("description"),
  category: varchar("category", { length: 50 }).notNull(),
  imageUrls: text("image_urls").array(),
  pdfUrl: text("pdf_url"),
  caseStudy: text("case_study"),
  tags: text("tags").array(),
  isAiGenerated: boolean("is_ai_generated").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// === OUTSOURCING ===
export const outsourcingProjects = pgTable("outsourcing_projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamId: uuid("team_id").notNull().references(() => teams.id),
  jobId: uuid("job_id").references(() => jobs.id),
  freelancerId: uuid("freelancer_id").references(() => users.id),
  title: text("title").notNull(),
  description: text("description"),
  budget: decimal("budget", { precision: 10, scale: 2 }).notNull(),
  profitMargin: decimal("profit_margin", { precision: 5, scale: 2 }),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  deadline: timestamp("deadline"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const milestones = pgTable("milestones", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id").notNull().references(() => outsourcingProjects.id),
  title: text("title").notNull(),
  description: text("description"),
  amount: decimal("amount", { precision: 10, scale: 2 }),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  dueDate: timestamp("due_date"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// === INTEGRATIONS ===
export const integrations = pgTable("integrations", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamId: uuid("team_id").notNull().references(() => teams.id),
  platform: varchar("platform", { length: 50 }).notNull(),
  enabled: boolean("enabled").notNull().default(true),
  config: jsonb("config").default({}),
  lastSyncedAt: timestamp("last_synced_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// === SUBSCRIPTIONS ===
export const subscriptions = pgTable("subscriptions", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamId: uuid("team_id").notNull().references(() => teams.id),
  tier: varchar("tier", { length: 20 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("inactive"),
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// === ACTIVITY LOGS ===
export const activityLogs = pgTable("activity_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamId: uuid("team_id").notNull().references(() => teams.id),
  userId: uuid("user_id").references(() => users.id),
  action: text("action").notNull(),
  resource: text("resource").notNull(),
  resourceId: text("resource_id"),
  metadata: jsonb("metadata"),
  ipAddress: text("ip_address"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// === CHAT MESSAGES ===
export const chatMessages = pgTable("chat_messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamId: uuid("team_id").notNull().references(() => teams.id),
  clientId: text("client_id").notNull(),
  message: text("message").notNull(),
  response: text("response"),
  aiGenerated: boolean("ai_generated").notNull().default(false),
  sentAt: timestamp("sent_at").notNull().defaultNow(),
});

// === INVOICES ===
export const invoices = pgTable("invoices", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamId: uuid("team_id").notNull().references(() => teams.id),
  clientId: text("client_id").notNull(),
  projectId: uuid("project_id").references(() => outsourcingProjects.id),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("draft"),
  dueDate: timestamp("due_date"),
  paidAt: timestamp("paid_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// === RELATIONS ===
export const usersRelations = relations(users, ({ many }) => ({
  teams: many(teamMembers),
  proposals: many(proposals),
  activityLogs: many(activityLogs),
}));

export const teamsRelations = relations(teams, ({ many }) => ({
  members: many(teamMembers),
  jobs: many(jobs),
  proposals: many(proposals),
  portfolioItems: many(portfolioItems),
  outsourcingProjects: many(outsourcingProjects),
  integrations: many(integrations),
  subscriptions: many(subscriptions),
  activityLogs: many(activityLogs),
  chatMessages: many(chatMessages),
  invoices: many(invoices),
}));

export const jobsRelations = relations(jobs, ({ many }) => ({
  proposals: many(proposals),
}));