// TODO: Implement /api/upload route
// Method: POST (multipart/form-data)
// Purpose: Receive uploaded file, parse it, store parsed data in Firestore
// Input: FormData { file: File; documentType: DocumentType; userId: string }
// Output: { fileId: string; parsedData: ParsedDocumentData; status: "success" | "error" }
//
// Supported document types:
//   - "gst"    → Parse GSTR-1 / GSTR-3B PDF or JSON
//   - "bank"   → Parse bank statement CSV / Account Aggregator JSON
//   - "epfo"   → Parse EPFO ECR challan PDF
//   - "upi"    → Parse UPI transaction export CSV
//
// Implementation steps:
//   1. Validate + authenticate request
//   2. Read file buffer from FormData
//   3. Upload raw file to Firebase Storage: users/{uid}/documents/{fileId}
//   4. Parse file using services/document-parser.ts (PDF → pdf-parse, CSV → papaparse)
//   5. Store parsed structured data in Firestore: users/{uid}/documents/{fileId}/parsed
//   6. Return parsed data summary to client

import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest): Promise<NextResponse> {
  // TODO: Implement file upload + parsing logic
  return NextResponse.json({ message: "Upload endpoint — not yet implemented" }, { status: 501 });
}
