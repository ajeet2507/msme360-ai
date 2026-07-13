import * as React from "react"
import { ShieldAlert, AlertOctagon, AlertTriangle, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

// ─── Types ─────────────────────────────────────────────────────────────────────

export type RiskLevel = "Low" | "Medium" | "High" | "Critical"

export interface RiskItem {
  id: string
  title: string
  impact: string
}

export interface RiskCardProps {
  level?: RiskLevel
  score?: number // 0-100, where higher is riskier
  topRisks?: RiskItem[]
  className?: string
}

// ─── Risk Config ───────────────────────────────────────────────────────────────

const RISK_CONFIG: Record<
  RiskLevel,
  {
    icon: React.ElementType
    iconColor: string
    progressColor: string
    badgeVariant: "success" | "warning" | "destructive" | "info"
    label: string
  }
> = {
  Low: {
    icon: ShieldCheck,
    iconColor: "text-emerald-500",
    progressColor: "bg-emerald-500",
    badgeVariant: "success",
    label: "Low Risk",
  },
  Medium: {
    icon: AlertTriangle,
    iconColor: "text-amber-500",
    progressColor: "bg-amber-500",
    badgeVariant: "warning",
    label: "Medium Risk",
  },
  High: {
    icon: AlertOctagon,
    iconColor: "text-orange-500",
    progressColor: "bg-orange-500",
    badgeVariant: "destructive", // Closest to orange
    label: "High Risk",
  },
  Critical: {
    icon: ShieldAlert,
    iconColor: "text-rose-500",
    progressColor: "bg-rose-500",
    badgeVariant: "destructive",
    label: "Critical Risk",
  },
}

const DEFAULT_RISKS: RiskItem[] = [
  { id: "1", title: "Customer Concentration", impact: "High reliance on top 3 clients (60% revenue)" },
  { id: "2", title: "Declining Margins", impact: "Net profit margin dropped 2% this quarter" },
  { id: "3", title: "Upcoming Compliance", impact: "Annual return filing due in 15 days" },
]

// ─── Risk Card Component ───────────────────────────────────────────────────────

export function RiskCard({
  level = "Medium",
  score = 45,
  topRisks = DEFAULT_RISKS,
  className,
}: RiskCardProps) {
  const config = RISK_CONFIG[level]
  const Icon = config.icon

  return (
    <Card className={cn("flex flex-col card-hover", className)}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className={cn("flex size-8 items-center justify-center rounded-lg bg-muted", config.iconColor)}>
               <Icon className="size-4" />
            </div>
            <CardTitle className="text-sm">Risk Analysis</CardTitle>
          </div>
          <Badge variant={config.badgeVariant} className="text-[10px]">
             {config.label}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 space-y-6">
         {/* Score Section */}
         <div>
            <div className="flex justify-between items-end mb-2">
               <span className="text-xs font-medium text-muted-foreground">Overall Risk Score</span>
               <span className="text-xl font-bold leading-none">{score}<span className="text-sm font-normal text-muted-foreground">/100</span></span>
            </div>
            <Progress value={score} indicatorClassName={config.progressColor} className="h-2" />
         </div>

         {/* Top Risks Section */}
         <div className="space-y-3">
             <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Top Risk Factors</h4>
             <div className="space-y-2.5">
                {topRisks.map((risk) => (
                   <div key={risk.id} className="flex gap-2 items-start">
                       <span className="mt-1 flex size-1.5 shrink-0 rounded-full bg-muted-foreground" />
                       <div>
                          <p className="text-sm font-medium leading-none">{risk.title}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{risk.impact}</p>
                       </div>
                   </div>
                ))}
             </div>
         </div>
      </CardContent>
    </Card>
  )
}
