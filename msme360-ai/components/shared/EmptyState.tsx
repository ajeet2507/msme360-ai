// TODO: Implement EmptyState shared component
// Purpose: Consistent empty state UI across all list views
// Props:
//   - title: string
//   - description: string
//   - icon?: React.ReactNode (Lucide icon)
//   - action?: { label: string; href: string } — CTA button
// Usage examples:
//   - No reports yet → "Generate your first report"
//   - No documents → "Upload your first document"
//   - No chat history → "Start a conversation with your AI Coach"

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: { label: string; href: string };
}

export default function EmptyState({
  title,
  description,
  icon,
  action,
}: EmptyStateProps) {
  return (
    <div>
      {/* TODO: Replace with full EmptyState UI with illustration */}
      {icon && <div>{icon}</div>}
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <a href={action.href}>{action.label}</a>}
    </div>
  );
}
