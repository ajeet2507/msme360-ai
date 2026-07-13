"use client";

import React from "react";
import { AIChat } from "@/components/ai-coach/AIChat";
import { buildAiCoachData } from "@/lib/ai-coach-data";

export default function AICoachChatPage() {
  // Leverage the existing engine and builder
  const data = buildAiCoachData();

  return (
    <div className="min-h-full">
      <AIChat context={data.financialContext} />
    </div>
  );
}
