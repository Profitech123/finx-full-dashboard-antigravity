"use client"

import type * as React from "react"
import {
  Home,
  Users,
  Building2,
  Calculator,
  BarChart3,
  Settings,
  CheckSquare,
  Plug,
  HelpCircle,
  Zap,
  Target,
  ChevronRight,
  LayoutDashboard,
  Map,
  ClipboardList,
  Handshake,
} from 'lucide-react'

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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import Link from "next/link"
import { usePathname } from "next/navigation"

const data = {
  navMain: [
    {
      title: "Overview",
      url: "/",
      icon: Home,
    },
    {
      title: "Dashboards",
      icon: LayoutDashboard,
      items: [
        {
          title: "My Work",
          url: "/dashboard/my-work",
        },
        {
          title: "Executive",
          url: "/dashboard/executive",
        },
        {
          title: "Live View",
          url: "/dashboard-live",
        },
      ],
    },
    {
      title: "Contacts",
      icon: Users,
      items: [
        {
          title: "Leads",
          url: "/contacts/leads",
        },
        {
          title: "Daily Leads",
          url: "/contacts/daily",
        },
        {
          title: "Bank RM",
          url: "/contacts",
        },
      ],
    },
    {
      title: "Deals",
      icon: Target,
      items: [
        {
          title: "Active Deals",
          url: "/deals/active",
        },
        {
          title: "Closed Deals",
          url: "/deals/closed",
        },
      ],
    },
    {
      title: "UAE Banks",
      icon: Building2,
      items: [
        {
          title: "Rate Monitor",
          url: "/banks/rates",
        },
        {
          title: "Bank Comparison",
          url: "/banks/comparison",
        },
        {
          title: "Islamic Banking",
          url: "/banks/islamic",
        },
      ],
    },
    {
      title: "Planning",
      icon: ClipboardList,
      items: [
        {
          title: "Mortgage Planner",
          url: "/plan",
        },
        {
          title: "Income & Liability",
          url: "/plan/income-liability",
        },
        {
          title: "Client Profile",
          url: "/client-profile",
        },
        {
          title: "Client Deal View",
          url: "/client-deal-view",
        },
      ],
    },
    {
      title: "Market & Risk",
      icon: Map,
      items: [
        {
          title: "Property Market",
          url: "/property-market",
        },
        {
          title: "Compliance",
          url: "/compliance",
        },
        {
          title: "Banking Ecosystem",
          url: "/banking",
        },
      ],
    },
    {
      title: "Client Tools",
      icon: Calculator,
      items: [
        {
          title: "Mortgage Calculator",
          url: "/tools/calculator",
        },
        {
          title: "Eligibility Checker",
          url: "/tools/eligibility",
        },
        {
          title: "Document Checklist",
          url: "/tools/documents",
        },
      ],
    },
    {
      title: "Reports",
      url: "/reports",
      icon: BarChart3,
    },
    {
      title: "Integration",
      url: "/integration",
      icon: Plug,
    },
    {
      title: "Integrations Hub",
      url: "/integrations",
      icon: Handshake,
    },
    {
      title: "Tasks",
      url: "/tasks",
      icon: CheckSquare,
    },
    {
      title: "Settings",
      url: "/settings",
      icon: Settings,
    },
    {
      title: "Help & Support",
      url: "/help",
      icon: HelpCircle,
      badge: "8",
    },
  ],
}

import { useSession } from "next-auth/react"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()
  const { data: session } = useSession()

  const isActive = (url: string) => {
    if (url === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(url)
  }

  return (
    <Sidebar variant="inset" collapsible="icon" {...props}>
      <SidebarHeader>
        <div className="rounded-2xl border border-sidebar-border/70 bg-sidebar-accent/70 px-3.5 py-3.5 shadow-[0_20px_30px_-24px_hsl(var(--sidebar-background)/0.9)]">
          <div className="mb-2 inline-flex rounded-full border border-sidebar-border/60 bg-sidebar/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-sidebar-foreground/70">
            Advisory OS
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sidebar-primary text-sidebar-primary-foreground shadow-[0_16px_26px_-16px_hsl(var(--sidebar-primary)/0.95)]">
              <Zap className="h-4 w-4" />
            </div>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate text-base font-bold text-sidebar-foreground">FinX Mortgages</span>
              <span className="truncate text-xs text-sidebar-foreground/70">Mortgage Advisory</span>
            </div>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-3 font-semibold uppercase tracking-[0.14em] text-sidebar-foreground/50">
            Platform
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {data.navMain.map((item) => (
                <SidebarMenuItem key={item.title}>
                  {item.items ? (
                    <Collapsible defaultOpen className="group/collapsible">
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton className="w-full rounded-xl px-2.5 py-2.5 text-sidebar-foreground/90 hover:bg-sidebar-accent/85 hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-primary/20 data-[active=true]:text-sidebar-primary data-[active=true]:shadow-sm">
                          <item.icon />
                          <span>{item.title}</span>
                          <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub className="ml-2 border-l border-sidebar-border/60">
                          {item.items.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton asChild isActive={isActive(subItem.url)} className="rounded-lg text-sidebar-foreground/80 hover:bg-sidebar-accent/80 hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-primary/18 data-[active=true]:text-sidebar-primary">
                                <Link href={subItem.url}>
                                  <span>{subItem.title}</span>
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </Collapsible>
                  ) : (
                    <SidebarMenuButton asChild isActive={isActive(item.url)} className="rounded-xl px-2.5 py-2.5 text-sidebar-foreground/90 hover:bg-sidebar-accent/85 hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-primary/20 data-[active=true]:text-sidebar-primary data-[active=true]:shadow-sm">
                      <Link href={item.url} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <item.icon />
                          <span>{item.title}</span>
                        </div>
                        {item.badge && (
                          <Badge variant="secondary" className="ml-auto border-0 bg-amber-300 text-amber-950">
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-2 rounded-xl border border-sidebar-border/75 bg-sidebar-accent/70 px-2.5 py-2 shadow-[0_14px_22px_-18px_hsl(var(--sidebar-background)/0.8)]">
              <Avatar className="h-8 w-8">
                <AvatarImage src={session?.user?.image || "/placeholder.svg?height=32&width=32"} />
                <AvatarFallback>{session?.user?.name?.slice(0, 2).toUpperCase() || "US"}</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">{session?.user?.name || "User"}</span>
                <span className="truncate text-xs text-muted-foreground capitalize">{session?.user?.role || "Advisor"}</span>
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
