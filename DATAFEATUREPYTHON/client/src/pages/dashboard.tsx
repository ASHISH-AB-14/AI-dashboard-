import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ConversationList } from '@/components/inbox/ConversationList';
import { MessageThread } from '@/components/inbox/MessageThread';
import { AIPanel } from '@/components/inbox/AIPanel';
import { StatsOverview } from '@/components/dashboard/StatsOverview';
import { mockConversations } from '@/lib/mockData';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";

export default function Dashboard() {
  const [selectedId, setSelectedId] = useState<string>(mockConversations[0].id);
  
  const selectedConversation = mockConversations.find(c => c.id === selectedId) || mockConversations[0];

  return (
    <DashboardLayout>
      <div className="h-full flex flex-col p-4 gap-4">
        <StatsOverview />
        
        <div className="flex-1 min-h-0 border rounded-lg shadow-sm bg-background/50 overflow-hidden">
          <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={25} minSize={20} maxSize={30}>
              <ConversationList 
                conversations={mockConversations}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </ResizablePanel>
            
            <ResizableHandle />
            
            <ResizablePanel defaultSize={50} minSize={30}>
              <MessageThread conversation={selectedConversation} />
            </ResizablePanel>
            
            <ResizableHandle />
            
            <ResizablePanel defaultSize={25} minSize={20} maxSize={35}>
              <AIPanel conversation={selectedConversation} />
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </div>
    </DashboardLayout>
  );
}
