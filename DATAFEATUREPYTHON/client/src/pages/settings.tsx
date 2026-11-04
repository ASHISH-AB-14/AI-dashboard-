import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Settings, Bell, Lock, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">System Settings</h1>
          <p className="text-muted-foreground">Configure global preferences for the Command Centre.</p>
        </div>

        <div className="grid gap-6">
          <Card className="p-6 space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Language & Localization</h3>
                <p className="text-sm text-muted-foreground">Manage supported languages for auto-translation.</p>
              </div>
            </div>
            <div className="space-y-4 pl-14">
              <div className="flex items-center justify-between">
                <Label htmlFor="auto-translate">Auto-translate incoming messages</Label>
                <Switch id="auto-translate" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="hindi-support">Hindi Support (Devanagari)</Label>
                <Switch id="hindi-support" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="kannada-support">Kannada Support</Label>
                <Switch id="kannada-support" defaultChecked />
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Bell className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Notifications & Alerts</h3>
                <p className="text-sm text-muted-foreground">Configure when admins should be notified.</p>
              </div>
            </div>
            <div className="space-y-4 pl-14">
              <div className="flex items-center justify-between">
                <Label htmlFor="sentiment-alert">Alert on Negative Sentiment</Label>
                <Switch id="sentiment-alert" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="unresolved-alert">Alert on Unresolved {'>'} 24h</Label>
                <Switch id="unresolved-alert" defaultChecked />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
