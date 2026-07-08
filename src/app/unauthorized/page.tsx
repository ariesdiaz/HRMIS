
"use client";

import { ShieldAlert, ArrowLeft, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function UnauthorizedPage() {
  const router = useRouter();

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
      <div className="bg-destructive/10 p-6 rounded-full mb-6">
        <Lock className="h-16 w-16 text-destructive" />
      </div>
      <h1 className="text-4xl font-bold text-slate-900 font-headline mb-2">Access Restricted</h1>
      <p className="text-slate-500 max-w-md mb-8 leading-relaxed">
        Your current account role does not have the necessary permissions to access this administrative module. Please contact your System Administrator if you believe this is an error.
      </p>
      <div className="flex gap-4">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
        </Button>
        <Button className="bg-primary" onClick={() => router.push('/dashboard')}>
          Return to Dashboard
        </Button>
      </div>
      <div className="mt-12 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
        Security Incident Logging Enabled • RA 10173
      </div>
    </div>
  );
}
