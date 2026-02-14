"use client"

import { useState } from "react"
import { Search, Bell, User, Moon, Sun, Languages, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { NotificationsDropdown } from "@/components/shared/notifications-dropdown"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { useTheme } from "next-themes"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { usePathname } from "next/navigation"

import { useSession, signOut } from "next-auth/react"

export function Header() {
  const { theme, setTheme } = useTheme()
  const { data: session } = useSession()
  const [isRTL, setIsRTL] = useState(false)
  const pathname = usePathname()

  const currentPageLabel = (() => {
    if (pathname === "/") return "Overview"
    const segment = pathname.split("/").filter(Boolean).pop() || "Dashboard"
    return segment
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ")
  })()

  const toggleRTL = () => {
    setIsRTL(!isRTL)
    document.documentElement.dir = isRTL ? "ltr" : "rtl"
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-2 border-b border-border/60 bg-background/72 px-4 backdrop-blur-2xl">
      <SidebarTrigger className="-ml-1 h-8 w-8 rounded-xl border border-border/75 bg-card/80 shadow-sm" />
      <Separator orientation="vertical" className="mr-2 h-4" />

      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem className="hidden md:block">
            <BreadcrumbLink href="/" className="text-muted-foreground hover:text-foreground">
              FinX
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="hidden md:block" />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-semibold text-foreground">{currentPageLabel}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="ml-auto flex items-center gap-2">
        {/* Global Search Button */}
        <Button
          variant="outline"
          className="hidden h-9 w-72 justify-start rounded-xl border-border/75 bg-card/80 text-sm text-muted-foreground shadow-sm md:flex"
          onClick={() => {
            // Trigger the global search by dispatching a keyboard event
            window.dispatchEvent(new KeyboardEvent('keydown', {
              key: 'k',
              metaKey: true,
              bubbles: true
            }))
          }}
        >
          <Search className="mr-2 h-4 w-4" />
          <span>Search clients, banks, rates...</span>
          <kbd className="ml-auto inline-flex h-5 select-none items-center gap-1 rounded-md border border-border/70 bg-muted/70 px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
            <span className="text-xs">⌘</span>K
          </kbd>
        </Button>

        {/* Language Toggle */}
        <Button variant="ghost" size="icon" onClick={toggleRTL} className="h-8 w-8 rounded-lg border border-transparent hover:border-border/70">
          <Languages className="h-4 w-4" />
          <span className="sr-only">Toggle RTL</span>
        </Button>

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="h-8 w-8 rounded-lg border border-transparent hover:border-border/70"
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>

        {/* Notifications */}
        <NotificationsDropdown />

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-9 gap-2 rounded-xl border border-transparent px-2 hover:border-border/70">
              <Avatar className="h-6 w-6">
                <AvatarImage src={session?.user?.image || "/placeholder.svg?height=24&width=24"} />
                <AvatarFallback>{session?.user?.name?.slice(0, 2).toUpperCase() || "US"}</AvatarFallback>
              </Avatar>
              <span className="hidden md:inline-block">{session?.user?.name || "User"}</span>
              <ChevronDown className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-2xl border-border/70 bg-card/92 shadow-[0_20px_35px_-22px_hsl(var(--foreground)/0.5)] backdrop-blur-md">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => signOut({ callbackUrl: '/login' })}>
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
