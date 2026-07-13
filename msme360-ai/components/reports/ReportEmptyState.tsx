"use client";

import React from "react";
import Link from "next/link";
import { FileBarChart2, UploadCloud } from "lucide-react";

export function ReportEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="flex items-center justify-center w-20 h-20 rounded-3xl bg-indigo-100 dark:bg-indigo-900/30 mb-6">
        <FileBarChart2 className="w-10 h-10 text-indigo-500" />
      </div>
      <h2 className="text-xl font-black text-gray-900 dark:text-gray-100 mb-2">No reports available</h2>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mb-8">
        Generate your first financial assessment report to get started. Reports are powered by your uploaded financial data.
      </p>
      <Link
        href="/upload"
        className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors shadow-sm"
      >
        <UploadCloud className="w-4 h-4" /> Generate New Assessment
      </Link>
    </div>
  );
}
