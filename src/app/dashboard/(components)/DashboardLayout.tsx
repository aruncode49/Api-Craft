"use client";

import { UserButton } from "@clerk/nextjs";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import Sidebar from "./Sidebar";
import TabBar from "./TabBar";
import RequestEditor from "./RequestEditor";
import ResponsePanel from "./ResponsePanel";

export default function DashboardLayout() {
  return (
    <div className="bg-black text-neutral-200 h-screen flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-black border-b border-neutral-800 flex justify-between items-center h-14 px-6 w-full shrink-0">
        <span className="text-lg font-bold tracking-tighter text-white">Api Craft</span>
        <UserButton />
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Fixed Sidebar */}
        <div className="w-60 shrink-0 border-r border-neutral-800 flex flex-col bg-neutral-900">
          <Sidebar />
        </div>

        {/* Main panel */}
        <main className="flex-1 flex flex-col bg-neutral-950 overflow-hidden min-w-0">
          <TabBar />

          {/* Vertical split: Request Editor | Response */}
          <ResizablePanelGroup orientation="vertical" className="flex-1 overflow-hidden">
            <ResizablePanel
              defaultSize={40}
              minSize={20}
              className="flex flex-col overflow-hidden min-h-0"
            >
              <RequestEditor />
            </ResizablePanel>

            <ResizableHandle withHandle className="border-neutral-800 bg-neutral-800" />

            <ResizablePanel
              defaultSize={60}
              minSize={20}
              className="flex flex-col overflow-hidden bg-black"
            >
              <ResponsePanel />
            </ResizablePanel>
          </ResizablePanelGroup>
        </main>
      </div>
    </div>
  );
}
