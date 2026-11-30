"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  FileText,
  LayoutGrid,
  ListChecks,
  Mail,
  PenLine,
  Plus,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar"

type NavItem = { title: string; url: string; icon: LucideIcon }

const quickActions: NavItem[] = [
  { title: "New campaign", url: "/campaigns/new", icon: Plus },
  { title: "New template", url: "/templates/new", icon: FileText },
  { title: "Open editor", url: "/editor", icon: PenLine },
]

const sections: { label: string; items: NavItem[] }[] = [
  {
    label: "Workspace",
    items: [
      { title: "Dashboard", url: "/dashboard", icon: LayoutGrid },
      { title: "Campaigns", url: "/campaigns", icon: Mail },
      { title: "Templates", url: "/templates", icon: FileText },
    ],
  },
  {
    label: "Audience",
    items: [
      { title: "Subscribers", url: "/subscribers", icon: Users },
      { title: "Lists", url: "/subscribers/lists", icon: ListChecks },
    ],
  },
]

const itemClass =
  "h-9 gap-2.5 rounded-lg px-2.5 text-ui text-neutral-700 transition-[background-color,box-shadow,color] hover:bg-white/60 hover:text-black data-[active=true]:bg-white data-[active=true]:font-normal data-[active=true]:text-black data-[active=true]:shadow-pill [&>svg]:size-4 [&>svg]:text-neutral-500 data-[active=true]:[&>svg]:text-black"

function isActive(pathname: string, url: string) {
  if (url === "/subscribers") return pathname === url
  return pathname === url || pathname.startsWith(`${url}/`)
}

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar className="border-r-0">
      <SidebarHeader className="gap-4 px-3 pb-2 pt-4">
        <div className="flex items-center justify-between pl-1.5">
          <Link href="/dashboard" className="text-body font-medium tracking-tight">
            Patra
          </Link>
          <SidebarTrigger className="size-7 rounded-md text-neutral-500 hover:bg-white/60 hover:text-black" />
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {quickActions.map((action) => (
            <Link
              key={action.url}
              href={action.url}
              title={action.title}
              aria-label={action.title}
              className="glass-tile flex h-10 items-center justify-center rounded-lg text-neutral-700 transition-colors hover:bg-white hover:text-black"
            >
              <action.icon className="size-4" />
            </Link>
          ))}
        </div>
      </SidebarHeader>

      <SidebarContent className="gap-0 px-1.5">
        {sections.map((section) => (
          <SidebarGroup key={section.label} className="py-1.5">
            <SidebarGroupLabel className="h-7 px-2.5 text-meta font-normal text-neutral-500">
              {section.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {section.items.map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton asChild isActive={isActive(pathname, item.url)} className={itemClass}>
                      <Link href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="px-3 pb-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive(pathname, "/settings")} className={itemClass}>
              <Link href="/settings">
                <Settings />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
