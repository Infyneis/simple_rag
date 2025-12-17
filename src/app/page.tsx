"use client";

import { useState } from "react";
import { ChatInterface } from "@/components/chat-interface";
import { DocumentUpload } from "@/components/document-upload";
import { DocumentList } from "@/components/document-list";

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleUploadComplete = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <main className="h-screen flex flex-col">
      <header className="border-b px-6 py-4">
        <h1 className="text-2xl font-bold">Simple RAG</h1>
        <p className="text-sm text-muted-foreground">
          Upload documents and ask questions using local AI
        </p>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-80 border-r p-4 flex flex-col gap-4 overflow-y-auto">
          <DocumentUpload onUploadComplete={handleUploadComplete} />
          <DocumentList refreshTrigger={refreshTrigger} />
        </aside>

        {/* Main chat area */}
        <div className="flex-1 p-4 overflow-hidden">
          <ChatInterface />
        </div>
      </div>
    </main>
  );
}
