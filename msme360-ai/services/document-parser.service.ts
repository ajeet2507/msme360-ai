// TODO: Implement document parsing service
// Purpose: Parse different financial document formats into structured data
// Used by /api/upload after storing the raw file in Firebase Storage
//
// Parsing strategy:
//   - PDF files  → Use Gemini's document understanding (multimodal input)
//   - CSV files  → Use papaparse for structured CSV parsing
//   - JSON files → Direct JSON.parse with schema validation (zod)
//   - XLSX files → Use xlsx library to extract sheet data

import type { GstData, BankStatementData, EpfoData, UpiData } from "@/types";

/**
 * TODO: Parse GST return documents (GSTR-1, GSTR-3B)
 * Supports: PDF (via Gemini), JSON (Account Aggregator format)
 */
export async function parseGstDocument(
  _fileBuffer: Buffer,
  _mimeType: string
): Promise<GstData> {
  // TODO: Implement GST document parsing
  throw new Error("parseGstDocument — not yet implemented");
}

/**
 * TODO: Parse bank statements
 * Supports: CSV (bank export), JSON (Account Aggregator AA format)
 */
export async function parseBankStatement(
  _fileBuffer: Buffer,
  _mimeType: string
): Promise<BankStatementData> {
  // TODO: Implement bank statement parsing
  throw new Error("parseBankStatement — not yet implemented");
}

/**
 * TODO: Parse EPFO ECR challan receipts
 * Supports: PDF (Gemini multimodal extraction)
 */
export async function parseEpfoDocument(
  _fileBuffer: Buffer,
  _mimeType: string
): Promise<EpfoData> {
  // TODO: Implement EPFO document parsing
  throw new Error("parseEpfoDocument — not yet implemented");
}

/**
 * TODO: Parse UPI transaction exports
 * Supports: CSV (PhonePe, GPay, Paytm export formats)
 */
export async function parseUpiDocument(
  _fileBuffer: Buffer,
  _mimeType: string
): Promise<UpiData> {
  // TODO: Implement UPI transaction parsing
  throw new Error("parseUpiDocument — not yet implemented");
}

/**
 * TODO: Detect MIME type from file buffer (magic bytes)
 */
export function detectMimeType(_buffer: Buffer): string {
  // TODO: Implement MIME type detection
  return "application/octet-stream";
}
