// TODO: Define all application-wide constants
// Keep magic numbers and strings centralized here for easy tuning

// ─── App Metadata ─────────────────────────────────────────────────────────────

export const APP_NAME = "MSME360 AI" as const;
export const APP_TAGLINE = "Financial Health Intelligence for Indian MSMEs" as const;
export const APP_VERSION = "1.0.0-hackathon" as const;

// ─── Scoring Weights ──────────────────────────────────────────────────────────
// Must sum to 1.0

export const SCORE_WEIGHTS = {
  gstCompliance: 0.25,
  cashFlowHealth: 0.25,
  profitability: 0.20,
  epfoCompliance: 0.15,
  upiActivity: 0.15,
} as const;

// ─── Score Bands ──────────────────────────────────────────────────────────────

export const SCORE_BANDS = {
  EXCELLENT: { min: 80, max: 100, label: "Excellent", color: "emerald" },
  GOOD:      { min: 60, max: 79,  label: "Good",      color: "blue"    },
  FAIR:      { min: 40, max: 59,  label: "Fair",       color: "amber"   },
  POOR:      { min: 0,  max: 39,  label: "Poor",       color: "red"     },
} as const;

// ─── Supported Document Types ─────────────────────────────────────────────────

export const DOCUMENT_TYPES = {
  GST:  { id: "gst",  label: "GST Returns",         acceptedFormats: ["pdf", "json", "csv"] },
  BANK: { id: "bank", label: "Bank Statement",       acceptedFormats: ["pdf", "csv", "json"] },
  EPFO: { id: "epfo", label: "EPFO ECR Challan",     acceptedFormats: ["pdf"]               },
  UPI:  { id: "upi",  label: "UPI Transactions",     acceptedFormats: ["csv", "xlsx"]        },
} as const;

// ─── Indian Industry Sectors (for business profile) ───────────────────────────

export const INDUSTRY_SECTORS = [
  "Manufacturing",
  "Retail & Trading",
  "Services (IT/ITeS)",
  "Healthcare",
  "Food & Agriculture",
  "Construction",
  "Textile & Apparel",
  "Education",
  "Logistics & Transport",
  "Other",
] as const;

// ─── Indian States ────────────────────────────────────────────────────────────

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu & Kashmir", "Ladakh",
] as const;

// ─── Navigation Routes ────────────────────────────────────────────────────────

export const ROUTES = {
  HOME:      "/",
  LOGIN:     "/login",
  DASHBOARD: "/dashboard",
  REPORTS:   "/reports",
  UPLOAD:    "/upload",
  AI_COACH:  "/ai-coach",
  SETTINGS:  "/settings",
} as const;

// ─── Firestore Collection Names ───────────────────────────────────────────────

export const COLLECTIONS = {
  USERS:         "users",
  REPORTS:       "reports",
  DOCUMENTS:     "documents",
  CONVERSATIONS: "conversations",
  MESSAGES:      "messages",
} as const;

// ─── File Size Limits ─────────────────────────────────────────────────────────

export const MAX_FILE_SIZE_MB = 10;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

// ─── AI Config ────────────────────────────────────────────────────────────────

export const GEMINI_MODELS = {
  FLASH: "gemini-2.0-flash",
  PRO:   "gemini-2.0-pro",
} as const;

export const MAX_CHAT_HISTORY_MESSAGES = 20; // Keep last N messages for context window
