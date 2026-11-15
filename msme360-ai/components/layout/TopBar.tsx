"use client"

import * as React from "react"
import {
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  ChevronDown,
  LogOut,
  User,
  Settings,
  Sparkles,
  ArrowUpRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/useAuth"
import { ROUTES } from "@/lib/routes"
import {
  markNotificationRead,
  subscribeToNotifications,
  type AppNotification,
} from "@/lib/notification-service"


// ─── Theme Toggle ──────────────────────────────────────────────────────────────

function ThemeToggle() {
  const [isDark, setIsDark] = React.useState(false)

  React.useEffect(() => {
    // Read initial theme from <html> class or system preference
    const stored = localStorage.getItem("msme360-theme")
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const dark = stored === "dark" || (!stored && systemDark)
    setIsDark(dark)
    document.documentElement.classList.toggle("dark", dark)
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("msme360-theme", next ? "dark" : "light")
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="relative size-9 rounded-xl"
      data-testid="theme-toggle-btn"
    >
      <Sun
        className={cn(
          "size-[18px] transition-all duration-300",
          isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
        )}
      />
      <Moon
        className={cn(
          "absolute size-[18px] transition-all duration-300",
          isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
        )}
      />
    </Button>
  )
}

// ─── Notification Bell ─────────────────────────────────────────────────────────

function NotificationBell() {
  const router = useRouter()
  const { user } = useAuth()
  const [notificationData, setNotificationData] = React.useState<{
    userId: string
    items: AppNotification[]
  }>({ userId: "", items: [] })
  const [notificationError, setNotificationError] = React.useState("")
  const notifications =
    notificationData.userId === user?.uid ? notificationData.items : []

  React.useEffect(() => {
    if (!user?.uid) return

    return subscribeToNotifications(
      user.uid,
      (items) => {
        setNotificationData({ userId: user.uid, items })
        setNotificationError("")
      },
      (error) => setNotificationError(error.message),
    )
  }, [user?.uid])

  const unreadCount = notifications.filter((notification) => !notification.read).length

  const openNotification = (notification: AppNotification) => {
    router.push(
      notification.link ??
        `${ROUTES.NOTIFICATIONS}?id=${encodeURIComponent(notification.id)}`,
    )

    if (user && !notification.read) {
      void markNotificationRead(user.uid, notification.id).catch((error: unknown) => {
        setNotificationError(
          error instanceof Error
            ? error.message
            : "Could not mark the notification as read.",
        )
      })
    }
  }

  return (
    <DropdownMenu
      align="right"
      trigger={
        <Button
          variant="outline"
          size="icon"
          aria-label="Notifications"
          className="relative size-9 rounded-xl"
          data-testid="notification-bell-btn"
        >
          <Bell className="size-[18px]" />
          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
              {unreadCount}
            </span>
          )}
        </Button>
      }
    >
      <DropdownMenuLabel>Notifications</DropdownMenuLabel>
      <DropdownMenuSeparator />

      {notificationError && (
        <p role="alert" className="px-3 py-2 text-xs text-destructive">
          Could not load notifications.
        </p>
      )}
      {notifications.length === 0 ? (
        <p className="px-3 py-4 text-center text-xs text-muted-foreground">
          {notificationError ? "Notifications are unavailable." : "You're all caught up."}
        </p>
      ) : (
        notifications.slice(0, 5).map((notification) => (
          <DropdownMenuItem
            key={notification.id}
            onClick={() => openNotification(notification)}
            className={cn(
              "flex-col items-start gap-0.5 py-2.5",
              !notification.read && "bg-muted/50",
            )}
          >
            <div className="flex w-full items-start justify-between gap-2">
              <span className="font-medium text-sm">{notification.title}</span>
              {!notification.read && (
                <span className="mt-1 size-2 shrink-0 rounded-full bg-primary" />
              )}
            </div>
            <span className="text-xs text-muted-foreground leading-snug">
              {notification.message}
            </span>
            <Badge variant={notification.type} className="mt-1 h-4 px-1.5 text-[10px]">
              {notification.type}
            </Badge>
          </DropdownMenuItem>
        ))
      )}

      <DropdownMenuSeparator />
      <DropdownMenuItem
        onClick={() => router.push(ROUTES.NOTIFICATIONS)}
        className="justify-center text-primary font-medium"
      >
        View all notifications
        <ArrowUpRight className="size-3.5" />
      </DropdownMenuItem>
    </DropdownMenu>
  )
}

// ─── Search Bar ────────────────────────────────────────────────────────────────

function SearchBar({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
      <Input
        data-testid="global-search-input"
        placeholder="Search reports, insights..."
        className="pl-9 h-9 w-full rounded-xl bg-muted/50 border-transparent focus-visible:border-primary focus-visible:bg-background"
      />
    </div>
  )
}

// ─── User Menu ─────────────────────────────────────────────────────────────────

function UserMenu() {
  const router = useRouter()
  const { logout } = useAuth()
  const handleNavigate = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    router.push(path)
  }
  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault()
    await logout()
    router.replace(ROUTES.LOGIN)
  }
  return (
    <DropdownMenu
      trigger={
        <button
          className={cn(
            "flex items-center gap-2.5 rounded-xl border border-border px-2.5 py-1.5",
            "hover:bg-muted transition-colors duration-150 focus-visible:outline-none",
            "focus-visible:ring-2 focus-visible:ring-ring"
          )}
          aria-label="User menu"
          data-testid="user-menu-btn"
        >
          <Avatar className="size-7">
            <AvatarImage src={undefined} alt="Ajeet Kumar" />
            <AvatarFallback className="bg-primary/20 text-primary font-bold text-xs">
              AK
            </AvatarFallback>
          </Avatar>
          <div className="hidden flex-col items-start sm:flex">
            <span className="text-xs font-semibold leading-none">Ajeet Kumar</span>
            <span className="mt-0.5 text-[10px] text-muted-foreground leading-none">
              Mehta Traders Pvt Ltd
            </span>
          </div>
          <ChevronDown className="size-3.5 text-muted-foreground" />
        </button>
      }
    >
      <DropdownMenuLabel>Account</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem onClick={handleNavigate(ROUTES.PROFILE)}>
        <User className="size-4" />
        Profile
      </DropdownMenuItem>
      <DropdownMenuItem onClick={handleNavigate(ROUTES.AI_COACH)}>
        <Sparkles className="size-4 text-primary" />
        AI Coach
      </DropdownMenuItem>
      <DropdownMenuItem onClick={handleNavigate(ROUTES.SETTINGS)}>
        <Settings className="size-4" />
        Settings
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
        onClick={handleLogout}
      >
        <LogOut className="size-4" />
        Sign out
      </DropdownMenuItem>
    </DropdownMenu>
  )
}

// ─── TopBar ────────────────────────────────────────────────────────────────────

interface TopBarProps {
  onMenuClick?: () => void
  title?: string
}

export function TopBar({ onMenuClick, title = "Dashboard" }: TopBarProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 items-center gap-3 px-4 sm:px-6",
        "border-b border-border bg-background/80 backdrop-blur-md"
      )}
    >
      {/* Mobile hamburger */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onMenuClick}
        aria-label="Open navigation"
        className="size-9 rounded-xl lg:hidden"
        data-testid="mobile-menu-btn"
      >
        <Menu className="size-5" />
      </Button>

      {/* Page title — desktop */}
      <div className="hidden lg:flex flex-col">
        <h1 className="text-base font-semibold leading-none">{title}</h1>
        <p className="mt-0.5 text-[11px] text-muted-foreground">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      {/* Search — grows to fill */}
      <div className="flex-1 max-w-md mx-auto">
        <SearchBar />
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 ml-auto shrink-0">
        <ThemeToggle />
        <NotificationBell />
        <UserMenu />
      </div>
    </header>
  )
}
