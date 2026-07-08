
"use client";

import { Clock, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function SessionExpiredPage() {
  const router = useRouter();

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
      <div className="bg-warning/10 p-6 rounded-full mb-6 animate-pulse">
        <Clock className="h-16 w-16 text-warning" />
      </div>
      <h1 className="text-4xl font-bold text-slate-900 font-headline mb-2">Session Expired</h1>
      <p className="text-slate-500 max-w-md mb-8 leading-relaxed">
        For your security, your session has been terminated due to inactivity. Please sign in again to continue managing the HR 201 repository.
      </p>
      <Button className="bg-primary h-12 px-8" onClick={() => router.push('/login')}>
        <RefreshCcw className="mr-2 h-4 w-4" /> Re-authenticate Session
      </Button>
    </div>
  );
}
