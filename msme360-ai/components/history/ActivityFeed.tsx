"use client";

import React from "react";
import { HistoryService } from "@/lib/history-service";
import type { ActivityEvent } from "@/types/history";
import * as Icons from "lucide-react";

export function ActivityFeed({ events }: { events: ActivityEvent[] }) {
  if (events.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500 dark:text-gray-400 text-sm">
        No recent activity.
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 max-h-[600px] overflow-y-auto scrollbar-thin">
      {events.map((event, i) => {
        const iconName = HistoryService.getActivityIcon(event.type) as keyof typeof Icons;
        const Icon = (Icons[iconName] as React.ElementType) || Icons.Activity;
        const colorClass = HistoryService.getActivityColor(event.type);

        return (
          <div key={event.id} className="relative flex gap-4">
            {i !== events.length - 1 && (
              <div className="absolute left-[19px] top-10 bottom-[-24px] w-0.5 bg-gray-100 dark:bg-gray-800" />
            )}
            
            <div className={`relative z-10 shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-900 ${colorClass}`}>
              <Icon className="w-4 h-4" />
            </div>
            
            <div className="pt-2 flex-1 pb-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">
                    {event.title}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                    {event.description}
                  </p>
                </div>
                <span className="text-xs font-semibold text-gray-400 shrink-0">
                  {HistoryService.formatRelativeTime(event.timestamp)}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
