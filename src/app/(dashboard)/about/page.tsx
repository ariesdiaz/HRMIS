
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Cpu, Code2, Lock } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="System Information" 
        subtitle="Version, technical specifications, and development credits."
      />

      <div className="max-w-4xl mx-auto space-y-8">
        <Card className="border-slate-200/60 overflow-hidden shadow-lg">
          <div className="bg-primary p-12 text-white flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <ShieldCheck size={200} />
            </div>
            <div className="bg-white/10 p-4 rounded-2xl mb-6 backdrop-blur-md">
              <ShieldCheck className="h-16 w-16" />
            </div>
            <h2 className="text-3xl font-bold font-headline tracking-tight relative z-10">GHRMIS Prime Edition</h2>
            <p className="text-primary-foreground/70 mt-2 font-medium relative z-10">Enterprise Digital 201 Infrastructure</p>
          </div>
          <CardContent className="p-12 space-y-12 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-1.5 rounded text-primary">
                    <Cpu size={16} />
                  </div>
                  <h3 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Technical Engine</h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-500 font-medium">
                  <li className="flex justify-between border-b border-slate-50 pb-2"><span>Architecture</span> <span className="text-slate-900">NextJS Modular</span></li>
                  <li className="flex justify-between border-b border-slate-50 pb-2"><span>Version</span> <span className="text-slate-900">1.0.0-PROTOTYPE</span></li>
                  <li className="flex justify-between border-b border-slate-50 pb-2"><span>Environment</span> <span className="text-blue-600 font-bold">Secure Development</span></li>
                </ul>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-1.5 rounded text-primary">
                    <Lock size={16} />
                  </div>
                  <h3 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Compliance Core</h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-500 font-medium">
                  <li className="flex justify-between border-b border-slate-50 pb-2"><span>Data Privacy</span> <span className="text-slate-900">RA 10173 Full</span></li>
                  <li className="flex justify-between border-b border-slate-50 pb-2"><span>HR Standard</span> <span className="text-slate-900">CSC PRIME-HRM</span></li>
                  <li className="flex justify-between border-b border-slate-50 pb-2"><span>Encryption</span> <span className="text-slate-900">AES-256 Enabled</span></li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-100 text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mb-6">Designed & Managed By</p>
              <div className="flex items-center justify-center gap-8 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
                 <div className="font-headline font-bold text-slate-900 border-2 border-slate-900 px-4 py-1.5 rounded tracking-tighter text-sm uppercase">Institutional Bureau</div>
                 <div className="font-headline font-bold text-slate-900 border-2 border-slate-900 px-4 py-1.5 rounded tracking-tighter text-sm uppercase">Information Technology Division</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
