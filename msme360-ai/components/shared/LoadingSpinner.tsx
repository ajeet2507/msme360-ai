// TODO: Implement LoadingSpinner shared component
// Purpose: Reusable loading spinner for async states
// Props:
//   - size?: "sm" | "md" | "lg" (default: "md")
//   - label?: string (accessible aria-label)
//   - fullPage?: boolean — center in full viewport (for page-level loading)

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  fullPage?: boolean;
}

export default function LoadingSpinner({
  size = "md",
  label = "Loading...",
  fullPage = false,
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label}
      style={fullPage ? { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" } : {}}
    >
      {/* TODO: Replace with animated SVG spinner or CSS spinner */}
      <span aria-hidden="true">⏳ {size}</span>
      <span className="sr-only">{label}</span>
    </div>
  );
}
