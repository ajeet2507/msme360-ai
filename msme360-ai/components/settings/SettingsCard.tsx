import React from "react";
import { cn } from "@/lib/utils";

interface SettingsCardProps {
  id: string;
  title: string;
  description?: string;
  icon?: React.ElementType;
  children: React.ReactNode;
  className?: string;
}

export function SettingsCard({ id, title, description, icon: Icon, children, className }: SettingsCardProps) {
  return (
    <section id={id} className={cn("bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-sm", className)}>
      <div className="px-6 py-5 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-gray-800/30 flex items-start gap-4">
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-white/5 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-indigo-500" />
          </div>
        )}
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{title}</h3>
          {description && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{description}</p>
          )}
        </div>
      </div>
      <div className="p-6">
        {children}
      </div>
    </section>
  );
}
