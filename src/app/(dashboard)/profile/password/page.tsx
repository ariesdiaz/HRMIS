
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Key, ShieldAlert, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ChangePasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock update delay
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Password Updated",
        description: "Your security credentials have been synchronized.",
      });
      router.push('/profile');
    }, 1500);
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <PageHeader 
        title="Security Settings" 
        subtitle="Update your institutional access password."
      />

      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="bg-slate-50/50 border-b">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg text-primary">
              <Key size={20} />
            </div>
            <div>
              <CardTitle className="text-lg">Change Password</CardTitle>
              <CardDescription>Ensure your new password meets the security complexity requirements.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <form onSubmit={handleUpdate}>
          <CardContent className="p-8 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input id="currentPassword" type="password" required />
            </div>
            
            <div className="h-px bg-slate-100 my-2" />

            <div className="space-y-2">
              <Label htmlFor="newPassword">New Secure Password</Label>
              <Input id="newPassword" type="password" required />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input id="confirmPassword" type="password" required />
            </div>

            <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100 flex gap-3">
              <ShieldAlert className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="text-xs text-blue-800 space-y-1">
                <p className="font-bold uppercase tracking-wider">Complexity Standards</p>
                <ul className="list-disc pl-4 space-y-1">
                  <li>At least 12 characters in length</li>
                  <li>Mix of uppercase, lowercase, and symbols</li>
                  <li>No sequential numbers or personal identifiers</li>
                </ul>
              </div>
            </div>
          </CardContent>
          <div className="p-6 bg-slate-50/50 border-t flex justify-end gap-3">
            <Button variant="ghost" type="button" onClick={() => router.back()}>Cancel</Button>
            <Button className="bg-primary" disabled={isLoading}>
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Update Credentials
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
