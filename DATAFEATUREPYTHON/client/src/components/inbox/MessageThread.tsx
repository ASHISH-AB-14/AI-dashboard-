import { Send, Mic, Paperclip, MoreVertical, Smile, Bot, User as UserIcon, Shield } from 'lucide-react';
import { Conversation, Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';

interface MessageThreadProps {
  conversation: Conversation;
}

function MessageBubble({ message, isLast }: { message: Message; isLast: boolean }) {
  const isUser = message.sender === 'user';
  const isSystem = message.sender === 'system';
  
  if (isSystem) {
    return (
      <div className="flex justify-center my-4">
        <span className="text-xs text-muted-foreground bg-muted/50 px-3 py-1 rounded-full border border-border/50">
          {message.content}
        </span>
      </div>
    );
  }

  return (
    <div className={cn(
      "flex gap-3 max-w-[85%]",
      isUser ? "mr-auto" : "ml-auto flex-row-reverse"
    )}>
      <Avatar className="w-8 h-8 mt-1 shrink-0">
        {isUser ? (
          <AvatarFallback className="bg-blue-500/10 text-blue-500 text-xs">
            <UserIcon className="w-4 h-4" />
          </AvatarFallback>
        ) : (
          <AvatarFallback className="bg-primary/10 text-primary text-xs">
            <Bot className="w-4 h-4" />
          </AvatarFallback>
        )}
      </Avatar>
      
      <div className="space-y-1">
        <div className={cn(
          "p-3 rounded-2xl text-sm leading-relaxed shadow-sm relative group",
          isUser 
            ? "bg-card border border-border rounded-tl-none" 
            : "bg-primary text-primary-foreground rounded-tr-none"
        )}>
          {message.type === 'audio' ? (
            <div className="flex items-center gap-2 min-w-[200px]">
              <div className="w-8 h-8 rounded-full bg-background/20 flex items-center justify-center">
                <Mic className="w-4 h-4" />
              </div>
              <div className="flex-1 h-8 flex items-center gap-0.5">
                {[...Array(12)].map((_, i) => (
                  <div 
                    key={i} 
                    className="w-1 bg-current rounded-full opacity-60"
                    style={{ height: `${Math.max(30, Math.random() * 100)}%` }}
                  />
                ))}
              </div>
              <span className="text-[10px] opacity-70">0:15</span>
            </div>
          ) : (
            <p>{message.content}</p>
          )}
          
          {message.translation && (
             <div className="mt-2 pt-2 border-t border-border/10 text-xs opacity-80 italic">
               Translation: {message.translation}
             </div>
          )}
        </div>
        
        <div className={cn(
          "text-[10px] text-muted-foreground flex items-center gap-1",
          !isUser && "justify-end"
        )}>
          {message.timestamp}
          {!isUser && <span className="ml-1">• Automated via AI</span>}
        </div>
      </div>
    </div>
  );
}

export function MessageThread({ conversation }: MessageThreadProps) {
  return (
    <div className="flex flex-col h-full bg-background/50 relative">
      {/* Header */}
      <div className="h-16 border-b px-6 flex items-center justify-between bg-background/95 backdrop-blur z-10">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>{conversation.user.avatar}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold text-sm">{conversation.user.name}</h3>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>{conversation.user.role}</span>
              <span>•</span>
              <span>{conversation.user.phone}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Shield className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreVertical className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 px-6 py-4">
        <div className="space-y-6 pb-4">
          {conversation.messages.map((msg, idx) => (
            <MessageBubble 
              key={msg.id} 
              message={msg} 
              isLast={idx === conversation.messages.length - 1} 
            />
          ))}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 border-t bg-background/95 backdrop-blur">
        <div className="relative">
          <Textarea 
            placeholder="Type a message or use AI suggestions..." 
            className="min-h-[100px] pl-4 pr-12 pt-4 pb-12 resize-none rounded-xl bg-muted/30 border-muted focus:bg-background transition-colors"
          />
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-muted">
              <Paperclip className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-muted">
              <Smile className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-muted">
              <Mic className="w-4 h-4" />
            </Button>
          </div>
          <div className="absolute bottom-3 right-3">
            <Button size="sm" className="gap-2 rounded-lg">
              Send <Send className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
