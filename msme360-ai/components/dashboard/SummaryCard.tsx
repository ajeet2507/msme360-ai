import * as React from "react"
import Link from "next/link"
import {
  TrendingUp,
  TrendingDown,
  Minus,
  FlaskConical,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// ─── Types ─────────────────────────────────────────────────────────────────────

export type TrendDirection = "up" | "down" | "neutral"
export type CardAccent = "indigo" | "emerald" | "amber" | "rose" | "violet" | "cyan"

export interface SummaryCardProps {
  title: string
  value: string | number
  subtitle?: string
  badge?: {
    label: string
    variant: "success" | "warning" | "destructive" | "info" | "default" | "secondary" | "outline"
  }
  trend?: {
    direction: TrendDirection
    label: string
  }
  icon: React.ElementType
  accent: CardAccent
  className?: string
}

// ─── Accent config ─────────────────────────────────────────────────────────────

const ACCENT_CONFIG: Record<
  CardAccent,
  { iconBg: string; iconColor: string; glowBg: string; trendUp: string; trendDown: string }
> = {
  indigo: {
    iconBg: "bg-indigo-500/15 dark:bg-indigo-500/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    glowBg: "from-indigo-500/5 to-transparent",
    trendUp: "text-emerald-600 dark:text-emerald-400",
    trendDown: "text-rose-600 dark:text-rose-400",
  },
  emerald: {
    iconBg: "bg-emerald-500/15 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    glowBg: "from-emerald-500/5 to-transparent",
    trendUp: "text-emerald-600 dark:text-emerald-400",
    trendDown: "text-rose-600 dark:text-rose-400",
  },
  amber: {
    iconBg: "bg-amber-500/15 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    glowBg: "from-amber-500/5 to-transparent",
    trendUp: "text-emerald-600 dark:text-emerald-400",
    trendDown: "text-rose-600 dark:text-rose-400",
  },
  rose: {
    iconBg: "bg-rose-500/15 dark:bg-rose-500/20",
    iconColor: "text-rose-600 dark:text-rose-400",
    glowBg: "from-rose-500/5 to-transparent",
    trendUp: "text-emerald-600 dark:text-emerald-400",
    trendDown: "text-rose-600 dark:text-rose-400",
  },
  violet: {
    iconBg: "bg-violet-500/15 dark:bg-violet-500/20",
    iconColor: "text-violet-600 dark:text-violet-400",
    glowBg: "from-violet-500/5 to-transparent",
    trendUp: "text-emerald-600 dark:text-emerald-400",
    trendDown: "text-rose-600 dark:text-rose-400",
  },
  cyan: {
    iconBg: "bg-cyan-500/15 dark:bg-cyan-500/20",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    glowBg: "from-cyan-500/5 to-transparent",
    trendUp: "text-emerald-600 dark:text-emerald-400",
    trendDown: "text-rose-600 dark:text-rose-400",
  },
}

// ─── Trend Icon ─────────────────────────────────────────────────────────────────

function TrendIcon({
  direction,
  className,
}: {
  direction: TrendDirection
  className?: string
}) {
  const icons = {
    up: <TrendingUp className={cn("size-3.5", className)} />,
    down: <TrendingDown className={cn("size-3.5", className)} />,
    neutral: <Minus className={cn("size-3.5", className)} />,
  }
  return icons[direction]
}

// ─── Summary Card ──────────────────────────────────────────────────────────────

export function SummaryCard({
  title,
  value,
  subtitle,
  badge,
  trend,
  icon: Icon,
  accent,
  className,
}: SummaryCardProps) {
  const colors = ACCENT_CONFIG[accent]

  return (
    <Card
      className={cn(
        "relative overflow-hidden card-hover",
        className
      )}
      data-testid={`summary-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {/* Subtle gradient accent background */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-40 pointer-events-none",
          colors.glowBg
        )}
      />

      <CardContent className="relative p-5">
        <div className="flex items-start justify-between gap-3">
          {/* Text content */}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {title}
            </p>

            <div className="mt-2 flex items-baseline gap-2 flex-wrap">
              <span className="text-2xl font-bold tracking-tight text-foreground">
                {value}
              </span>
              {badge && (
                <Badge variant={badge.variant} className="text-[10px] px-1.5 h-4">
                  {badge.label}
                </Badge>
              )}
            </div>

            {subtitle && (
              <p className="mt-1 text-xs text-muted-foreground truncate">{subtitle}</p>
            )}

            {trend && (
              <div
                className={cn(
                  "mt-2.5 inline-flex items-center gap-1 text-xs font-medium",
                  trend.direction === "up" && colors.trendUp,
                  trend.direction === "down" && colors.trendDown,
                  trend.direction === "neutral" && "text-muted-foreground"
                )}
              >
                <TrendIcon direction={trend.direction} />
                <span>{trend.label}</span>
              </div>
            )}
          </div>

          {/* Icon container */}
          <div
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-2xl",
              colors.iconBg
            )}
          >
            <Icon className={cn("size-5", colors.iconColor)} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// ─── Financial Health Score Card (Special Variant) ────────────────────────────

export interface HealthScoreCardProps {
  score: number
  maxScore?: number
  band: "Excellent" | "Good" | "Fair" | "Poor"
  delta?: number
  className?: string
}

const BAND_CONFIG = {
  Excellent: { color: "text-emerald-400", bg: "bg-emerald-400", badgeVariant: "success" as const },
  Good:      { color: "text-blue-400",    bg: "bg-blue-400",    badgeVariant: "info" as const    },
  Fair:      { color: "text-amber-400",   bg: "bg-amber-400",   badgeVariant: "warning" as const },
  Poor:      { color: "text-rose-400",    bg: "bg-rose-400",    badgeVariant: "destructive" as const },
}

export function HealthScoreCard({
  score,
  maxScore = 100,
  band,
  delta,
  className,
}: HealthScoreCardProps) {
  const bandColors = BAND_CONFIG[band]
  const percent = (score / maxScore) * 100

  return (
    <Card
      className={cn(
        "relative overflow-hidden card-hover col-span-full sm:col-span-2 xl:col-span-1",
        className
      )}
      data-testid="health-score-card"
    >
      {/* Gradient background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-violet-500/10 pointer-events-none" />

      <CardContent className="relative p-5">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Financial Health Score
        </p>

        <div className="mt-3 flex items-center gap-4">
          {/* Score ring */}
          <div className="relative size-20 shrink-0">
            <svg viewBox="0 0 80 80" className="size-full -rotate-90">
              {/* Track */}
              <circle
                cx="40"
                cy="40"
                r="33"
                fill="none"
                strokeWidth="7"
                className="stroke-muted"
              />
              {/* Progress */}
              <circle
                cx="40"
                cy="40"
                r="33"
                fill="none"
                strokeWidth="7"
                strokeLinecap="round"
                className={cn("transition-all duration-1000", bandColors.color)}
                stroke="currentColor"
                strokeDasharray={`${(percent / 100) * 207.3} 207.3`}
              />
            </svg>
            {/* Score text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold leading-none">{score}</span>
              <span className="text-[9px] text-muted-foreground">/ {maxScore}</span>
            </div>
          </div>

          {/* Band info */}
          <div className="flex-1 min-w-0">
            <Badge variant={bandColors.badgeVariant} className="text-xs">
              {band}
            </Badge>
            {delta !== undefined && (
              <div
                className={cn(
                  "mt-2 flex items-center gap-1 text-xs font-medium",
                  delta >= 0 ? "text-emerald-500" : "text-rose-500"
                )}
              >
                {delta >= 0 ? (
                  <TrendingUp className="size-3.5" />
                ) : (
                  <TrendingDown className="size-3.5" />
                )}
                <span>
                  {delta >= 0 ? "+" : ""}
                  {delta} pts vs last month
                </span>
              </div>
            )}
            <p className="mt-2 text-[10px] text-muted-foreground leading-snug">
              Based on GST, Bank, EPFO & UPI analysis
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
            <span>0 — Poor</span>
            <span>100 — Excellent</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <div
              className={cn("h-full rounded-full transition-all duration-1000", bandColors.bg)}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* CTA Button */}
        <Link
          href="/simulator"
          data-testid="health-score-card-simulator-cta"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2 px-3 text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 hover:bg-indigo-100 dark:hover:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-800/30 transition-all group"
        >
          <FlaskConical className="size-3.5 group-hover:scale-110 transition-transform" />
          Run What-if Analysis
        </Link>
      </CardContent>
    </Card>
  )
}
