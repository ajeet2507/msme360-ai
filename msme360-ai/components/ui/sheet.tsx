"use client"

import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

interface SheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}

function Sheet({ open, onOpenChange, children }: SheetProps) {
  // Close on Escape key
  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onOpenChange(false)
    }
    document.addEventListener("keydown", handleKey)
    return () => document.removeEventListener("keydown", handleKey)
  }, [open, onOpenChange])

  // Prevent body scroll when open
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [open])

  return <>{children}</>
}

function SheetOverlay({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  return (
    <div
      onClick={onClose}
      className={cn(
        "fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300",
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}
    />
  )
}

interface SheetContentProps {
  open: boolean
  children: React.ReactNode
  className?: string
  side?: "left" | "right"
}

function SheetContent({ open, children, className, side = "left" }: SheetContentProps) {
  return (
    <div
      className={cn(
        "fixed top-0 z-50 h-full w-72 bg-background shadow-2xl transition-transform duration-300 ease-in-out",
        side === "left" ? "left-0" : "right-0",
        side === "left"
          ? open ? "translate-x-0" : "-translate-x-full"
          : open ? "translate-x-0" : "translate-x-full",
        className
      )}
    >
      {children}
    </div>
  )
}

function SheetClose({
  onClick,
  className,
}: {
  onClick: () => void
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "absolute right-4 top-4 rounded-md p-1 text-muted-foreground",
        "hover:bg-muted hover:text-foreground transition-colors",
        className
      )}
    >
      <X className="size-4" />
      <span className="sr-only">Close</span>
    </button>
  )
}

export { Sheet, SheetOverlay, SheetContent, SheetClose }
