import { PageHeader } from "@/components/dashboard/page-header";
import { ChatInterface } from "@/components/dashboard/chat-interface";
import { Card, CardContent } from "@/components/ui/card";

export default function ChatbotPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Chat Assistant"
        description="Interact with your data using natural language, powered by Google Gemini."
      />
      <div className="flex-1 overflow-hidden py-4">
        <Card className="h-full">
          <CardContent className="p-0 h-full">
            <ChatInterface />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
