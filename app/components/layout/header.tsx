"use client"

import { usePathname, useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight, RotateCw, Search } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar"

const titles: Record<string, string> = {
  dashboard: "Dashboard",
  campaigns: "Campaigns",
  subscribers: "Subscribers",
  lists: "Lists",
  templates: "Templates",
  settings: "Settings",
  analytics: "Analytics",
  media: "Media",
  editor: "Editor",
  new: "New",
  edit: "Edit",
}

function crumbs(pathname: string) {
  return pathname
    .split("/")
    .filter(Boolean)
    .map((segment) => titles[segment] ?? "Details")
}

const iconButton =
  "inline-flex size-7 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-black"

export function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const { state, isMobile } = useSidebar()
  const parts = crumbs(pathname)
  const showTrigger = isMobile || state === "collapsed"

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-black/[0.06] px-4">
      <div className="flex items-center gap-0.5">
        {showTrigger && <SidebarTrigger className={iconButton} />}
        <button type="button" aria-label="Back" className={iconButton} onClick={() => router.back()}>
          <ChevronLeft className="size-4" />
        </button>
        <button type="button" aria-label="Forward" className={iconButton} onClick={() => router.forward()}>
          <ChevronRight className="size-4" />
        </button>
        <button type="button" aria-label="Refresh" className={iconButton} onClick={() => router.refresh()}>
          <RotateCw className="size-3.5" />
        </button>
      </div>

      <div className="flex min-w-0 items-center gap-2 text-ui">
        <span className="font-medium text-black">Patra</span>
        {parts.length > 0 && (
          <span className="truncate text-neutral-500">{parts.join(" · ")}</span>
        )}
      </div>

      <div className="ml-auto flex items-center gap-3">
        <label className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            placeholder="Search"
            className="h-8 w-56 rounded-lg bg-neutral-100 pl-8 pr-3 text-meta text-black outline-none transition-shadow placeholder:text-neutral-400 focus:bg-white focus:shadow-[0_0_0_1px_rgb(10_10_10/0.12),0_0_0_4px_rgb(0_165_239/0.15)]"
          />
        </label>
        <Avatar className="size-7">
          <AvatarImage src="/pfp.png" alt="" />
          <AvatarFallback className="bg-neutral-100 text-[11px] font-medium">G</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
