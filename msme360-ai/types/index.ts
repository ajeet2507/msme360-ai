// TODO: Define all shared TypeScript types and interfaces for MSME360 AI
// This is the single source of truth for all data shapes used across:
//   - API routes, lib functions, components, hooks, services

// ─── User & Auth ──────────────────────────────────────────────────────────────

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: string; // ISO timestamp
  updatedAt: string;
  businessProfile?: BusinessProfile;
}

export interface BusinessProfile {
  businessName: string;
  gstNumber: string;
  industry: string;
  state: string;
  annualTurnoverBracket: TurnoverBracket;
}

export type TurnoverBracket =
  | "BELOW_10L"
  | "10L_TO_50L"
  | "50L_TO_1CR"
  | "1CR_TO_5CR"
  | "ABOVE_5CR";

// ─── Financial Health Score ───────────────────────────────────────────────────

export interface FinancialHealthScore {
  overallScore: number; // 0–100
  gstComplianceScore: number;
  cashFlowScore: number;
  profitabilityScore: number;
  epfoComplianceScore: number;
  upiActivityScore: number;
  scoreBand: ScoreBand;
  generatedAt: string; // ISO timestamp
}

export type ScoreBand = "EXCELLENT" | "GOOD" | "FAIR" | "POOR";

export interface ScoreBreakdown {
  dimensions: ScoreDimension[];
  totalScore: number;
  previousTotalScore?: number;
  delta?: number; // change vs previous report
}

export interface ScoreDimension {
  key: string;
  label: string;
  score: number;
  weight: number;
  weightedScore: number;
  previousScore?: number;
  delta?: number;
  insights: string[];
}

// ─── Financial Data ───────────────────────────────────────────────────────────

/**
 * Aggregated snapshot of all parsed financial data for a user at a point in time.
 * Passed to the score engine and Gemini for analysis.
 */
export interface FinancialDataSnapshot {
  userId: string;
  periodStart: string; // ISO date
  periodEnd: string;   // ISO date
  gstData?: GstData;
  bankData?: BankStatementData;
  epfoData?: EpfoData;
  upiData?: UpiData;
}

// ─── GST Data ─────────────────────────────────────────────────────────────────

export interface GstData {
  gstin: string;
  filingHistory: GstFiling[];
  totalTaxLiability: number;
  totalItcClaimed: number;
  lateFees: number;
  complianceRate: number; // % of returns filed on time
}

export interface GstFiling {
  returnType: "GSTR-1" | "GSTR-3B" | "GSTR-9";
  period: string;   // e.g., "2024-04"
  filedDate: string;
  dueDate: string;
  isLate: boolean;
  taxPayable: number;
  itcClaimed: number;
}

// ─── Bank Statement Data ──────────────────────────────────────────────────────

export interface BankStatementData {
  accountNumber: string; // masked, e.g., XXXX1234
  bankName: string;
  transactions: BankTransaction[];
  openingBalance: number;
  closingBalance: number;
  totalCredits: number;
  totalDebits: number;
  averageMonthlyBalance: number;
}

export interface BankTransaction {
  date: string;       // ISO date
  description: string;
  amount: number;     // positive = credit, negative = debit
  balance: number;
  category?: TransactionCategory;
}

export type TransactionCategory =
  | "REVENUE"
  | "EXPENSE_OPERATIONAL"
  | "EXPENSE_PAYROLL"
  | "EXPENSE_TAX"
  | "LOAN_REPAYMENT"
  | "UPI_CREDIT"
  | "UPI_DEBIT"
  | "OTHER";

// ─── EPFO Data ────────────────────────────────────────────────────────────────

export interface EpfoData {
  establishmentCode: string;
  employeeCount: number;
  contributions: EpfoContribution[];
  totalContributionAmount: number;
  complianceRate: number;
}

export interface EpfoContribution {
  month: string; // e.g., "2024-04"
  paidDate: string;
  dueDate: string;
  isLate: boolean;
  employeeContribution: number;
  employerContribution: number;
  totalAmount: number;
  employeesCovered: number;
}

// ─── UPI Data ─────────────────────────────────────────────────────────────────

export interface UpiData {
  upiId: string;
  transactions: UpiTransaction[];
  totalCreditAmount: number;
  totalDebitAmount: number;
  totalTransactionCount: number;
  merchantCount: number; // unique merchants
}

export interface UpiTransaction {
  date: string;
  transactionId: string;
  amount: number;
  type: "CREDIT" | "DEBIT";
  counterparty: string;
  status: "SUCCESS" | "FAILED" | "PENDING";
}

// ─── AI Insights ──────────────────────────────────────────────────────────────

export interface AIInsight {
  id: string;
  category: ScoreCategory;
  severity: "CRITICAL" | "WARNING" | "INFO" | "POSITIVE";
  title: string;
  description: string;
  actionItems: string[];
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: "HIGH" | "MEDIUM" | "LOW";
  estimatedImpact: string; // e.g., "+5 to +10 score points"
  category: ScoreCategory;
}

export type ScoreCategory =
  | "gst_compliance"
  | "cash_flow"
  | "profitability"
  | "epfo_compliance"
  | "upi_activity"
  | "overall";

// ─── Reports ──────────────────────────────────────────────────────────────────

export interface FinancialReport {
  id: string;
  userId: string;
  createdAt: string;
  status: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
  score?: FinancialHealthScore;
  breakdown?: ScoreBreakdown;
  insights?: AIInsight[];
  recommendations?: Recommendation[];
  aiSummary?: string;
  dataSnapshot?: FinancialDataSnapshot;
}

// ─── Chat ─────────────────────────────────────────────────────────────────────

export interface ChatConversation {
  id: string;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessageEntry[];
}

export interface ChatMessageEntry {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
}

// ─── Uploaded Document ────────────────────────────────────────────────────────

export interface UploadedDocument {
  id: string;
  userId: string;
  documentType: "gst" | "bank" | "epfo" | "upi";
  originalFileName: string;
  storageUrl: string;
  uploadedAt: string;
  parsedAt?: string;
  status: "UPLOADING" | "PARSING" | "READY" | "FAILED";
  parsedData?: Record<string, unknown>;
}
