
"use client";

import { SmartInsight } from '@/types/dashboard.types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  ArrowRight,
  TrendingUp,
  BrainCircuit
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface Props {
  insights: SmartInsight[];
}

export function SmartInsightsPanel({ insights }: Props) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'Critical': return <AlertTriangle className="text-destructive" />;
      case 'Warning': return <AlertTriangle className="text-orange-500" />;
      case 'Success': return <CheckCircle2 className="text-success" />;
      default: return <Info className="text-primary" />;
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case 'Critical': return 'border-l-destructive';
      case 'Warning': return 'border-l-orange-500';
      case 'Success': return 'border-l-success';
      default: return 'border-l-primary';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 px-2">
        <BrainCircuit size={18} className="text-primary" />
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-headline">Predictive HR Insights</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map(insight => (
          <Card key={insight.id} className={cn(
            "border-l-4 shadow-sm hover:shadow-md transition-all group",
            getBorderColor(insight.type)
          )}>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="h-10 w-10 bg-slate-50 rounded-xl flex items-center justify-center border shadow-sm">
                  {getIcon(insight.type)}
                </div>
                <Badge variant="outline" className="text-[8px] font-bold uppercase tracking-tighter border-slate-100 bg-slate-50">
                  {insight.module}
                </Badge>
              </div>
              
              <div>
                <h4 className="text-sm font-bold text-slate-900 leading-snug">{insight.title}</h4>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{insight.description}</p>
              </div>

              <div className="bg-slate-50 p-3 rounded-lg space-y-1">
                 <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Impact</p>
                 <p className="text-[10px] font-medium text-slate-600 italic">{insight.impact}</p>
              </div>

              <div className="pt-2">
                <Button variant="link" className="p-0 h-auto text-[10px] font-bold text-primary uppercase tracking-widest group-hover:gap-2 transition-all">
                  Take Action <ArrowRight size={12} className="ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
