import * as React from "react"
import { Outlet, createFileRoute, redirect } from "@tanstack/react-router"
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@workspace/ui/components/sidebar"
import { isAuthenticated } from "@/lib/auth"

export const Route = createFileRoute("/admin")({
  beforeLoad: () => {
    if (!isAuthenticated()) throw redirect({ to: "/login" })
  },
  component: AdminLayout,
})

function AdminLayout() {
  return (
    <SidebarProvider
      style={{ "--header-height": "3.5rem" } as React.CSSProperties}
    >
      <AppSidebar />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
