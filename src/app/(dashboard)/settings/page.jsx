"use client";

export default function SettingsPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Account settings will be available here.
        </p>
      </div>
      <div className="max-w-xl rounded-2xl border border-border bg-card p-6">
        <p className="text-sm text-muted-foreground">
          There are no configurable settings yet.
        </p>
      </div>
    </section>
  );
}
