"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Upload,
  FileBarChart2,
  Bot,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Building2,
  FlaskConical,
  LayoutList,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Tooltip } from "@/components/ui/tooltip"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

// ─── Navigation Items ──────────────────────────────────────────────────────────

const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    badge: null,
  },
  {
    label: "Upload Financial Data",
    href: "/upload",
    icon: Upload,
    badge: "New",
  },
  {
    label: "Reports",
    href: "/reports",
    icon: FileBarChart2,
    badge: null,
  },
  {
    label: "History",
    href: "/history",
    icon: LayoutList,
    badge: "New",
  },
  {
    label: "AI Coach",
    href: "/ai-coach",
    icon: Bot,
    badge: null,
  },
  {
    label: "What-if Simulator",
    href: "/simulator",
    icon: FlaskConical,
    badge: "New",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    badge: null,
  },
] as const

// ─── Logo ──────────────────────────────────────────────────────────────────────

function SidebarLogo({ collapsed }: { collapsed: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 px-4 py-5",
        collapsed && "justify-center px-0"
      )}
    >
      {/* Icon Mark */}
      <div className="relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-sidebar-primary shadow-lg">
        <Building2 className="size-5 text-sidebar-primary-foreground" />
        <span className="absolute -right-0.5 -top-0.5 flex size-3 items-center justify-center rounded-full bg-emerald-400">
          <Sparkles className="size-2 text-white" />
        </span>
      </div>

      {/* Wordmark */}
      {!collapsed && (
        <div className="overflow-hidden">
          <p className="text-sm font-bold leading-none text-sidebar-foreground tracking-tight">
            MSME360 AI
          </p>
          <p className="mt-0.5 text-[10px] text-sidebar-foreground/50 tracking-wide uppercase">
            Financial Health
          </p>
        </div>
      )}
    </div>
  )
}

// ─── Nav Item ──────────────────────────────────────────────────────────────────

function NavItem({
  item,
  active,
  collapsed,
}: {
  item: (typeof NAV_ITEMS)[number]
  active: boolean
  collapsed: boolean
}) {
  const Icon = item.icon

  const inner = (
    <Link
      href={item.href}
      data-testid={`nav-item-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
      className={cn(
        "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium",
        "transition-all duration-150",
        active
          ? "bg-sidebar-accent text-sidebar-primary shadow-sm"
          : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
        collapsed && "justify-center px-0 size-10 mx-auto"
      )}
    >
      {/* Active indicator bar */}
      {active && !collapsed && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 rounded-full bg-sidebar-primary" />
      )}

      <Icon
        className={cn(
          "shrink-0 size-[18px] transition-colors",
          active
            ? "text-sidebar-primary"
            : "text-sidebar-foreground/50 group-hover:text-sidebar-foreground"
        )}
      />

      {!collapsed && (
        <>
          <span className="flex-1 truncate">{item.label}</span>
          {item.badge && (
            <Badge
              variant="info"
              className="h-4 px-1.5 text-[10px] leading-none"
            >
              {item.badge}
            </Badge>
          )}
        </>
      )}
    </Link>
  )

  if (collapsed) {
    return (
      <Tooltip content={item.label} side="right">
        <div className="relative">{inner}</div>
      </Tooltip>
    )
  }

  return <div className="relative">{inner}</div>
}

// ─── Sidebar ────────────────────────────────────────────────────────────────────

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <aside
      data-testid="sidebar"
      className={cn(
        "relative flex h-screen flex-col overflow-hidden",
        "bg-sidebar border-r border-sidebar-border",
        "transition-all duration-300 ease-in-out",
        collapsed ? "w-[68px]" : "w-60",
        className
      )}
    >
      {/* Logo */}
      <SidebarLogo collapsed={collapsed} />

      <Separator className="bg-sidebar-border/60" />

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 scrollbar-thin">
        <div
          className={cn(
            "flex flex-col gap-1",
            collapsed ? "items-center px-2" : "px-3"
          )}
        >
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.href}
              item={item}
              active={pathname === item.href || pathname.startsWith(item.href + "/")}
              collapsed={collapsed}
            />
          ))}
        </div>
      </nav>

      <Separator className="bg-sidebar-border/60" />

      {/* Footer / Version */}
      {!collapsed && (
        <div className="px-4 py-3">
          <p className="text-[10px] text-sidebar-foreground/30 text-center tracking-wide">
            IDBI Innovate 2026 · v1.0
          </p>
        </div>
      )}

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={cn(
          "absolute -right-3.5 top-20 z-10",
          "flex size-7 items-center justify-center",
          "rounded-full border border-sidebar-border bg-sidebar text-sidebar-foreground/60",
          "shadow-md hover:text-sidebar-foreground hover:bg-sidebar-accent",
          "transition-all duration-150"
        )}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        data-testid="sidebar-toggle-btn"
      >
        {collapsed ? (
          <ChevronRight className="size-3.5" />
        ) : (
          <ChevronLeft className="size-3.5" />
        )}
      </button>
    </aside>
  )
}

// ─── Mobile Sidebar (Sheet variant) ────────────────────────────────────────────

interface MobileSidebarProps {
  open: boolean
  onClose: () => void
}

export function MobileSidebar({ open, onClose }: MobileSidebarProps) {
  const pathname = usePathname()

  // Close on route change
  React.useEffect(() => {
    onClose()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      />

      {/* Drawer */}
      <aside
        data-testid="mobile-sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-full w-64 flex-col",
          "bg-sidebar border-r border-sidebar-border shadow-2xl",
          "transition-transform duration-300 ease-in-out lg:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Close button */}
        <div className="flex items-center justify-between pr-4">
          <SidebarLogo collapsed={false} />
          <button
            onClick={onClose}
            data-testid="mobile-sidebar-close-btn"
            className="flex size-8 items-center justify-center rounded-lg text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
          >
            <ChevronLeft className="size-4" />
          </button>
        </div>

        <Separator className="bg-sidebar-border/60" />

        <nav className="flex-1 overflow-y-auto py-4 scrollbar-thin">
          <div className="flex flex-col gap-1 px-3">
            {NAV_ITEMS.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                active={pathname === item.href || pathname.startsWith(item.href + "/")}
                collapsed={false}
              />
            ))}
          </div>
        </nav>

        <Separator className="bg-sidebar-border/60" />
        <div className="px-4 py-3">
          <p className="text-[10px] text-sidebar-foreground/30 text-center tracking-wide">
            IDBI Innovate 2026 · v1.0
          </p>
        </div>
      </aside>
    </>
  )
}
