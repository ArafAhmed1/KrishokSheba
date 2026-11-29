"use client";

import { useAuthContext } from "@/contexts/AuthProvider";

export default function ProfilePage() {
  const { user } = useAuthContext();

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View your account information.
        </p>
      </div>
      <div className="max-w-xl rounded-2xl border border-border bg-card p-6 space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
            Name
          </p>
          <p className="mt-1 text-foreground">{user?.name || "Not set"}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
            Email
          </p>
          <p className="mt-1 text-foreground">{user?.email || "Not set"}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
            Role
          </p>
          <p className="mt-1 capitalize text-foreground">{user?.role || "Member"}</p>
        </div>
      </div>
    </section>
  );
}
