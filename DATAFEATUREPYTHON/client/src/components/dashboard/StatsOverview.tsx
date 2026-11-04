import { Card } from '@/components/ui/card';
import { 
  Activity, 
  MessageSquareText, 
  Clock, 
  Zap,
  TrendingUp
} from 'lucide-react';

export function StatsOverview() {
  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      <Card className="p-4 bg-sidebar/50 border-sidebar-border backdrop-blur relative overflow-hidden group">
        <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
          <MessageSquareText className="w-16 h-16" />
        </div>
        <div className="space-y-1 relative">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Active Chats</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold">124</h3>
            <span className="text-xs text-green-500 flex items-center">
              <TrendingUp className="w-3 h-3 mr-0.5" /> +12%
            </span>
          </div>
        </div>
      </Card>
      
      <Card className="p-4 bg-sidebar/50 border-sidebar-border backdrop-blur relative overflow-hidden group">
        <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
          <Zap className="w-16 h-16" />
        </div>
        <div className="space-y-1 relative">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">AI Automation</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold">87%</h3>
            <span className="text-xs text-green-500 flex items-center">
              <TrendingUp className="w-3 h-3 mr-0.5" /> +2.4%
            </span>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-sidebar/50 border-sidebar-border backdrop-blur relative overflow-hidden group">
        <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
          <Clock className="w-16 h-16" />
        </div>
        <div className="space-y-1 relative">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Avg Response</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold">1.2s</h3>
            <span className="text-xs text-green-500 flex items-center">
              <TrendingUp className="w-3 h-3 mr-0.5" /> -0.4s
            </span>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-sidebar/50 border-sidebar-border backdrop-blur relative overflow-hidden group">
        <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
          <Activity className="w-16 h-16" />
        </div>
        <div className="space-y-1 relative">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">System Health</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-green-500">99.9%</h3>
            <span className="text-xs text-muted-foreground">Uptime</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
