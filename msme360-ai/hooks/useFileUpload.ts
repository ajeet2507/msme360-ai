// TODO: Implement useFileUpload hook
// Purpose: Manages the file upload flow to Firebase Storage + parsing via /api/upload
// Returns:
//   - upload: (file: File, documentType: string) => Promise<UploadedDocument>
//   - progress: number          — upload progress 0–100
//   - isUploading: boolean
//   - error: string | null
//   - uploadedFiles: UploadedDocument[]  — list of user's uploaded docs (from Firestore)
//
// Implementation notes:
//   - Use Firebase Storage uploadBytesResumable for progress tracking
//   - After storage upload completes, call POST /api/upload to parse the file
//   - Store metadata in Firestore: users/{uid}/documents/{fileId}
//   - Emit toast notifications on success/error

"use client";

import type { UploadedDocument } from "@/types";

export function useFileUpload() {
  // TODO: Implement file upload hook
  return {
    upload: async (_file: File, _documentType: string): Promise<UploadedDocument> => {
      throw new Error("upload — not yet implemented");
    },
    progress: 0,
    isUploading: false,
    error: null as string | null,
    uploadedFiles: [] as UploadedDocument[],
  };
}
