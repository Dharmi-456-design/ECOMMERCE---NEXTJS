"use client";

import { useEffect, useState } from "react";
import { Users as UsersIcon, Mail, Shield } from "lucide-react";
import Sidebar from "@/components/Sidebar";

interface UserItem {
  _id: string;
  name: string;
  email: string;
  role: string;
  createdAt?: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadUsers() {
      try {
        const res = await fetch("/api/users");
        const data = await res.json();
        if (cancelled) return;
        if (!res.ok) {
          setError(data.error || "Failed to load users");
          return;
        }
        setUsers(data.users ?? []);
      } catch {
        if (!cancelled) {
          setError("Could not connect to users API");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadUsers();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Sidebar />

      <main className="p-6 md:p-10 lg:ml-64">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Users</h1>
          <p className="text-sm text-slate-400">
            Registered accounts from MongoDB.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <section className="rounded-xl border border-slate-700/80 bg-slate-800/80 p-6 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <UsersIcon size={18} className="text-indigo-600" />
            All Users ({users.length})
          </h2>

          {loading ? (
            <p className="text-sm text-slate-400">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="text-sm text-slate-400">No registered users yet.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {users.map((user) => (
                <div
                  key={user._id}
                  className="rounded-xl border p-4 transition hover:border-indigo-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-600">
                      {user.name.slice(0, 2).toUpperCase()}
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-600">
                      <Shield size={12} />
                      {user.role || "user"}
                    </span>
                  </div>

                  <h3 className="mt-3 font-semibold">{user.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-400">
                    <Mail size={14} />
                    {user.email}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
