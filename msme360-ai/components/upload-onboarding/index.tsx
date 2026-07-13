import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UploadCloud, CheckCircle2, Clock, File, X, AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface UploadCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  fileName?: string;
  status: "pending" | "uploading" | "uploaded";
  onUpload: () => void;
  onRemove: () => void;
}

export function OnboardingUploadCard({ title, description, icon, fileName, status, onUpload, onRemove }: UploadCardProps) {
  const isUploaded = status === "uploaded";
  const isUploading = status === "uploading";

  return (
    <Card className={`border transition-all ${isUploaded ? 'border-green-200 bg-green-50/10 dark:border-green-900/30' : 'border-slate-200 hover:border-blue-300'}`}>
      <CardContent className="p-5 flex flex-col h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`p-2.5 rounded-lg ${isUploaded ? 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400' : 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400'}`}>
              {icon}
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
              <p className="text-xs text-slate-500 line-clamp-1">{description}</p>
            </div>
          </div>
          <Badge variant="outline" className={isUploaded ? "text-green-700 bg-green-50 border-green-200 dark:bg-green-900/20" : "text-amber-700 bg-amber-50 border-amber-200 dark:bg-amber-900/20"}>
            {isUploaded ? "Uploaded" : isUploading ? "Uploading..." : "Pending"}
          </Badge>
        </div>
        
        <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3 flex-grow flex flex-col justify-end">
          {isUploaded && fileName ? (
            <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-2 rounded-md border border-slate-100 dark:border-slate-800">
              <div className="flex items-center text-sm text-slate-600 dark:text-slate-400 overflow-hidden">
                <File className="w-4 h-4 mr-2 text-blue-500 flex-shrink-0" />
                <span className="truncate">{fileName}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={onRemove} className="h-6 w-6 text-slate-400 hover:text-red-500">
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="text-sm text-slate-400 italic">No file selected</div>
          )}
          
          <Button 
            variant={isUploaded ? "outline" : "default"} 
            className={`w-full ${isUploaded ? 'text-green-700 border-green-200 bg-green-50 hover:bg-green-100 dark:border-green-900/30 dark:bg-green-900/10' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
            onClick={onUpload}
            disabled={isUploading || isUploaded}
          >
            {isUploaded ? (
              <>
                <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" />
                File Verified
              </>
            ) : isUploading ? (
              <>
                <UploadCloud className="w-4 h-4 mr-2 animate-bounce" />
                Processing...
              </>
            ) : (
              <>
                <UploadCloud className="w-4 h-4 mr-2" />
                Upload Document
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function OnboardingValidationItem({ title, isUploaded }: { title: string, isUploaded: boolean }) {
  return (
    <div className={`flex items-center space-x-3 p-3 rounded-lg border ${isUploaded ? 'bg-green-50 border-green-100 dark:bg-green-900/10 dark:border-green-900/30' : 'bg-slate-50 border-slate-200 dark:bg-slate-800 dark:border-slate-700'}`}>
      <div className={`rounded-full p-1 ${isUploaded ? 'bg-green-500' : 'bg-slate-300 dark:bg-slate-600'}`}>
        {isUploaded ? <CheckCircle2 className="w-4 h-4 text-white" /> : <Clock className="w-4 h-4 text-white" />}
      </div>
      <span className={`font-medium ${isUploaded ? 'text-green-800 dark:text-green-300' : 'text-slate-600 dark:text-slate-400'}`}>
        {title} {isUploaded ? "Uploaded" : "Pending"}
      </span>
    </div>
  );
}

export function OnboardingStepperUI({ currentStep }: { currentStep: number }) {
  const steps = [
    "Documents Uploaded",
    "Validation Complete",
    "Financial Assessment",
    "Financial Health Card Generated"
  ];

  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700 -z-10 hidden sm:block"></div>
      <div className="space-y-6">
        {steps.map((step, idx) => {
          const stepNumber = idx + 1;
          const isCompleted = currentStep > stepNumber;
          const isCurrent = currentStep === stepNumber;
          
          return (
            <div key={idx} className="flex items-start">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 bg-white dark:bg-slate-900 z-10 
                ${isCompleted ? 'border-green-500 text-green-500' : 
                  isCurrent ? 'border-blue-600 text-blue-600 ring-4 ring-blue-100 dark:ring-blue-900/30' : 
                  'border-slate-300 text-slate-400'}`}
              >
                {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-sm font-semibold">{stepNumber}</span>}
              </div>
              <div className="ml-4 mt-1">
                <p className={`font-medium ${isCompleted || isCurrent ? 'text-slate-900 dark:text-slate-100' : 'text-slate-500 dark:text-slate-400'}`}>
                  {step}
                </p>
                {isCurrent && <p className="text-xs text-blue-600 mt-1">In Progress</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function OnboardingAlert({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <Alert className="border-blue-200 bg-blue-50 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300 mb-6">
      <AlertCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
      <AlertTitle>Almost there!</AlertTitle>
      <AlertDescription>
        All required documents have been successfully validated. You can now generate your comprehensive Financial Health Score.
      </AlertDescription>
    </Alert>
  );
}
