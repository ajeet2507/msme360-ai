import * as React from "react";
import { 
  Briefcase, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  ShieldCheck, 
  ChevronRight,
  Landmark
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { LoanRecommendationResult, LoanProduct } from "@/lib/loan-engine";

interface LoanRecommendationCardProps {
  recommendation: LoanRecommendationResult;
  className?: string;
}

export function LoanRecommendationCard({ recommendation, className }: LoanRecommendationCardProps) {
  const { 
    eligibleProducts, 
    estimatedAmount, 
    confidenceScore, 
    approvalProbability, 
    requiredImprovements, 
    recommendationReason 
  } = recommendation;

  const formatCurrency = (amount: number) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)}L`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const isEligible = eligibleProducts.length > 0;

  return (
    <Card className={cn("flex flex-col border-slate-200 dark:border-slate-800", className)}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400">
              <Landmark className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-lg">Loan Recommendations</CardTitle>
              <p className="text-xs text-slate-500 mt-0.5">Automated underwriting insights</p>
            </div>
          </div>
          <Badge 
            variant="outline" 
            className={cn(
              "gap-1",
              approvalProbability === "High" ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800" :
              approvalProbability === "Medium" ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800" :
              "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800"
            )}
          >
            {approvalProbability === "High" ? <ShieldCheck className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
            {approvalProbability} Probability
          </Badge>
        </div>
      </CardHeader>
      
      <Separator />

      <CardContent className="flex-1 p-0">
        <div className="p-6 space-y-6">
          
          {/* Top Level Metric */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Pre-Approved Limit</p>
              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50">
                {isEligible ? formatCurrency(estimatedAmount) : "₹0"}
              </h3>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Confidence</span>
                <span className={cn(
                  "text-lg font-bold",
                  confidenceScore >= 80 ? "text-emerald-600" : confidenceScore >= 60 ? "text-amber-500" : "text-red-500"
                )}>{confidenceScore}/100</span>
              </div>
            </div>
          </div>

          {/* Reason */}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold flex items-center text-slate-700 dark:text-slate-300">
              <TrendingUp className="h-4 w-4 mr-1.5 text-blue-500" /> Assessment Summary
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed bg-blue-50/50 dark:bg-blue-900/10 p-3 rounded-lg border border-blue-100 dark:border-blue-900/30">
              {recommendationReason}
            </p>
          </div>

          {/* Eligible Products */}
          {isEligible && (
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Recommended Products</h4>
              <div className="grid gap-3">
                {eligibleProducts.map((product) => (
                  <div key={product.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm">
                    <div className="flex items-center gap-3 mb-2 sm:mb-0">
                      <div className="p-2 rounded-full bg-slate-100 dark:bg-slate-800">
                        <Briefcase className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{product.name}</p>
                        <p className="text-xs text-slate-500">Up to {formatCurrency(product.maxAmount)}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="secondary" className="text-xs font-normal bg-slate-100 dark:bg-slate-800">{product.interestRateStr}</Badge>
                      <Badge variant="secondary" className="text-xs font-normal bg-slate-100 dark:bg-slate-800">{product.tenureStr}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Requirements */}
          {requiredImprovements.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-sm font-semibold flex items-center text-amber-700 dark:text-amber-500">
                <AlertCircle className="h-4 w-4 mr-1.5" /> Required Improvements
              </h4>
              <ul className="space-y-2">
                {requiredImprovements.map((imp, idx) => (
                  <li key={idx} className="text-xs flex items-start">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 mr-2 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300">{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </CardContent>

      <Separator />

      <CardFooter className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-b-xl">
        <Button 
          variant={isEligible ? "default" : "secondary"} 
          className={cn("w-full justify-between", isEligible ? "bg-blue-600 hover:bg-blue-700 text-white" : "")}
          disabled={!isEligible}
        >
          <span>{isEligible ? "Proceed with Application" : "Check Eligibility Requirements"}</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
