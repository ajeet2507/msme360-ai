// TODO: Implement UploadedFilesList component
// Purpose: Displays list of previously uploaded documents for the user
// Columns: File Name | Type | Uploaded On | Status | Actions
// Features:
//   - Status badge: UPLOADING (spinner) | PARSING (pulse) | READY (green) | FAILED (red)
//   - Actions: View parsed data | Delete
//   - Click "View" → opens ParsedDataModal or navigates to detail page
//   - Empty state: illustration + "Upload your first document" CTA
//   - Skeleton loading state while fetching from Firestore

"use client";

import type { UploadedDocument } from "@/types";

interface UploadedFilesListProps {
  documents: UploadedDocument[];
  onDelete?: (documentId: string) => void;
  isLoading?: boolean;
}

export default function UploadedFilesList({
  documents,
  onDelete,
  isLoading = false,
}: UploadedFilesListProps) {
  return (
    <div>
      {/* TODO: Replace with full UploadedFilesList table UI */}
      {isLoading ? (
        <p>Loading documents...</p>
      ) : documents.length === 0 ? (
        <p>No documents uploaded yet.</p>
      ) : (
        <ul>
          {documents.map((doc) => (
            <li key={doc.id}>
              {doc.originalFileName} — {doc.status}
              {onDelete && (
                <button onClick={() => onDelete(doc.id)}>Delete</button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
