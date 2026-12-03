"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LayoutDashboard, Users, Tag, CreditCard, Receipt, Wrench, ArrowRight, Briefcase } from "lucide-react";

interface Stats {
  totalUsers: number;
  activeSubscribers: number;
  mrr: number;
}

const MODULES = [
  {
    href: "/admin/overview",
    name: "Overview & Analytics",
    description: "Key metrics, MRR/ARR, recent signups and payments at a glance.",
    icon: LayoutDashboard,
    stat: (s: Stats) => `£${s.mrr.toFixed(2)} MRR`,
  },
  {
    href: "/admin/users",
    name: "User Management",
    description: "Search accounts, promote admins, suspend or delete users.",
    icon: Users,
    stat: (s: Stats) => `${s.totalUsers} users`,
  },
  {
    href: "/admin/jobs",
    name: "Job listings",
    description: "Add, review and close the adverts on the public jobs board.",
    icon: Briefcase,
    stat: null,
  },
  {
    href: "/admin/plans",
    name: "Plans & Pricing",
    description: "Create and edit subscription plans, synced to Stripe.",
    icon: Tag,
    stat: null,
  },
  {
    href: "/admin/subscriptions",
    name: "Subscriptions",
    description: "View active, trialing and cancelled subscriptions.",
    icon: CreditCard,
    stat: (s: Stats) => `${s.activeSubscribers} active`,
  },
  {
    href: "/admin/payments",
    name: "Payments & Refunds",
    description: "Transaction history and Stripe refunds.",
    icon: Receipt,
    stat: null,
  },
  {
    href: "/admin/tools",
    name: "Developer Tools",
    description: "Password hashing and verification utilities.",
    icon: Wrench,
    stat: null,
  },
] as const;

export default function AdminHubPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((res) => (res.ok ? res.json() : null))
      .then(setStats)
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight">Admin modules</h1>
        <p className="mt-1 text-sm text-muted-foreground">Pick a module to manage that part of SponsorAtlas.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {MODULES.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className="surface-card group flex flex-col justify-between p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="grid size-10 place-items-center rounded-lg bg-zinc-900 text-white">
                  <m.icon className="size-5" />
                </span>
                {stats && m.stat && (
                  <span className="text-xs font-medium tabular text-muted-foreground">{m.stat(stats)}</span>
                )}
              </div>
              <h2 className="mt-4 text-base font-semibold">{m.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{m.description}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
              Open module <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
