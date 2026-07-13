import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  Activity, 
  Cpu, 
  FileText, 
  Smartphone, 
  ShieldAlert, 
  LineChart, 
  UploadCloud, 
  BrainCircuit, 
  CreditCard,
  Zap,
  Lock,
  Globe,
  Clock
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-950 font-sans">
      {/* 5. Hackathon Banner (Top) */}
      <div className="w-full bg-blue-600 text-white py-2 text-center text-sm font-medium tracking-wide flex items-center justify-center space-x-2">
        <Zap className="w-4 h-4 text-yellow-300 fill-current" />
        <span>Built for IDBI Innovate 2026 Hackathon</span>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-slate-50">MSME360 AI</span>
          </div>
          <nav className="hidden md:flex gap-6 items-center">
            <Link href="#features" className="text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300">Features</Link>
            <Link href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300">How it Works</Link>
            <Link href="#benefits" className="text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300">Why Us</Link>
          </nav>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="ghost" className="hidden sm:flex text-slate-700 hover:text-blue-600 dark:text-slate-300">
                Sign In
              </Button>
            </Link>
            <Link href="/login">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 shadow-md hover:shadow-lg transition-all">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-900 pt-20 pb-32">
          {/* Background Illustration / Elements */}
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] rounded-full bg-blue-100/50 dark:bg-blue-900/20 blur-3xl" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] rounded-full bg-indigo-100/50 dark:bg-indigo-900/20 blur-3xl" />
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
              <Badge variant="secondary" className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 rounded-full border border-blue-200 dark:border-blue-800">
                ✨ The Future of MSME Lending
              </Badge>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.1]">
                AI-Powered Financial Health Assessment for MSMEs
              </h1>
              <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-2xl">
                Analyze your GST, UPI, EPFO and financial data to instantly generate a Financial Health Score and improve loan eligibility.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                <Link href="/login">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-6 text-lg h-auto shadow-xl hover:shadow-2xl transition-all">
                    Get Started <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="#features">
                  <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-lg h-auto border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 transition-all">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Features */}
        <section id="features" className="py-24 bg-white dark:bg-slate-950">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-4">
                Comprehensive Assessment Suite
              </h2>
              <p className="text-lg text-slate-500 dark:text-slate-400">
                Leveraging alternative data sources and AI to construct a holistic view of your business capabilities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Financial Health Score", desc: "Proprietary credit scoring engine combining traditional and alternative data points.", icon: <Activity className="w-8 h-8 text-blue-500" /> },
                { title: "AI Insights", desc: "Machine learning driven recommendations to improve your operational efficiency.", icon: <Cpu className="w-8 h-8 text-indigo-500" /> },
                { title: "GST Analysis", desc: "Deep dive into your tax filings to verify revenue consistency and compliance.", icon: <FileText className="w-8 h-8 text-green-500" /> },
                { title: "UPI Analysis", desc: "Analyze high-frequency QR code transactions to gauge daily cash flow strength.", icon: <Smartphone className="w-8 h-8 text-purple-500" /> },
                { title: "Risk Assessment", desc: "Identify potential business risks before they impact your loan eligibility.", icon: <ShieldAlert className="w-8 h-8 text-amber-500" /> },
                { title: "What-if Simulator", desc: "Interactive modeling to see how improving specific metrics changes your score.", icon: <LineChart className="w-8 h-8 text-emerald-500" /> }
              ].map((feature, i) => (
                <Card key={i} className="border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow duration-300 group bg-slate-50/50 dark:bg-slate-900/50">
                  <CardHeader>
                    <div className="bg-white dark:bg-slate-800 w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm mb-4 border border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base mt-2">{feature.desc}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 3. How It Works */}
        <section id="how-it-works" className="py-24 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-4">
                How It Works
              </h2>
              <p className="text-lg text-slate-500 dark:text-slate-400">Three simple steps to unlock your financial potential.</p>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4 relative max-w-5xl mx-auto">
              {/* Desktop connecting line */}
              <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-slate-300 dark:bg-slate-700 -z-10 -translate-y-1/2" />
              
              <div className="flex-1 flex flex-col items-center text-center space-y-4">
                <div className="w-24 h-24 rounded-full bg-blue-100 dark:bg-blue-900/50 border-4 border-white dark:border-slate-900 shadow-xl flex items-center justify-center z-10">
                  <UploadCloud className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold">Step 1</h3>
                <p className="text-slate-600 dark:text-slate-300 font-medium">Upload Financial Data</p>
              </div>

              <div className="hidden md:block">
                <ArrowRight className="w-8 h-8 text-slate-400 dark:text-slate-600" />
              </div>
              <div className="md:hidden">
                <ArrowRight className="w-8 h-8 text-slate-400 rotate-90" />
              </div>

              <div className="flex-1 flex flex-col items-center text-center space-y-4">
                <div className="w-24 h-24 rounded-full bg-indigo-100 dark:bg-indigo-900/50 border-4 border-white dark:border-slate-900 shadow-xl flex items-center justify-center z-10">
                  <BrainCircuit className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold">Step 2</h3>
                <p className="text-slate-600 dark:text-slate-300 font-medium">AI Assessment</p>
              </div>

              <div className="hidden md:block">
                <ArrowRight className="w-8 h-8 text-slate-400 dark:text-slate-600" />
              </div>
              <div className="md:hidden">
                <ArrowRight className="w-8 h-8 text-slate-400 rotate-90" />
              </div>

              <div className="flex-1 flex flex-col items-center text-center space-y-4">
                <div className="w-24 h-24 rounded-full bg-green-100 dark:bg-green-900/50 border-4 border-white dark:border-slate-900 shadow-xl flex items-center justify-center z-10">
                  <CreditCard className="w-10 h-10 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold">Step 3</h3>
                <p className="text-slate-600 dark:text-slate-300 font-medium">Get Financial Health Card</p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Why MSME360 AI */}
        <section id="benefits" className="py-24 bg-white dark:bg-slate-950">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-4">
                Why MSME360 AI
              </h2>
              <p className="text-lg text-slate-500 dark:text-slate-400">
                Transforming the borrowing experience with cutting-edge technology.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="flex space-x-4 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg h-fit">
                  <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Faster Loan Assessment</h3>
                  <p className="text-slate-600 dark:text-slate-400">Reduce underwriting time from weeks to minutes using automated verification of alternate data streams.</p>
                </div>
              </div>

              <div className="flex space-x-4 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-lg h-fit">
                  <Cpu className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">AI Powered Insights</h3>
                  <p className="text-slate-600 dark:text-slate-400">Advanced models detect patterns and provide actionable recommendations tailored specifically to your business sector.</p>
                </div>
              </div>

              <div className="flex space-x-4 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-lg h-fit">
                  <CreditCard className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Digital Financial Health Card</h3>
                  <p className="text-slate-600 dark:text-slate-400">A universally accessible, portable digital card that certifies your business credibility to participating financial institutions.</p>
                </div>
              </div>

              <div className="flex space-x-4 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                <div className="bg-amber-100 dark:bg-amber-900/30 p-3 rounded-lg h-fit">
                  <Activity className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Real-time Financial Analysis</h3>
                  <p className="text-slate-600 dark:text-slate-400">Dynamically recalculates your score and eligibility the moment new transaction data hits your aggregated accounts.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* 6. Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-blue-500" />
              <span className="font-bold text-xl tracking-tight text-slate-100">MSME360 AI</span>
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="#" className="hover:text-slate-100 transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-slate-100 transition-colors">Terms</Link>
              <Link href="#" className="hover:text-slate-100 transition-colors">Contact</Link>
              <Link href="#" className="hover:text-slate-100 transition-colors flex items-center">
                <Globe className="w-4 h-4 mr-1" />
                GitHub
              </Link>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-slate-600">
            &copy; {new Date().getFullYear()} MSME360 AI. Built for IDBI Innovate 2026 Hackathon.
          </div>
        </div>
      </footer>
    </div>
  );
}
