"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { FileText, Smartphone, Briefcase, Landmark, CheckCircle2, Clock, UploadCloud, ChevronRight, FileCheck } from "lucide-react";

export default function AssessmentPage() {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);

  const calculateOverallHealthScore = () => {
    setIsGenerating(true);
    // Mock processing delay
    setTimeout(() => {
      const mockResult = {
        score: 780,
        status: "Excellent",
        generatedAt: new Date().toISOString()
      };
      
      // Store in local storage for local state management (as requested: No APIs/Firebase)
      localStorage.setItem("msme360_assessment_result", JSON.stringify(mockResult));
      
      // Navigate to dashboard
      router.push("/dashboard");
    }, 1500);
  };

  const documentCards = [
    {
      title: "GST",
      icon: <FileText className="w-6 h-6 text-blue-500" />,
      status: "Uploaded",
      lastUpdated: "2 mins ago",
      fileName: "GST_Returns_FY23-24.pdf"
    },
    {
      title: "UPI",
      icon: <Smartphone className="w-6 h-6 text-green-500" />,
      status: "Uploaded",
      lastUpdated: "5 mins ago",
      fileName: "UPI_Statement_Oct.csv"
    },
    {
      title: "EPFO",
      icon: <Briefcase className="w-6 h-6 text-orange-500" />,
      status: "Uploaded",
      lastUpdated: "10 mins ago",
      fileName: "EPFO_Challan_Oct.pdf"
    },
    {
      title: "Account Aggregator",
      icon: <Landmark className="w-6 h-6 text-purple-500" />,
      status: "Connected",
      lastUpdated: "1 min ago",
      fileName: "HDFC_Bank_Linked"
    }
  ];

  return (
    <div className="container mx-auto py-8 max-w-5xl space-y-10">
      {/* Step 1: Welcome Section */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Financial Assessment</h1>
        <p className="text-lg text-slate-500 dark:text-slate-400">
          Upload alternate financial data to evaluate your MSME&apos;s financial health.
        </p>
      </div>

      {/* Step 2: Upload Status */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Data Sources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {documentCards.map((doc, idx) => (
            <Card key={idx} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex items-start space-x-4">
                <div className="p-3 bg-slate-100 rounded-lg dark:bg-slate-800">
                  {doc.icon}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{doc.title}</h3>
                    <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      {doc.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-500 truncate">{doc.fileName}</p>
                  <p className="text-xs text-slate-400 flex items-center mt-2">
                    <Clock className="w-3 h-3 mr-1" />
                    Updated {doc.lastUpdated}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Separator />

      {/* Step 3 & 4: Assessment Checklist and Summary in a Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Step 3: Assessment Checklist */}
        <Card className="border border-slate-200">
          <CardHeader>
            <CardTitle className="text-xl flex items-center">
              <FileCheck className="w-5 h-5 mr-2 text-slate-700 dark:text-slate-300" />
              Verification Checklist
            </CardTitle>
            <CardDescription>All required data sources have been verified.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {["GST Available", "UPI Available", "EPFO Available", "AA Available"].map((item, i) => (
              <div key={i} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-md border border-slate-100 dark:bg-slate-900 dark:border-slate-800">
                <div className="bg-green-500 rounded-full p-1">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium text-slate-700 dark:text-slate-300">{item}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Step 4: Assessment Summary */}
        <Card className="border border-slate-200 bg-slate-900 text-white">
          <CardHeader>
            <CardTitle className="text-xl">Assessment Summary</CardTitle>
            <CardDescription className="text-slate-400">Ready for financial health evaluation.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">Documents Uploaded</span>
                <span className="font-semibold">4 / 4</span>
              </div>
              <Progress value={100} className="h-2 bg-slate-700" indicatorClassName="bg-green-500" />
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-slate-800">
              <span className="text-slate-300">Assessment Readiness</span>
              <Badge className="bg-green-500 hover:bg-green-600 text-white border-none">100% Ready</Badge>
            </div>
            
            <div className="flex justify-between items-center py-2">
              <span className="text-slate-300">Est. Processing Time</span>
              <span className="font-semibold text-blue-400">~15 Seconds</span>
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Step 5: Primary CTA */}
      <div className="flex justify-end pt-4 pb-12">
        <Button 
          size="lg" 
          onClick={calculateOverallHealthScore}
          disabled={isGenerating}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all text-lg font-semibold"
        >
          {isGenerating ? (
            <>
              <UploadCloud className="mr-2 h-5 w-5 animate-bounce" />
              Analyzing Data...
            </>
          ) : (
            <>
              Generate Financial Health Card
              <ChevronRight className="ml-2 h-5 w-5" />
            </>
          )}
        </Button>
      </div>

    </div>
  );
}
