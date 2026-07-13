// TODO: Implement PageHeader component
// Purpose: Consistent page title + subtitle + optional action button (e.g. "Generate Report")
// Usage: <PageHeader title="Dashboard" subtitle="Financial overview" action={<Button>Generate</Button>} />

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <div>
      {/* TODO: Replace with full PageHeader UI */}
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
      {action && <div>{action}</div>}
    </div>
  );
}
