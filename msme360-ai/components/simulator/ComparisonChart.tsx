"use client";

import React from "react";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, Tooltip } from "recharts";
import type { SimulationResult } from "@/types/simulation";

interface ComparisonChartProps {
  result: SimulationResult;
}

export function ComparisonChart({ result }: ComparisonChartProps) {
  const { currentMetrics, simulatedMetrics } = result;

  const data = [
    {
      metric: "GST",
      Current: currentMetrics.healthResult.breakdown.gst,
      Projected: simulatedMetrics.healthResult.breakdown.gst,
      fullMark: 100,
    },
    {
      metric: "Cash Flow",
      Current: currentMetrics.healthResult.breakdown.cashFlow,
      Projected: simulatedMetrics.healthResult.breakdown.cashFlow,
      fullMark: 100,
    },
    {
      metric: "Revenue",
      Current: currentMetrics.healthResult.breakdown.revenue,
      Projected: simulatedMetrics.healthResult.breakdown.revenue,
      fullMark: 100,
    },
    {
      metric: "UPI",
      Current: currentMetrics.healthResult.breakdown.upi,
      Projected: simulatedMetrics.healthResult.breakdown.upi,
      fullMark: 100,
    },
    {
      metric: "EPFO",
      Current: currentMetrics.healthResult.breakdown.epfo,
      Projected: simulatedMetrics.healthResult.breakdown.epfo,
      fullMark: 100,
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl p-5 shadow-sm h-[400px] flex flex-col">
      <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm mb-4">Financial Dimension Shift</h3>
      <div className="flex-1 w-full h-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid strokeOpacity={0.2} />
            <PolarAngleAxis dataKey="metric" tick={{ fill: '#6b7280', fontSize: 12, fontWeight: 600 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
              itemStyle={{ fontWeight: 600 }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }} />
            <Radar
              name="Current Profile"
              dataKey="Current"
              stroke="#94a3b8"
              fill="#94a3b8"
              fillOpacity={0.3}
            />
            <Radar
              name="Projected Profile"
              dataKey="Projected"
              stroke="#6366f1"
              fill="#6366f1"
              fillOpacity={0.5}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
