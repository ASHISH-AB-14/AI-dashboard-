import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Users, UserPlus, FileText, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function WorkforcePage() {
  return (
    <DashboardLayout>
      <div className="p-6 h-full flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <Users className="w-8 h-8 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold">Workforce Management</h1>
        <p className="text-muted-foreground max-w-md">
          This module is under construction. It will handle maid profiles, verification status, and deployment tracking.
        </p>
        <div className="flex gap-4 pt-4">
          <Button variant="outline" className="gap-2">
            <UserPlus className="w-4 h-4" /> Add Profile
          </Button>
          <Button variant="outline" className="gap-2">
            <ShieldCheck className="w-4 h-4" /> Verify Docs
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
