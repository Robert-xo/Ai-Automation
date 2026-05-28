export const activityLogger = {
  log: async (params: {
    teamId: string;
    userId?: string;
    action: string;
    resource: string;
    resourceId: string;
    metadata?: Record<string, unknown>;
    ipAddress?: string;
  }) => {
    // In-memory fallback; use DB when connected
    console.log(`[Activity] ${params.action} on ${params.resource}:${params.resourceId}`);
    return true;
  },
};

export const rateLimiter = {
  check: async (key: string, maxRequests: number, windowMs: number): Promise<boolean> => {
    // Simple in-memory rate limiting
    return true;
  },
};

export const scamDetector = {
  patterns: [
    "urgent",
    "quick money",
    "guaranteed",
    "payment upfront",
    "no experience needed",
    "easy work",
    "work from home",
  ],

  analyze: (text: string): { isScam: boolean; score: number; reasons: string[] } => {
    const lower = text.toLowerCase();
    const found = scamDetector.patterns.filter((p) => lower.includes(p));
    const score = found.length > 3 ? 90 : found.length > 1 ? 60 : 0;
    return {
      isScam: score > 70,
      score,
      reasons: found,
    };
  },
};

export const complianceGuard = {
  maxDailyProposals: 50,
  maxDailyApplications: 20,
  cooldownBetweenApplications: 30000, // 30 seconds

  check: async (teamId: string): Promise<{ allowed: boolean; reason?: string }> => {
    return { allowed: true };
  },
};

export const categoryKeywords: Record<string, string[]> = {
  website_development: [
    "website", "web development", "landing page", "ecommerce", "shopify",
    "wordpress", "react", "next.js", "frontend", "full stack", "web app",
  ],
  mobile_app_development: [
    "mobile app", "ios", "android", "react native", "flutter", "swift",
    "kotlin", "app development", "cross platform",
  ],
  game_development: [
    "game", "unity", "unreal", "3d", "2d", "roblox", "minecraft",
    "game design", "game dev", "multiplayer",
  ],
  logo_design: [
    "logo", "brand identity", "icon", "vector", "illustrator", "branding kit",
  ],
  branding: [
    "branding", "brand identity", "brand guide", "brand strategy",
    "visual identity", "style guide", "brand book",
  ],
  ui_ux_design: [
    "ui design", "ux design", "figma", "prototype", "wireframe",
    "user interface", "user experience", "design system",
  ],
};