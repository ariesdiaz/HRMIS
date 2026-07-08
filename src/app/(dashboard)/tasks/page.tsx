
"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/ui-custom/page-header";
import { TaskService } from "@/services/task.service";
import { Task } from "@/types/workflow.types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Inbox, 
  Search, 
  Filter, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  MoreVertical,
  ChevronRight,
  User,
  ArrowRight
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";
import { WorkflowService } from "@/services/workflow.service";

export default function TasksPage() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (user) {
        const data = await TaskService.getMyTasks(user.role);
        setTasks(data);
      }
      setIsLoading(false);
    };
    load();
  }, [user]);

  const stats = {
    pending: tasks.filter(t => t.status === 'Pending').length,
    overdue: tasks.filter(t => t.status === 'Overdue').length,
    completedToday: 0
  };

  return (
    <div className="space-y-8">
      <PageHeader 
        title="Task Command Center" 
        subtitle="Manage your personal approval queue and system assignments."
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-10 px-4 border-slate-200 shadow-sm">
              <Filter className="mr-2 h-4 w-4" /> Queue Filter
            </Button>
            <Button className="h-10 bg-primary px-6 shadow-lg shadow-primary/20">
              <CheckCircle2 className="mr-2 h-4 w-4" /> Batch Action
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Queue</p>
              <h3 className="text-3xl font-bold text-slate-900 font-headline mt-1">{stats.pending}</h3>
            </div>
            <div className="bg-primary/5 p-4 rounded-2xl text-primary">
              <Inbox size={24} />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-destructive">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Overdue Actions</p>
              <h3 className="text-3xl font-bold text-destructive font-headline mt-1">{stats.overdue}</h3>
            </div>
            <div className="bg-destructive/5 p-4 rounded-2xl text-destructive">
              <AlertCircle size={24} />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-success">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Completed Today</p>
              <h3 className="text-3xl font-bold text-success font-headline mt-1">{stats.completedToday}</h3>
            </div>
            <div className="bg-success/5 p-4 rounded-2xl text-success">
              <CheckCircle2 size={24} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white p-1 rounded-xl shadow-sm border overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 border-b">
           <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input placeholder="Search tasks by name or employee..." className="pl-10 h-10 border-slate-200" />
           </div>
        </div>

        <div className="divide-y">
          {isLoading ? (
            <div className="p-20 text-center text-slate-400">Loading task queue...</div>
          ) : tasks.length === 0 ? (
            <div className="p-20 text-center flex flex-col items-center">
               <Inbox size={48} className="text-slate-200 mb-4" />
               <h4 className="text-sm font-bold text-slate-900">Your queue is clear</h4>
               <p className="text-xs text-slate-500">No pending tasks assigned to your role.</p>
            </div>
          ) : (
            tasks.map(task => (
              <div key={task.id} className="p-6 hover:bg-slate-50/80 transition-colors group">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex items-start gap-4">
                     <div className={cn(
                       "h-10 w-10 rounded-xl flex items-center justify-center shrink-0 border shadow-sm",
                       task.status === 'Overdue' ? "bg-destructive text-white border-destructive" : "bg-white text-slate-400 border-slate-200"
                     )}>
                        <Clock size={20} />
                     </div>
                     <div>
                        <div className="flex items-center gap-3">
                           <h4 className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">{task.name}</h4>
                           <Badge variant="outline" className={cn("text-[9px] font-bold uppercase", WorkflowService.getStatusColor(task.status))}>
                              {task.status}
                           </Badge>
                           <span className={cn("text-[9px] font-bold uppercase tracking-widest", TaskService.getPriorityColor(task.priority))}>
                              {task.priority} Priority
                           </span>
                        </div>
                        <div className="mt-2 flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                           <span className="flex items-center gap-1.5"><User size={12} /> {task.employeeName || 'System Request'}</span>
                           <span className="text-slate-200">|</span>
                           <span>Module: {task.module}</span>
                           <span className="text-slate-200">|</span>
                           <span>Due: {task.dueDate}</span>
                        </div>
                     </div>
                  </div>
                  <div className="flex items-center gap-3">
                     <Button variant="outline" size="sm" className="h-9 px-4 text-xs font-bold border-slate-200">View Details</Button>
                     <Button className="h-9 px-6 text-xs font-bold bg-primary shadow-md shadow-primary/20">
                        Process Action <ArrowRight size={14} className="ml-2" />
                     </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        
        <div className="p-4 bg-slate-50/50 border-t flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
           <span>Showing {tasks.length} pending actions</span>
           <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="h-8 text-[10px]" disabled>Previous</Button>
              <Button variant="ghost" size="sm" className="h-8 text-[10px]" disabled>Next</Button>
           </div>
        </div>
      </div>
    </div>
  );
}
