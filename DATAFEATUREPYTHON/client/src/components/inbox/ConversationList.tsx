import { MessageSquare, Mail, Mic, Check, CheckCheck, Clock } from 'lucide-react';
import { Conversation } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface ConversationListProps {
  conversations: Conversation[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function ConversationList({ conversations, selectedId, onSelect }: ConversationListProps) {
  return (
    <div className="flex flex-col h-full border-r bg-card/50">
      <div className="p-4 border-b flex items-center justify-between sticky top-0 bg-card/95 backdrop-blur z-10">
        <h2 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Inbox</h2>
        <Badge variant="secondary" className="text-xs">{conversations.length}</Badge>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {conversations.map((conv) => {
          const isSelected = selectedId === conv.id;
          const lastMsg = conv.messages[conv.messages.length - 1];
          
          return (
            <div
              key={conv.id}
              onClick={() => onSelect(conv.id)}
              className={cn(
                "p-3 rounded-lg cursor-pointer transition-all duration-200 border border-transparent group relative",
                isSelected 
                  ? "bg-accent text-accent-foreground border-primary/20 shadow-sm" 
                  : "hover:bg-accent/50 hover:border-border"
              )}
            >
              <div className="flex justify-between items-start mb-1">
                <div className="flex items-center gap-2">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    conv.status === 'active' ? "bg-green-500" : "bg-yellow-500"
                  )} />
                  <span className="font-medium text-sm truncate max-w-[120px]">{conv.user.name}</span>
                </div>
                <span className="text-xs text-muted-foreground font-mono">{conv.lastMessageAt}</span>
              </div>
              
              <div className="flex items-start gap-2">
                <div className="mt-0.5 shrink-0 text-muted-foreground">
                  {conv.channel === 'WhatsApp' && <MessageSquare className="w-3.5 h-3.5" />}
                  {conv.channel === 'Email' && <Mail className="w-3.5 h-3.5" />}
                  {conv.channel === 'Voice' && <Mic className="w-3.5 h-3.5" />}
                </div>
                <p className={cn(
                  "text-xs line-clamp-2 leading-relaxed",
                  isSelected ? "text-accent-foreground/90" : "text-muted-foreground"
                )}>
                  {lastMsg?.content}
                </p>
              </div>

              <div className="mt-2 flex items-center gap-2">
                <Badge variant="outline" className={cn(
                  "text-[10px] px-1.5 py-0 h-5 border-primary/20",
                  isSelected ? "bg-background/50" : "bg-accent/20"
                )}>
                  {conv.user.preferredLanguage}
                </Badge>
                {conv.aiAnalysis.intent && (
                  <Badge variant="outline" className={cn(
                    "text-[10px] px-1.5 py-0 h-5 border-purple-500/20 text-purple-500",
                    isSelected ? "bg-purple-500/10" : "bg-purple-500/5"
                  )}>
                    {conv.aiAnalysis.intent}
                  </Badge>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
