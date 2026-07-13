import { PageHeader } from "@/shared/components/page-header";

export default function ImportDataPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Import Activity Data"
        subtitle="Synchronize your historical performance metrics from Garmin, Strava, or custom CSV files."
      />
      <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-border bg-card text-sm text-muted-foreground shadow-(--shadow-float)">
        This feature is coming next. Approve the foundation to continue.
      </div>
    </div>
  );
}
