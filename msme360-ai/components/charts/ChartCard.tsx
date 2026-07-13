import * as React from "react"
import { BarChart2, Hexagon, Info } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// ─── Types ─────────────────────────────────────────────────────────────────────

export interface ChartCardProps {
  title: string
  description?: string
  badge?: string
  chartType: "radar" | "bar" | "line" | "area" | "donut"
  className?: string
  children?: React.ReactNode
}

// ─── Placeholder visuals per chart type ────────────────────────────────────────

function RadarPlaceholder() {
  const points = [
    [50, 8],   // top
    [86, 29],  // top-right
    [73, 72],  // bottom-right
    [27, 72],  // bottom-left
    [14, 29],  // top-left
  ]
  const toSvg = ([x, y]: number[]) => `${x},${y}`

  return (
    <div className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 100 80" className="w-full max-w-[260px]" aria-hidden="true">
        {/* Web grid lines */}
        {[0.33, 0.66, 1].map((scale, i) => (
          <polygon
            key={i}
            points={points
              .map(([x, y]) => {
                const cx = 50, cy = 40
                return `${cx + (x - cx) * scale},${cy + (y - cy) * scale}`
              })
              .join(" ")}
            fill="none"
            strokeWidth="0.5"
            className="stroke-border"
          />
        ))}

        {/* Axis lines */}
        {points.map(([x, y], i) => (
          <line key={i} x1="50" y1="40" x2={x} y2={y} strokeWidth="0.5" className="stroke-border" />
        ))}

        {/* Data polygon — filled */}
        <polygon
          points={[
            [50, 14],
            [80, 32],
            [68, 66],
            [32, 66],
            [20, 32],
          ]
            .map(toSvg)
            .join(" ")}
          className="fill-primary/20 stroke-primary"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {[
          [50, 14],
          [80, 32],
          [68, 66],
          [32, 66],
          [20, 32],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.5" className="fill-primary stroke-background" strokeWidth="1" />
        ))}

        {/* Axis labels */}
        {[
          { x: 50, y: 4,  label: "GST",  anchor: "middle" },
          { x: 92, y: 28, label: "Bank", anchor: "start"  },
          { x: 80, y: 76, label: "UPI",  anchor: "start"  },
          { x: 20, y: 76, label: "EPFO", anchor: "end"    },
          { x: 8,  y: 28, label: "P&L",  anchor: "end"    },
        ].map(({ x, y, label, anchor }) => (
          <text
            key={label}
            x={x}
            y={y}
            textAnchor={anchor as "middle" | "start" | "end"}
            fontSize="5.5"
            className="fill-muted-foreground"
          >
            {label}
          </text>
        ))}
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-primary/80" />
          <span>Current Score</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-muted" />
          <span>Industry Avg</span>
        </div>
      </div>
    </div>
  )
}

function BarPlaceholder() {
  const bars = [
    { label: "May", h: 55, h2: 40 },
    { label: "Jun", h: 70, h2: 52 },
    { label: "Jul", h: 62, h2: 48 },
    { label: "Aug", h: 80, h2: 60 },
    { label: "Sep", h: 68, h2: 55 },
    { label: "Oct", h: 88, h2: 65 },
  ]

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-end gap-2 h-36 px-1">
        {bars.map(({ label, h, h2 }) => (
          <div key={label} className="flex flex-1 flex-col items-center gap-0.5">
            <div className="flex w-full items-end gap-0.5 justify-center">
              {/* Income bar */}
              <div
                className="flex-1 rounded-t-md bg-primary/80 transition-all duration-700"
                style={{ height: `${h}%`, maxHeight: "100%" }}
              />
              {/* Expense bar */}
              <div
                className="flex-1 rounded-t-md bg-primary/25 transition-all duration-700"
                style={{ height: `${h2}%`, maxHeight: "100%" }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* X-axis labels */}
      <div className="flex gap-2 px-1">
        {bars.map(({ label }) => (
          <div key={label} className="flex-1 text-center text-[10px] text-muted-foreground">
            {label}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground pt-1">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-primary/80" />
          <span>Revenue</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-primary/25" />
          <span>Expenses</span>
        </div>
      </div>
    </div>
  )
}

function GenericPlaceholder({ type }: { type: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 h-40 text-muted-foreground/40">
      <BarChart2 className="size-10" strokeWidth={1} />
      <p className="text-xs font-medium capitalize">{type} Chart Placeholder</p>
      <p className="text-[10px] text-center">Connect your data source to see live analytics</p>
    </div>
  )
}

// ─── Chart Info Banner ─────────────────────────────────────────────────────────

function ChartInfoBanner({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
      <Info className="size-3.5 shrink-0" />
      <span>{message}</span>
    </div>
  )
}

// ─── Chart Card ────────────────────────────────────────────────────────────────

export function ChartCard({
  title,
  description,
  badge,
  chartType,
  className,
  children,
}: ChartCardProps) {
  const renderChart = () => {
    if (children) return children
    switch (chartType) {
      case "radar": return <RadarPlaceholder />
      case "bar":
      case "line":
      case "area": return <BarPlaceholder />
      default: return <GenericPlaceholder type={chartType} />
    }
  }

  return (
    <Card className={cn("flex flex-col card-hover", className)}>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10">
                {chartType === "radar" ? (
                  <Hexagon className="size-4 text-primary" />
                ) : (
                  <BarChart2 className="size-4 text-primary" />
                )}
              </div>
              <CardTitle className="text-sm">{title}</CardTitle>
            </div>
            {description && (
              <CardDescription className="mt-1 text-xs">{description}</CardDescription>
            )}
          </div>
          {badge && (
            <Badge variant="secondary" className="text-[10px] shrink-0">
              {badge}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        {renderChart()}
        <ChartInfoBanner message="Live chart will render after connecting data sources" />
      </CardContent>
    </Card>
  )
}
