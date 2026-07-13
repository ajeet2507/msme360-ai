import * as React from "react"
import { UploadCloud, FileText, BarChart, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export interface QuickActionsProps {
  className?: string
}

export function QuickActions({ className }: QuickActionsProps) {
  const actions = [
    { label: "Upload GST", icon: UploadCloud, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Upload UPI", icon: FileText, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Generate Report", icon: BarChart, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "Chat with AI", icon: MessageSquare, color: "text-indigo-500", bg: "bg-indigo-500/10" },
  ]

  return (
    <Card className={cn("card-hover", className)}>
      <CardHeader>
        <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <Button
                key={index}
                variant="outline"
                className="h-20 flex-col gap-2 rounded-xl border-dashed hover:border-solid hover:bg-muted/50 transition-all whitespace-normal text-center"
              >
                <div className={cn("p-2 rounded-lg", action.bg)}>
                  <Icon className={cn("size-5", action.color)} />
                </div>
                <span className="text-xs font-medium text-foreground">{action.label}</span>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
