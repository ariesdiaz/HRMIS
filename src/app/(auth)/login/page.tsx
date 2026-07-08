
"use client";

import { useState } from "react";
import { ShieldCheck, Lock, User, Loader2, ArrowRight, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/auth-context";
import Link from "next/link";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(username, password);
      toast({
        title: "Access Granted",
        description: "Secure session established successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Access Denied",
        description: error.message || "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center p-4 bg-primary rounded-2xl text-white shadow-lg mb-2">
            <ShieldCheck size={48} />
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-headline">GHRMIS Prime</h1>
            <p className="text-slate-500 text-sm font-medium">
              Digital Human Resource & 201 Management System
            </p>
          </div>
        </div>

        <Card className="border-slate-200 shadow-xl overflow-hidden">
          <div className="h-1.5 bg-primary w-full" />
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl">Secure Login</CardTitle>
            <CardDescription>
              Enter your credentials to access the internal repository.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username / ID Number</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input
                    id="username"
                    placeholder="e.g. admin_01"
                    className="pl-10 h-11"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link href="/forgot-password" size="sm" className="text-xs text-primary font-semibold hover:underline">
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    className="pl-10 pr-10 h-11"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div className="flex items-center space-x-2 pt-1">
                <Checkbox id="remember" />
                <label
                  htmlFor="remember"
                  className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-500"
                >
                  Remember this device for 30 days
                </label>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button className="w-full bg-primary h-11 font-bold text-sm" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Authorizing...
                  </>
                ) : (
                  <>
                    Sign In <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
              <div className="text-center">
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                  MFA Protected System • RA 10173 Compliant
                </p>
              </div>
            </CardFooter>
          </form> Card
        </Card>

        <div className="flex items-center justify-center gap-8 opacity-40 grayscale pointer-events-none">
           <div className="font-headline font-bold text-slate-900 border-2 border-slate-900 px-2 py-0.5 rounded text-[10px]">GOVERNMENT SEAL</div>
           <div className="font-headline font-bold text-slate-900 border-2 border-slate-900 px-2 py-0.5 rounded text-[10px]">DILG LOGO</div>
        </div>

        <p className="text-center text-[10px] text-slate-400">
          Version 1.0.0 (LTS) • Secure Institutional Portal
        </p>
      </div>
    </div>
  );
}
