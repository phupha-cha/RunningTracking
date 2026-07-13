import { PageHeader } from "@/shared/components/page-header";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        subtitle="Deep dive into your long-term performance trends."
      />
      <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-border bg-card text-sm text-muted-foreground shadow-(--shadow-float)">
        This feature is coming next. Approve the foundation to continue.
      </div>
    </div>
  );
}
