
"use client";

import { useState } from 'react';
import { EmployeeProfile } from '@/types/employee-profile.types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  User, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Save, 
  History,
  Calendar,
  Baby,
  Flag,
  Droplets
} from 'lucide-react';
import { EmployeeProfileService } from '@/services/employee-profile.service';

interface PersonalInfoFormProps {
  profile: EmployeeProfile;
}

export function PersonalInfoForm({ profile }: PersonalInfoFormProps) {
  const [formData, setFormData] = useState<EmployeeProfile>(profile);
  const [isSaving, setIsSaving] = useState(false);

  const age = EmployeeProfileService.calculateAge(formData.birthDate);
  const daysToBday = EmployeeProfileService.getDaysToBirthday(formData.birthDate);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      permanentAddress: {
        ...prev.permanentAddress,
        [name]: value
      }
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Mock save operation
    await new Promise(r => setTimeout(r, 1000));
    setIsSaving(false);
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Summary & Quick Stats */}
        <div className="space-y-6">
          <Card className="border-slate-200 overflow-hidden shadow-sm">
            <div className="h-2 bg-primary w-full" />
            <CardHeader className="pb-4">
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-400">Biological Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-3">
                     <div className="h-10 w-10 bg-white rounded-lg border shadow-sm flex items-center justify-center text-primary">
                        <Baby size={20} />
                     </div>
                     <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Current Age</p>
                        <p className="text-xl font-bold text-slate-900">{age} Years</p>
                     </div>
                  </div>
                  <div className="text-right">
                     <p className="text-[10px] font-bold text-slate-400 uppercase">Birthday In</p>
                     <p className="text-sm font-bold text-primary">{daysToBday} Days</p>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white border rounded-xl shadow-sm text-center space-y-1">
                     <Droplets size={16} className="mx-auto text-red-500" />
                     <p className="text-[9px] font-bold text-slate-400 uppercase">Blood Type</p>
                     <p className="text-lg font-bold text-slate-900">{formData.bloodType}</p>
                  </div>
                  <div className="p-4 bg-white border rounded-xl shadow-sm text-center space-y-1">
                     <Flag size={16} className="mx-auto text-blue-500" />
                     <p className="text-[9px] font-bold text-slate-400 uppercase">Civil Status</p>
                     <p className="text-sm font-bold text-slate-900">{formData.civilStatus}</p>
                  </div>
               </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
               <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-400">System Trace</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-500">Record Created</span>
                  <span className="text-slate-900">Jan 12, 2020</span>
               </div>
               <div className="flex items-center justify-between text-xs font-medium border-t pt-4">
                  <span className="text-slate-500">Last Registry Audit</span>
                  <span className="text-slate-900">{formData.lastUpdated}</span>
               </div>
               <Button variant="outline" className="w-full text-xs font-bold h-9 mt-2">
                  <History size={14} className="mr-2" /> View Change Log
               </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Main Data Forms */}
        <div className="lg:col-span-2 space-y-8">
          {/* Basic Section */}
          <Card className="border-slate-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50 border-b py-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary text-white flex items-center justify-center">
                  <User size={16} />
                </div>
                <div>
                  <CardTitle className="text-base font-bold">Personal Identification</CardTitle>
                  <CardDescription className="text-[10px] uppercase font-bold tracking-tighter">Section 01: Core Identity Details</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-slate-500">Title</Label>
                  <Input 
                    name="title"
                    value={formData.title || ''} 
                    onChange={handleInputChange}
                    placeholder="e.g. Atty., Engr., Dr." 
                    className="h-10" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-slate-500">Sex</Label>
                  <Select 
                    value={formData.sex}
                    onValueChange={(val) => handleSelectChange('sex', val)}
                  >
                    <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-slate-500">Birth Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input 
                      name="birthDate"
                      type="date" 
                      value={formData.birthDate} 
                      onChange={handleInputChange}
                      className="pl-10 h-10" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-slate-500">Birth Place</Label>
                  <Input 
                    name="birthPlace"
                    value={formData.birthPlace} 
                    onChange={handleInputChange}
                    className="h-10" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-slate-500">Religion</Label>
                  <Input 
                    name="religion"
                    value={formData.religion} 
                    onChange={handleInputChange}
                    className="h-10" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-slate-500">Nationality</Label>
                  <Input 
                    name="nationality"
                    value={formData.nationality} 
                    onChange={handleInputChange}
                    className="h-10" 
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Section */}
          <Card className="border-slate-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50 border-b py-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary text-white flex items-center justify-center">
                  <Phone size={16} />
                </div>
                <div>
                  <CardTitle className="text-base font-bold">Contact Registry</CardTitle>
                  <CardDescription className="text-[10px] uppercase font-bold tracking-tighter">Section 02: Communication & Residency</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-slate-500">Mobile Number</Label>
                  <Input 
                    name="mobileNumber"
                    value={formData.mobileNumber} 
                    onChange={handleInputChange}
                    className="h-10" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-slate-500">Government Email</Label>
                  <Input 
                    name="governmentEmail"
                    value={formData.governmentEmail} 
                    onChange={handleInputChange}
                    className="h-10 font-medium text-primary" 
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label className="text-xs font-bold uppercase text-slate-500">Permanent Address (Line 1)</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input 
                      name="line1"
                      value={formData.permanentAddress.line1} 
                      onChange={handleAddressChange}
                      className="pl-10 h-10" 
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Global Form Actions */}
          <div className="flex items-center justify-between p-6 bg-primary/5 rounded-xl border border-primary/10">
             <div className="flex items-center gap-2 text-primary">
                <ShieldCheck size={18} />
                <span className="text-[10px] font-bold uppercase tracking-widest">End-to-End Encryption Enabled</span>
             </div>
             <div className="flex gap-3">
                <Button variant="outline" className="bg-white" onClick={() => setFormData(profile)}>Discard Changes</Button>
                <Button className="bg-primary px-8" onClick={handleSave} disabled={isSaving}>
                  {isSaving ? 'Synchronizing...' : <><Save size={16} className="mr-2" /> Save Profile</>}
                </Button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
