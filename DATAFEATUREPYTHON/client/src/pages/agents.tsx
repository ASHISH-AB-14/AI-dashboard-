import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bot, Zap, BrainCircuit, Settings2, Power, Activity } from 'lucide-react';

export default function AgentsPage() {
  const agents = [
    {
      id: 'a1',
      name: 'Triage Bot Alpha',
      role: 'First Response & Classification',
      status: 'active',
      accuracy: '98%',
      tasks: '14.2k',
      description: 'Handles initial message intake, language detection, and intent classification.',
      capabilities: ['Language Detection', 'Intent Sorting', 'Spam Filtering']
    },
    {
      id: 'a2',
      name: 'HR Assistant Beta',
      role: 'Onboarding & Payroll',
      status: 'active',
      accuracy: '94%',
      tasks: '2.1k',
      description: 'Manages maid onboarding workflows, document verification, and salary queries.',
      capabilities: ['Document OCR', 'Salary Calculation', 'Policy Q&A']
    },
    {
      id: 'a3',
      name: 'Escalation Manager',
      role: 'Quality Assurance',
      status: 'idle',
      accuracy: '99%',
      tasks: '450',
      description: 'Monitors conversation sentiment and flags high-risk interactions to human agents.',
      capabilities: ['Sentiment Monitoring', 'Risk Scoring', 'Human Handoff']
    }
  ];

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 h-full overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">AI Agents Fleet</h1>
            <p className="text-muted-foreground">Manage and monitor your autonomous workforce.</p>
          </div>
          <Button className="gap-2">
            <Zap className="w-4 h-4" /> Deploy New Agent
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <Card key={agent.id} className="p-6 space-y-6 relative overflow-hidden border-primary/20">
              {agent.status === 'active' && (
                <div className="absolute top-0 right-0 p-4">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                </div>
              )}

              <div className="space-y-2">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{agent.name}</h3>
                  <p className="text-sm text-primary font-medium">{agent.role}</p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {agent.description}
              </p>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Accuracy</span>
                  <span className="font-mono font-bold">{agent.accuracy}</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full" 
                    style={{ width: agent.accuracy }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {agent.capabilities.map((cap) => (
                  <Badge key={cap} variant="secondary" className="text-xs font-normal bg-secondary/50">
                    {cap}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-border/50">
                <Button variant="outline" size="sm" className="flex-1 gap-2">
                  <Settings2 className="w-3.5 h-3.5" /> Configure
                </Button>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                  <Power className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
