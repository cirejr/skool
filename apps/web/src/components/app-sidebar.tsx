import * as React from "react"
import { Link } from "@tanstack/react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CommandIcon,
  DashboardSquare01Icon,
  Invoice01Icon,
  Link01Icon,
  Mortarboard01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"
import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@workspace/ui/components/sidebar"
import { getSession } from "@/lib/auth"

const navMain = [
  {
    title: "Vue d'ensemble",
    to: "/admin" as const,
    icon: <HugeiconsIcon icon={DashboardSquare01Icon} strokeWidth={2} />,
  },
  {
    title: "Prospects",
    to: "/admin/prospects" as const,
    icon: <HugeiconsIcon icon={UserGroupIcon} strokeWidth={2} />,
  },
  {
    title: "Inscriptions",
    to: "/admin/registrations" as const,
    icon: <HugeiconsIcon icon={Invoice01Icon} strokeWidth={2} />,
  },
  {
    title: "Formations",
    to: "/admin/formations" as const,
    icon: <HugeiconsIcon icon={Mortarboard01Icon} strokeWidth={2} />,
  },
  {
    title: "Page d'inscription",
    to: "/register" as const,
    icon: <HugeiconsIcon icon={Link01Icon} strokeWidth={2} />,
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const session = getSession()

  const user = {
    name: "Administrateur",
    email: session?.email || "admin@skool.app",
    avatar: "",
  }

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<Link to="/admin" />}
            >
              <HugeiconsIcon
                icon={CommandIcon}
                strokeWidth={2}
                className="size-5!"
              />
              <span className="text-base font-semibold">Skool</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={navMain} />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  )
}
