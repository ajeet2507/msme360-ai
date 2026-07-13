// TODO: Implement RecentUploadsWidget component
// Purpose: Shows the last 3 uploaded documents on the dashboard
// Each item shows:
//   - Document type icon (GST/Bank/EPFO/UPI)
//   - File name (truncated)
//   - Upload date (relative time: "2 hours ago")
//   - Status badge: UPLOADING | PARSING | READY | FAILED
//   - "View" link for READY documents
// Footer: "Manage all uploads →" link to /upload

"use client";

import type { UploadedDocument } from "@/types";

interface RecentUploadsWidgetProps {
  documents: UploadedDocument[];
}

export default function RecentUploadsWidget({ documents }: RecentUploadsWidgetProps) {
  return (
    <div>
      {/* TODO: Replace with full Recent Uploads Widget UI */}
      <p>Recent Uploads ({documents.length} files)</p>
    </div>
  );
}
