import { PageHeader } from "@/shared/components/page-header";

export default function ActivitiesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Activities Management"
        subtitle="Review and manage your historical performance data"
      />
      <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-border bg-card text-sm text-muted-foreground shadow-(--shadow-float)">
        This feature is coming next. Approve the foundation to continue.
      </div>
    </div>
  );
}
