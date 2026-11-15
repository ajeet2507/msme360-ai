export const ROUTES = {
  LOGIN: "/login",
  SIGNUP: "/signup",
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
  SETTINGS: "/settings",
  NOTIFICATIONS: "/notifications",
  AI_COACH: "/ai-coach",
  REPORTS: "/reports",
  FINANCIAL_HEALTH: "/financial-health",
} as const;

export const PROTECTED_ROUTES = [
  ROUTES.DASHBOARD,
  ROUTES.PROFILE,
  ROUTES.SETTINGS,
  ROUTES.AI_COACH,
  ROUTES.REPORTS,
  ROUTES.FINANCIAL_HEALTH,
] as const;
