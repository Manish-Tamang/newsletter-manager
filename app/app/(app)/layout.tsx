import type React from "react"
import type { Metadata } from "next"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Header } from "@/components/layout/header"

export const metadata: Metadata = {
  title: "App",
  description: "Patra newsletter workspace",
}

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider className="app-shell" style={{ "--sidebar-width": "15rem" } as React.CSSProperties}>
      <AppSidebar />
      <div className="app-window m-2 flex h-[calc(100svh-1rem)] min-w-0 flex-1 flex-col overflow-hidden rounded-2xl md:ml-0 md:peer-data-[state=collapsed]:ml-2">
        <Header />
        <main className="min-w-0 flex-1 overflow-auto p-6">{children}</main>
      </div>
    </SidebarProvider>
  )
}
