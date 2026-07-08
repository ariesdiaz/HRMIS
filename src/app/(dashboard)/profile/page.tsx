
"use client";

import { PageHeader } from "@/components/ui-custom/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/auth-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Shield, Building, Clock, Edit } from "lucide-react";
import Link from "next/link";

export default function UserProfilePage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <PageHeader 
        title="My Profile" 
        subtitle="Manage your personal account settings and security."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <Card className="lg:col-span-1 border-slate-200/60 shadow-sm h-fit">
          <CardContent className="p-8 text-center">
            <div className="flex flex-col items-center">
              <div className="relative mb-4">
                <Avatar className="h-32 w-32 border-4 border-white shadow-xl">
                  <AvatarImage src={user?.avatarUrl} />
                  <AvatarFallback className="bg-primary text-white text-4xl">
                    {user?.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <Button size="icon" variant="secondary" className="absolute bottom-0 right-0 rounded-full border-2 border-white shadow-md">
                  <Edit size={16} />
                </Button>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 font-headline">{user?.name}</h2>
              <p className="text-slate-500 font-medium">{user?.username}</p>
              <div className="mt-4">
                <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-4 py-1">
                  {user?.role.replace('_', ' ')}
                </Badge>
              </div>
            </div>

            <div className="mt-8 space-y-4 text-left">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-slate-400" />
                <span className="text-slate-600">{user?.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Building className="h-4 w-4 text-slate-400" />
                <span className="text-slate-600">{user?.office}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Shield className="h-4 w-4 text-slate-400" />
                <span className="text-slate-600">Status: <span className="text-success font-bold">{user?.status}</span></span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="h-4 w-4 text-slate-400" />
                <span className="text-slate-600 italic">Member since Jan 2024</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings Card */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-slate-200/60 shadow-sm">
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
              <CardDescription>Update your general information and contact details.</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" defaultValue={user?.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emailAddress">Email Address</Label>
                  <Input id="emailAddress" defaultValue={user?.email} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="officeName">Department / Office</Label>
                  <Input id="officeName" defaultValue={user?.office} disabled />
                  <p className="text-[10px] text-slate-400 italic">Locked by administrator.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="usernameField">User ID / Username</Label>
                  <Input id="usernameField" defaultValue={user?.username} disabled />
                  <p className="text-[10px] text-slate-400 italic">Identifier cannot be changed.</p>
                </div>
              </div>
              <div className="mt-8 flex justify-end">
                <Button className="bg-primary">Save Changes</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200/60 shadow-sm border-l-4 border-l-warning">
            <CardHeader>
              <CardTitle>Security Awareness</CardTitle>
              <CardDescription>Important information regarding your system access.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 text-sm text-slate-600 leading-relaxed">
              <p>Your account is protected by the Institutional MFA Policy. Last password change was 3 months ago. We recommend updating your security credentials every 180 days according to protocol.</p>
              <div className="mt-4">
                <Button variant="outline" asChild>
                  <Link href="/profile/password">Update Security Credentials</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
