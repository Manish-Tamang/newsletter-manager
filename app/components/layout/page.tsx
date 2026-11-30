import type React from "react"
import type { LucideIcon } from "lucide-react"
import { TrendingDown, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

export function Page({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto max-w-4xl space-y-12 px-6 pb-12 pt-8", className)}>{children}</div>
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  actions?: React.ReactNode
}) {
  return (
    <header className="space-y-3">
      <h1 className="text-display font-medium text-black">{title}</h1>
      {description && <p className="max-w-2xl text-body text-neutral-500">{description}</p>}
      {actions && <div className="flex flex-wrap items-center gap-3 pt-3">{actions}</div>}
    </header>
  )
}

export function Meta({ children, tone = "sky" }: { children: React.ReactNode; tone?: "sky" | "neutral" }) {
  return (
    <span className="inline-flex items-center gap-2 text-meta text-neutral-500">
      <span className={cn("size-1.5 rounded-full", tone === "sky" ? "bg-sky-500" : "bg-neutral-300")} />
      {children}
    </span>
  )
}

export function Section({
  label,
  aside,
  className,
  children,
}: {
  label: string
  aside?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <section className={cn("space-y-4", className)}>
      <div className="flex min-h-8 items-center justify-between gap-4">
        <h2 className="eyebrow">{label}</h2>
        {aside}
      </div>
      {children}
    </section>
  )
}

export type Stat = { label: string; value: React.ReactNode; change?: string; note?: string }

const statCols: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
}

export function StatGrid({ stats }: { stats: Stat[] }) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-black/10 bg-black/[0.06]",
        statCols[stats.length] ?? "sm:grid-cols-3",
      )}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="space-y-2 bg-white p-5">
          <div className="text-meta text-neutral-500">{stat.label}</div>
          <div className="text-stat font-medium text-black">{stat.value}</div>
          {(stat.change || stat.note) && (
            <div className="flex items-center gap-1 text-meta">
              {stat.change &&
                (stat.change.startsWith("-") ? (
                  <>
                    <TrendingDown className="size-3 text-neutral-500" />
                    <span className="text-neutral-700">{stat.change}</span>
                  </>
                ) : (
                  <>
                    <TrendingUp className="size-3 text-sky-600" />
                    <span className="text-sky-700">{stat.change}</span>
                  </>
                ))}
              {stat.note && <span className="text-neutral-400">{stat.note}</span>}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export function ListCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("divide-y divide-black/[0.06] overflow-hidden rounded-xl border border-black/10", className)}>
      {children}
    </div>
  )
}

export function ListRow({
  title,
  meta,
  trailing,
  className,
}: {
  title: React.ReactNode
  meta?: React.ReactNode
  trailing?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-neutral-50", className)}>
      <div className="min-w-0 space-y-1">
        <div className="truncate text-body text-black">{title}</div>
        {meta && <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-meta text-neutral-500">{meta}</div>}
      </div>
      {trailing && <div className="flex shrink-0 items-center gap-6 text-meta">{trailing}</div>}
    </div>
  )
}

export function Figure({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="text-right">
      <div className="text-body font-medium text-black">{value}</div>
      <div className="text-caption text-neutral-500">{label}</div>
    </div>
  )
}

export function StatusChip({ status }: { status: string }) {
  const dot: Record<string, string> = {
    sent: "bg-emerald-500",
    active: "bg-emerald-500",
    scheduled: "bg-sky-500",
    draft: "bg-neutral-300",
    unsubscribed: "bg-neutral-300",
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-neutral-100 px-2 py-0.5 text-caption font-medium capitalize leading-4 text-neutral-700">
      <span className={cn("size-1.5 rounded-full", dot[status.toLowerCase()] ?? "bg-neutral-300")} />
      {status}
    </span>
  )
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon?: LucideIcon | React.ComponentType<{ className?: string }>
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-black/10 px-6 py-12 text-center">
      {Icon && <Icon className="mb-3 size-6 text-neutral-400" />}
      <div className="text-body font-medium text-black">{title}</div>
      {description && <p className="mt-1 text-meta text-neutral-500">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export function PageFooter() {
  return (
    <div className="border-t border-black/[0.06] pt-6 text-meta text-neutral-400">
      Last updated{" "}
      {new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZoneName: "short" })}
    </div>
  )
}

export function PageSkeleton({ stats = 3, rows = 4 }: { stats?: number; rows?: number }) {
  return (
    <Page>
      <div className="space-y-3">
        <div className="h-10 w-48 animate-pulse rounded-lg bg-neutral-100" />
        <div className="h-5 w-96 max-w-full animate-pulse rounded-md bg-neutral-100" />
        <div className="flex gap-3 pt-3">
          <div className="h-9 w-36 animate-pulse rounded-full bg-neutral-100" />
        </div>
      </div>
      {stats > 0 && (
        <div className={cn("grid grid-cols-1 gap-3", statCols[stats] ?? "sm:grid-cols-3")}>
          {Array.from({ length: stats }).map((_, i) => (
            <div key={i} className="h-[116px] animate-pulse rounded-xl bg-neutral-100" />
          ))}
        </div>
      )}
      <div className="space-y-2">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-[66px] animate-pulse rounded-xl bg-neutral-100" />
        ))}
      </div>
    </Page>
  )
}
