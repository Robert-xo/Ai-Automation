import { z } from "zod";

// === ENUMS ===

export const JobCategory = z.enum([
  "website_development",
  "mobile_app_development",
  "game_development",
  "logo_design",
  "branding",
  "ui_ux_design",
]);
export type JobCategory = z.infer<typeof JobCategory>;

export const JobStatus = z.enum([
  "discovered",
  "qualified",
  "applied",
  "replied",
  "interviewing",
  "hired",
  "rejected",
  "skipped",
]);
export type JobStatus = z.infer<typeof JobStatus>;

export const ProposalStyle = z.enum([
  "premium_agency",
  "startup_friendly",
  "corporate",
  "luxury_brand",
  "fast_delivery",
]);
export type ProposalStyle = z.infer<typeof ProposalStyle>;

export const AutomationMode = z.enum(["manual_review", "semi_auto", "full_auto"]);
export type AutomationMode = z.infer<typeof AutomationMode>;

export const SubscriptionTier = z.enum(["free", "starter", "pro", "agency", "enterprise"]);
export type SubscriptionTier = z.infer<typeof SubscriptionTier>;

export const UserRole = z.enum(["admin", "manager", "agent", "client"]);
export type UserRole = z.infer<typeof UserRole>;

export const IntegrationPlatform = z.enum([
  "upwork",
  "freelancer",
  "fiverr",
  "peopleperhour",
  "linkedin",
  "email",
  "slack",
  "telegram",
  "stripe",
]);
export type IntegrationPlatform = z.infer<typeof IntegrationPlatform>;

// === TYPES ===

export interface User {
  id: string;
  email: string;
  name: string | null;
  avatarUrl: string | null;
  role: UserRole;
  subscriptionTier: SubscriptionTier;
  subscriptionStatus: "active" | "inactive" | "past_due" | "canceled";
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  automationMode: AutomationMode;
  createdAt: Date;
  updatedAt: Date;
}

export interface Team {
  id: string;
  name: string;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TeamMember {
  id: string;
  teamId: string;
  userId: string;
  role: "owner" | "admin" | "member";
  profitShare: number;
  createdAt: Date;
}

export interface Job {
  id: string;
  teamId: string;
  title: string;
  description: string;
  category: JobCategory;
  source: IntegrationPlatform;
  sourceJobId: string;
  sourceUrl: string;
  budgetMin: number | null;
  budgetMax: number | null;
  budgetType: "fixed" | "hourly" | "milestone" | null;
  clientCountry: string | null;
  clientRating: number | null;
  clientSpent: number | null;
  clientReviews: number | null;
  skills: string[];
  keywords: string[];
  urgency: "low" | "medium" | "high" | null;
  status: JobStatus;
  qualityScore: number | null;
  isScam: boolean;
  isHighValue: boolean;
  estimatedOutsourceCost: number | null;
  estimatedProfitMargin: number | null;
  aiRecommendation: "apply" | "skip" | "review" | null;
  aiAnalysis: Record<string, unknown> | null;
  postedAt: Date;
  discoveredAt: Date;
  appliedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Proposal {
  id: string;
  jobId: string;
  teamId: string;
  userId: string;
  content: string;
  style: ProposalStyle;
  tone: string;
  cta: string;
  aiGenerated: boolean;
  status: "draft" | "pending_review" | "sent" | "replied" | "accepted" | "rejected";
  score: number | null;
  portfolioItems: string[];
  sentAt: Date | null;
  replyAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface PortfolioItem {
  id: string;
  teamId: string;
  title: string;
  description: string;
  category: JobCategory;
  imageUrls: string[];
  pdfUrl: string | null;
  caseStudy: string | null;
  tags: string[];
  isAiGenerated: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface OutsourcingProject {
  id: string;
  teamId: string;
  jobId: string;
  freelancerId: string;
  title: string;
  description: string;
  budget: number;
  profitMargin: number;
  status: "pending" | "in_progress" | "completed" | "cancelled";
  deadline: Date | null;
  milestones: Milestone[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Milestone {
  id: string;
  projectId: string;
  title: string;
  description: string;
  amount: number;
  status: "pending" | "in_progress" | "completed" | "approved";
  dueDate: Date | null;
  completedAt: Date | null;
  createdAt: Date;
}

export interface Integration {
  id: string;
  teamId: string;
  platform: IntegrationPlatform;
  enabled: boolean;
  config: Record<string, unknown>;
  lastSyncedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ActivityLog {
  id: string;
  teamId: string;
  userId: string | null;
  action: string;
  resource: string;
  resourceId: string;
  metadata: Record<string, unknown> | null;
  ipAddress: string | null;
  createdAt: Date;
}

export interface AnalyticsEvent {
  id: string;
  teamId: string;
  event: string;
  properties: Record<string, unknown>;
  timestamp: Date;
}

export interface ChatMessage {
  id: string;
  teamId: string;
  clientId: string;
  message: string;
  response: string | null;
  aiGenerated: boolean;
  sentAt: Date;
}

export interface Invoice {
  id: string;
  teamId: string;
  clientId: string;
  projectId: string | null;
  amount: number;
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled";
  dueDate: Date;
  paidAt: Date | null;
  createdAt: Date;
}

export interface Subscription {
  id: string;
  teamId: string;
  tier: SubscriptionTier;
  status: "active" | "inactive" | "past_due" | "canceled";
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  stripeSubscriptionId: string | null;
  createdAt: Date;
}

// === CONSTANTS ===

export const JOB_CATEGORIES: { value: JobCategory; label: string }[] = [
  { value: "website_development", label: "Website Development" },
  { value: "mobile_app_development", label: "Mobile App Development" },
  { value: "game_development", label: "Game Development" },
  { value: "logo_design", label: "Logo Design" },
  { value: "branding", label: "Branding" },
  { value: "ui_ux_design", label: "UI/UX Design" },
];

export const PROPOSAL_STYLES: { value: ProposalStyle; label: string; description: string }[] = [
  { value: "premium_agency", label: "Premium Agency", description: "High-end, authoritative tone" },
  { value: "startup_friendly", label: "Startup Friendly", description: "Casual, energetic, modern" },
  { value: "corporate", label: "Corporate", description: "Professional, structured, formal" },
  { value: "luxury_brand", label: "Luxury Brand", description: "Exclusive, refined, elegant" },
  { value: "fast_delivery", label: "Fast Delivery", description: "Quick turnaround focus" },
];

export const AUTOMATION_MODES: { value: AutomationMode; label: string }[] = [
  { value: "manual_review", label: "Manual Review — All actions require approval" },
  { value: "semi_auto", label: "Semi-Auto — Review only high-value or risky actions" },
  { value: "full_auto", label: "Full Automation — AI makes all decisions" },
];

export const SUBSCRIPTION_TIERS: {
  value: SubscriptionTier;
  label: string;
  price: number;
  jobsPerDay: number;
  teamMembers: number;
  integrations: number;
}[] = [
  { value: "free", label: "Free", price: 0, jobsPerDay: 10, teamMembers: 1, integrations: 1 },
  { value: "starter", label: "Starter", price: 29, jobsPerDay: 50, teamMembers: 3, integrations: 3 },
  { value: "pro", label: "Pro", price: 79, jobsPerDay: 200, teamMembers: 10, integrations: 10 },
  { value: "agency", label: "Agency", price: 199, jobsPerDay: 1000, teamMembers: 50, integrations: 20 },
  { value: "enterprise", label: "Enterprise", price: 599, jobsPerDay: 5000, teamMembers: -1, integrations: -1 },
];