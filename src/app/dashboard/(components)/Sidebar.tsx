"use client";

import { History, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useDashboardStore } from "@/store/dashboard.store";

const METHOD_COLORS: Record<string, string> = {
  GET: "text-emerald-400",
  POST: "text-amber-400",
  PUT: "text-blue-400",
  DELETE: "text-red-400",
  PATCH: "text-purple-400",
};

export default function Sidebar() {
  const { history, tabs, activeTabId, addTab, openHistoryItem } = useDashboardStore();

  const activeTab = tabs.find((t) => t.id === activeTabId);

  return (
    <aside className="bg-neutral-900 border-r border-neutral-800 flex flex-col h-full">
      {/* Workspace header */}
      <div className="p-4 flex flex-col gap-4">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center border border-neutral-700 shrink-0">
            <span className="text-white text-xs font-bold select-none">AC</span>
          </div>
          <div>
            <div className="text-white font-black uppercase text-[10px] tracking-widest">
              Main Workspace
            </div>
            <div className="text-neutral-500 text-[10px]">v1.2.0</div>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={addTab}
          className="w-full text-xs font-semibold bg-neutral-800 border-neutral-700 text-white cursor-pointer hover:bg-neutral-700 hover:text-white"
        >
          <Plus className="w-3.5 h-3.5" />
          New Request
        </Button>
      </div>

      {/* History nav in ScrollArea */}
      <ScrollArea className="flex-1 overflow-hidden">
        <nav className="py-2">
          {/* History header */}
          <div className="flex items-center gap-3 text-neutral-400 px-4 py-3 cursor-default">
            <History className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">History</span>
          </div>

          <div className="mt-1">
            {history.map((item) => {
              const isActive =
                activeTab?.name === item.name && activeTab?.method === item.method;
              return (
                <div
                  key={item.id}
                  onClick={() => openHistoryItem(item.id)}
                  className={`flex flex-col gap-0.5 px-4 py-2 cursor-pointer transition-colors ${
                    isActive
                      ? "bg-neutral-800/80 text-white border-l-2 border-white pl-[14px]"
                      : "text-neutral-400 hover:bg-neutral-800/30 hover:text-white border-l-2 border-transparent pl-[14px]"
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs">
                    <span
                      className={`text-[9px] font-bold w-10 shrink-0 ${
                        METHOD_COLORS[item.method] ?? "text-neutral-300"
                      }`}
                    >
                      {item.method}
                    </span>
                    <span className="truncate">{item.name}</span>
                  </div>
                  {item.url && (
                    <div className="text-[10px] text-neutral-500 truncate ml-13 flex items-center h-full">
                      {new URL(item.url || "https://local").pathname}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>
      </ScrollArea>
    </aside>
  );
}
