// TODO: Implement DropZone component
// Purpose: Drag-and-drop file upload area for the /upload page
// Features:
//   - Drag-over visual feedback (border glow, background change)
//   - Click to browse file picker
//   - File type validation (PDF, CSV, XLSX, JSON only)
//   - File size validation (max 10MB — from constants.ts MAX_FILE_SIZE_MB)
//   - Show selected file preview: name, size, type icon
//   - Error messages for invalid files
//   - Progress bar overlay while uploading

"use client";

interface DropZoneProps {
  documentType: string;
  onFileSelected: (file: File) => void;
  accept?: string;
  isUploading?: boolean;
  progress?: number;
}

export default function DropZone({
  documentType,
  onFileSelected,
  isUploading = false,
  progress = 0,
}: DropZoneProps) {
  return (
    <div>
      {/* TODO: Replace with full DropZone UI with drag-and-drop */}
      <p>Drop your {documentType} file here</p>
      {isUploading && <progress value={progress} max={100} />}
      <input
        type="file"
        accept=".pdf,.csv,.xlsx,.json"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFileSelected(file);
        }}
      />
    </div>
  );
}
