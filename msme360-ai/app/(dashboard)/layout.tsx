// app/(dashboard)/layout.tsx
"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Sidebar, MobileSidebar } from "@/components/layout/Sidebar"
import { TopBar } from "@/components/layout/TopBar"
import { useAuth } from "@/hooks/useAuth"
import { ROUTES } from "@/lib/routes"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const router = useRouter()
  const { isAuthenticated, loading } = useAuth()

  React.useEffect(() => {
    if (!loading && !isAuthenticated) {
      console.log('[ProtectedLayout] unauthenticated → redirect to login');
      router.replace(ROUTES.LOGIN);
    }
  }, [loading, isAuthenticated, router])

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // If not loading and unauthenticated, the effect above will trigger a redirect.
  // Ensure we don't render protected content during that brief moment.
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar onMenuClick={() => setMobileMenuOpen(true)} title="Dashboard" />
        <main className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin">
          {children}
        </main>
      </div>
    </div>
  )
}

