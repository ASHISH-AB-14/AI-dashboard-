import { Bot, Sparkles, BrainCircuit, ArrowRight, Languages, ThumbsUp, ThumbsDown, RotateCw } from 'lucide-react';
import { Conversation } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

interface AIPanelProps {
  conversation: Conversation;
}

export function AIPanel({ conversation }: AIPanelProps) {
  const { aiAnalysis } = conversation;

  return (
    <div className="h-full border-l bg-sidebar/30 p-4 flex flex-col gap-6 overflow-y-auto">
      <div className="flex items-center gap-2 text-primary mb-2">
        <Bot className="w-5 h-5" />
        <h2 className="font-bold text-sm uppercase tracking-wider">Command Centre Intelligence</h2>
      </div>

      {/* Analysis Card */}
      <Card className="p-4 bg-card/50 backdrop-blur border-border/50 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-purple-500" />
            Context Analysis
          </h3>
          <span className="text-xs font-mono text-green-500">{Math.round(aiAnalysis.confidence * 100)}% Conf.</span>
        </div>
        
        <div className="space-y-3">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Intent Detected</span>
            </div>
            <div className="bg-purple-500/10 text-purple-500 border border-purple-500/20 px-3 py-2 rounded-md text-sm font-medium">
              {aiAnalysis.intent}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <span className="text-xs text-muted-foreground">Sentiment</span>
              <div className="flex items-center gap-2 px-2 py-1.5 rounded bg-muted/50 text-sm">
                {aiAnalysis.sentiment === 'Positive' && <span className="text-green-500">●</span>}
                {aiAnalysis.sentiment === 'Neutral' && <span className="text-yellow-500">●</span>}
                {aiAnalysis.sentiment === 'Negative' && <span className="text-red-500">●</span>}
                {aiAnalysis.sentiment}
              </div>
            </div>
            <div className="space-y-1.5">
              <span className="text-xs text-muted-foreground">Language</span>
              <div className="flex items-center gap-2 px-2 py-1.5 rounded bg-muted/50 text-sm">
                <Languages className="w-3.5 h-3.5 text-muted-foreground" />
                {conversation.user.preferredLanguage}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Suggested Reply */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            AI Suggested Reply
          </h3>
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <RotateCw className="w-3 h-3" />
          </Button>
        </div>
        
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-purple-600/20 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative bg-card p-4 rounded-lg border border-border/50 shadow-lg">
            <p className="text-sm leading-relaxed text-foreground/90">
              {aiAnalysis.suggestedReply}
            </p>
            <div className="mt-4 flex gap-2">
              <Button size="sm" className="w-full bg-primary/10 text-primary hover:bg-primary/20 border-transparent shadow-none">
                Insert & Send <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center gap-2 pt-1">
          <Button variant="outline" size="sm" className="h-7 text-xs gap-1 opacity-50 hover:opacity-100">
            <ThumbsUp className="w-3 h-3" /> Helpful
          </Button>
          <Button variant="outline" size="sm" className="h-7 text-xs gap-1 opacity-50 hover:opacity-100">
            <ThumbsDown className="w-3 h-3" /> Edit
          </Button>
        </div>
      </div>

      <Separator className="bg-border/50" />

      {/* Quick Actions */}
      <div className="space-y-3">
        <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Workflow Actions</h3>
        <div className="grid grid-cols-1 gap-2">
          <Button variant="outline" className="justify-start text-xs h-9 font-normal">
            Trigger Onboarding Flow
          </Button>
          <Button variant="outline" className="justify-start text-xs h-9 font-normal">
            Schedule Salary Reminder
          </Button>
          <Button variant="outline" className="justify-start text-xs h-9 font-normal text-red-500 hover:text-red-600 hover:bg-red-500/5 border-red-200 dark:border-red-900">
            Escalate to Human Agent
          </Button>
        </div>
      </div>
    </div>
  );
}
