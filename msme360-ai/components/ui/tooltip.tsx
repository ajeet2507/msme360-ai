import * as React from "react"
import { cn } from "@/lib/utils"

function Tooltip({
  content,
  children,
  side = "top",
  className,
}: {
  content: React.ReactNode
  children: React.ReactNode
  side?: "top" | "bottom" | "left" | "right"
  className?: string
}) {
  const positions = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  }

  return (
    <div className="group/tooltip relative inline-flex">
      {children}
      <div
        role="tooltip"
        className={cn(
          "pointer-events-none absolute z-50 whitespace-nowrap rounded-md border border-border",
          "bg-popover px-2.5 py-1 text-xs text-popover-foreground shadow-md",
          "opacity-0 scale-90 transition-all duration-150",
          "group-hover/tooltip:opacity-100 group-hover/tooltip:scale-100",
          positions[side],
          className
        )}
      >
        {content}
      </div>
    </div>
  )
}

export { Tooltip }
