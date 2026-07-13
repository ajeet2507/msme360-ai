"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { FileText, Smartphone, Briefcase, Landmark, ChevronRight, Activity } from "lucide-react";
import { 
  OnboardingUploadCard, 
  OnboardingValidationItem, 
  OnboardingStepperUI,
  OnboardingAlert
} from "@/components/upload-onboarding";
import { calculateOverallHealthScore, ScoreEngineInput } from "@/lib/score-engine";

type DocStatus = "pending" | "uploading" | "uploaded";

export default function StandaloneUploadPage() {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [docs, setDocs] = useState({
    gst: { status: "pending" as DocStatus, name: "" },
    upi: { status: "pending" as DocStatus, name: "" },
    epfo: { status: "pending" as DocStatus, name: "" },
    aa: { status: "pending" as DocStatus, name: "" }
  });

  const docsUploadedCount = Object.values(docs).filter(d => d.status === "uploaded").length;
  const progressPercentage = (docsUploadedCount / 4) * 100;
  const allUploaded = docsUploadedCount === 4;
  
  // Calculate current step based on state
  let currentStep = 1;
  if (docsUploadedCount > 0 && !allUploaded) currentStep = 1;
  if (allUploaded) currentStep = 2;
  if (isGenerating) currentStep = 3;

  const handleSimulateUpload = (key: keyof typeof docs, fileName: string) => {
    setDocs(prev => ({ ...prev, [key]: { status: "uploading", name: "" } }));
    setTimeout(() => {
      setDocs(prev => ({ ...prev, [key]: { status: "uploaded", name: fileName } }));
    }, 1000);
  };

  const handleRemove = (key: keyof typeof docs) => {
    setDocs(prev => ({ ...prev, [key]: { status: "pending", name: "" } }));
  };

  const handleGenerateAssessment = () => {
    setIsGenerating(true);
    
    // Simulate reading local mock JSON data
    const mockData: ScoreEngineInput = {
      gst: { onTimeFilingRatio: 0.95, itcUtilizationRatio: 0.85 },
      cashFlow: { operatingCashFlowMargin: 0.18, debtServiceCoverageRatio: 1.8 },
      revenue: { yoyGrowthRate: 0.22, netProfitMargin: 0.12 },
      upi: { monthlyTransactionVolume: 1200000, creditToDebitRatio: 1.3 },
      epfo: { onTimePaymentRatio: 1.0, employeeRetentionRate: 0.90 }
    };

    setTimeout(() => {
      // Execute the real score engine logic on the mock data locally
      const healthResult = calculateOverallHealthScore(mockData);
      
      // Store locally (no API/Firebase)
      localStorage.setItem("msme360_assessment_result", JSON.stringify({
        ...healthResult,
        timestamp: new Date().toISOString()
      }));
      
      // Navigation
      router.push("/financial-health");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans pb-20">
      {/* Top Branding Bar */}
      <header className="w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-slate-50">MSME360 AI</span>
        </div>
        <div className="text-sm font-medium text-slate-500">Step 1 of 2</div>
      </header>

      <div className="container mx-auto py-10 max-w-6xl space-y-10">
        
        {/* Section 1: Header */}
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Upload Financial Documents
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl">
            Upload alternate financial data to securely generate your enterprise Financial Health Score.
          </p>
        </div>

        <OnboardingAlert show={allUploaded} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Cards */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Section 2: Four Upload Cards */}
            <div>
              <div className="flex justify-between items-end mb-4">
                <h2 className="text-2xl font-semibold tracking-tight">Data Sources</h2>
                <span className="text-sm font-medium text-slate-500">{docsUploadedCount} of 4 Uploaded</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <OnboardingUploadCard 
                  title="GST Data"
                  description="GSTR-3B filings (Last 12 months)"
                  icon={<FileText />}
                  status={docs.gst.status}
                  fileName={docs.gst.name}
                  onUpload={() => handleSimulateUpload("gst", "GSTR-3B_FY23-24.json")}
                  onRemove={() => handleRemove("gst")}
                />
                <OnboardingUploadCard 
                  title="UPI Transactions"
                  description="Settlement & QR code history"
                  icon={<Smartphone />}
                  status={docs.upi.status}
                  fileName={docs.upi.name}
                  onUpload={() => handleSimulateUpload("upi", "UPI_Settlements_Oct.json")}
                  onRemove={() => handleRemove("upi")}
                />
                <OnboardingUploadCard 
                  title="EPFO Data"
                  description="Employee PF challans & history"
                  icon={<Briefcase />}
                  status={docs.epfo.status}
                  fileName={docs.epfo.name}
                  onUpload={() => handleSimulateUpload("epfo", "EPFO_Challan_Q2.json")}
                  onRemove={() => handleRemove("epfo")}
                />
                <OnboardingUploadCard 
                  title="Account Aggregator"
                  description="Primary current account linkage"
                  icon={<Landmark />}
                  status={docs.aa.status}
                  fileName={docs.aa.name}
                  onUpload={() => handleSimulateUpload("aa", "HDFC_Current_Account.json")}
                  onRemove={() => handleRemove("aa")}
                />
              </div>
            </div>

            <Separator />

            {/* Section 3: Assessment Readiness */}
            <div>
              <h2 className="text-2xl font-semibold tracking-tight mb-4">Assessment Readiness</h2>
              <Card className="border-slate-200">
                <CardContent className="p-6 space-y-6">
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span>Overall Progress</span>
                      <span className="text-blue-600">{progressPercentage}%</span>
                    </div>
                    <Progress value={progressPercentage} className="h-3" indicatorClassName="bg-blue-600" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <OnboardingValidationItem title="GST" isUploaded={docs.gst.status === "uploaded"} />
                    <OnboardingValidationItem title="UPI" isUploaded={docs.upi.status === "uploaded"} />
                    <OnboardingValidationItem title="EPFO" isUploaded={docs.epfo.status === "uploaded"} />
                    <OnboardingValidationItem title="AA" isUploaded={docs.aa.status === "uploaded"} />
                  </div>
                </CardContent>
              </Card>
            </div>

          </div>

          {/* Right Column: Progress & Actions */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Section 4 & 5: Timeline and Action */}
            <Card className="border-slate-200 shadow-lg sticky top-6 bg-slate-50 dark:bg-slate-900 border-t-4 border-t-blue-600">
              <CardHeader>
                <CardTitle className="text-xl">Assessment Pipeline</CardTitle>
                <CardDescription>Track your verification status in real-time.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                
                <OnboardingStepperUI currentStep={currentStep} />
                
                <Separator />
                
                {/* Generate Assessment Button */}
                <div className="pt-2">
                  <Button 
                    size="lg"
                    className={`w-full py-7 text-lg font-bold transition-all shadow-md rounded-xl ${
                      allUploaded && !isGenerating 
                        ? 'bg-blue-600 hover:bg-blue-700 text-white hover:shadow-xl hover:scale-[1.02]' 
                        : 'bg-slate-200 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
                    }`}
                    disabled={!allUploaded || isGenerating}
                    onClick={handleGenerateAssessment}
                  >
                    {isGenerating ? (
                      <div className="flex items-center space-x-3">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Running AI Engine...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center w-full">
                        Generate Assessment
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </div>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
            
          </div>
        </div>
      </div>
    </div>
  );
}
