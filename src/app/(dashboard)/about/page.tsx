
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Cpu, Code2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <PageHeader 
        title="System Information" 
        subtitle="Version, technical specifications, and development credits."
      />

      <div className="max-w-4xl mx-auto space-y-8">
        <Card className="border-slate-200/60 overflow-hidden">
          <div className="bg-primary p-12 text-white flex flex-col items-center text-center">
            <div className="bg-white/10 p-4 rounded-2xl mb-6">
              <ShieldCheck className="h-16 w-16" />
            </div>
            <h2 className="text-3xl font-bold font-headline tracking-tight">HR 201 Management System</h2>
            <p className="text-primary-foreground/70 mt-2 font-medium">Enterprise Institutional Edition</p>
          </div>
          <CardContent className="p-12 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Cpu className="h-5 w-5 text-primary" />
                  <h3 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Technical Engine</h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-500 font-medium">
                  <li className="flex justify-between border-b pb-2"><span>Version</span> <span className="text-slate-900">1.0.0 (LTS)</span></li>
                  <li className="flex justify-between border-b pb-2"><span>Environment</span> <span className="text-success font-bold">Production</span></li>
                  <li className="flex justify-between border-b pb-2"><span>Architecture</span> <span className="text-slate-900">NextJS Modular</span></li>
                </ul>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Code2 className="h-5 w-5 text-primary" />
                  <h3 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Compliance</h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-500 font-medium">
                  <li className="flex justify-between border-b pb-2"><span>Data Privacy</span> <span className="text-slate-900">RA 10173 Compliant</span></li>
                  <li className="flex justify-between border-b pb-2"><span>Auditing</span> <span className="text-slate-900">Full Audit Trail Enabled</span></li>
                  <li className="flex justify-between border-b pb-2"><span>Framework</span> <span className="text-slate-900">Enterprise HR Core</span></li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t text-center">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.2em] mb-4">Development & Support</p>
              <div className="flex items-center justify-center gap-6 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all cursor-default">
                 <div className="font-headline font-bold text-slate-900 border-2 border-slate-900 px-3 py-1 rounded">INSTITUTIONAL LOGO</div>
                 <div className="font-headline font-bold text-slate-900 border-2 border-slate-900 px-3 py-1 rounded">IT DIVISION</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
