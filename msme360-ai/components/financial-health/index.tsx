import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, AlertTriangle, ArrowRight, Activity, TrendingUp, ShieldCheck } from "lucide-react";
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from 'recharts';

export function HealthScoreCard({ score, grade, riskLevel, eligibility }: { score: number, grade: string, riskLevel: string, eligibility: string }) {
  const data = [{ name: 'Score', value: score, fill: score > 80 ? '#22c55e' : score > 60 ? '#f59e0b' : '#ef4444' }];

  return (
    <Card className="flex flex-col items-center justify-center p-6 text-center shadow-md border-slate-200 h-full">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="text-xl font-bold">Overall Health Score</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center w-full p-0 space-y-6">
        <div className="relative w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart 
              cx="50%" 
              cy="50%" 
              innerRadius="70%" 
              outerRadius="100%" 
              barSize={16} 
              data={data}
              startAngle={90}
              endAngle={-270}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
              <RadialBar background dataKey="value" cornerRadius={8} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-extrabold">{score}</span>
            <span className="text-sm text-slate-500">/ 100</span>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex flex-col items-center">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Grade</span>
            <Badge variant="outline" className="text-lg px-3 py-1 font-bold mt-1 text-blue-700 bg-blue-50 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400">{grade}</Badge>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Risk Level</span>
            <Badge variant="outline" className="text-lg px-3 py-1 font-bold mt-1 text-green-700 bg-green-50 border-green-200 dark:bg-green-900/30 dark:text-green-400">{riskLevel}</Badge>
          </div>
        </div>

        <div className="w-full pt-4 border-t border-slate-100 dark:border-slate-800">
          <p className="text-sm text-slate-500 mb-1">Loan Eligibility</p>
          <p className="font-semibold text-slate-800 dark:text-slate-200">{eligibility}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export function MetricCard({ title, score, status }: { title: string, score: number, status: string }) {
  const isGood = score >= 75;
  const isAverage = score >= 50 && score < 75;
  
  return (
    <Card className="shadow-sm border-slate-200">
      <CardContent className="p-5">
        <div className="flex justify-between items-start mb-4">
          <h4 className="font-semibold text-slate-800 dark:text-slate-200">{title}</h4>
          <Badge variant={isGood ? "default" : isAverage ? "secondary" : "destructive"} 
            className={isGood ? "bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400" : ""}>
            {status}
          </Badge>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Score</span>
            <span className="font-bold">{score}/100</span>
          </div>
          <Progress value={score} className="h-2 bg-slate-100 dark:bg-slate-800" 
            indicatorClassName={isGood ? "bg-green-500" : isAverage ? "bg-amber-500" : "bg-red-500"} />
        </div>
      </CardContent>
    </Card>
  );
}

export function StrengthCard({ title }: { title: string }) {
  return (
    <div className="flex items-center space-x-3 p-4 bg-green-50 dark:bg-green-900/10 rounded-lg border border-green-100 dark:border-green-900/30">
      <div className="bg-green-100 dark:bg-green-900/50 rounded-full p-1.5 flex-shrink-0">
        <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
      </div>
      <span className="font-medium text-green-800 dark:text-green-300">{title}</span>
    </div>
  );
}

export function RiskCard({ title }: { title: string }) {
  return (
    <div className="flex items-center space-x-3 p-4 bg-amber-50 dark:bg-amber-900/10 rounded-lg border border-amber-100 dark:border-amber-900/30">
      <div className="bg-amber-100 dark:bg-amber-900/50 rounded-full p-1.5 flex-shrink-0">
        <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
      </div>
      <span className="font-medium text-amber-800 dark:text-amber-300">{title}</span>
    </div>
  );
}

export function RecommendationCard({ title }: { title: string }) {
  return (
    <div className="flex items-start space-x-4 p-5 bg-blue-50/50 dark:bg-blue-900/10 rounded-xl border border-blue-100 dark:border-blue-900/30 transition-all hover:shadow-md">
      <div className="bg-blue-100 dark:bg-blue-900/50 rounded-full p-2 flex-shrink-0 mt-0.5">
        <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
      </div>
      <div>
        <h4 className="font-semibold text-blue-900 dark:text-blue-300">{title}</h4>
        <p className="text-sm text-blue-700/70 dark:text-blue-400/70 mt-1">
          Implementing this recommendation can improve your overall score.
        </p>
      </div>
      <div className="ml-auto flex-shrink-0 self-center">
        <ArrowRight className="w-5 h-5 text-blue-400" />
      </div>
    </div>
  );
}

export function SummaryCard({ grade, status, date, generator }: { grade: string, status: string, date: string, generator: string }) {
  return (
    <Card className="bg-slate-900 text-white border-slate-800 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
        <ShieldCheck className="w-32 h-32" />
      </div>
      <CardHeader>
        <CardTitle className="text-xl">Assessment Summary</CardTitle>
        <CardDescription className="text-slate-400">Official snapshot of financial health.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 relative z-10">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 uppercase">Business Grade</span>
            <p className="font-bold text-lg text-white">{grade}</p>
          </div>
          <div className="space-y-1">
            <span className="text-xs text-slate-400 uppercase">Status</span>
            <p className="font-bold text-lg text-green-400">{status}</p>
          </div>
          <div className="space-y-1">
            <span className="text-xs text-slate-400 uppercase">Date</span>
            <p className="font-semibold text-sm text-slate-200">{date}</p>
          </div>
          <div className="space-y-1">
            <span className="text-xs text-slate-400 uppercase">Generated By</span>
            <p className="font-semibold text-sm text-slate-200 flex items-center">
              <Activity className="w-4 h-4 mr-1 text-blue-400" />
              {generator}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
