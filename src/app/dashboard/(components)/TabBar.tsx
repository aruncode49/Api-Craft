'use client';

import { Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { useDashboardStore } from '@/store/dashboard.store';
import { cn } from '@/lib/utils';

const METHOD_COLORS: Record<string, string> = {
  GET: 'text-emerald-400',
  POST: 'text-amber-400',
  PUT: 'text-blue-400',
  DELETE: 'text-red-400',
  PATCH: 'text-purple-400',
};

export default function TabBar() {
  const { tabs, activeTabId, setActiveTab, closeTab, addTab } = useDashboardStore();

  return (
    <div className="flex items-center bg-neutral-900 border-b border-neutral-800 h-10 shrink-0">
      <ScrollArea className="flex-1 overflow-hidden">
        <div className="flex items-end h-10 px-2 gap-1 min-w-max">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <div
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-2 px-3 h-8 rounded-t-lg min-w-[140px] max-w-[200px] cursor-pointer group transition-colors outline-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 select-none',
                  isActive
                    ? 'bg-black border border-neutral-800 border-b-0'
                    : 'hover:bg-neutral-800/50 border border-neutral-800/0 border-b-0',
                )}
              >
                <span
                  className={cn(
                    'text-[9px] font-bold shrink-0',
                    isActive ? (METHOD_COLORS[tab.method] ?? 'text-white') : 'text-neutral-500',
                  )}
                >
                  {tab.method}
                </span>
                <span
                  className={cn(
                    'text-xs truncate flex-1',
                    isActive ? 'text-neutral-200' : 'text-neutral-500',
                  )}
                >
                  {tab.name}
                </span>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeTab(tab.id);
                  }}
                  className={cn(
                    'ml-auto shrink-0 text-neutral-500 hover:text-neutral-300 hover:bg-transparent transition-opacity h-4 w-4 cursor-pointer',
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
                  )}
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
            );
          })}
        </div>
        <ScrollBar
          orientation="horizontal"
          className="data-[orientation=horizontal]:h-1.5 [&>div]:bg-neutral-700"
        />
      </ScrollArea>

      <Button
        variant="ghost"
        size="icon-sm"
        onClick={addTab}
        className="shrink-0 mx-1 text-neutral-500 hover:bg-neutral-800 hover:text-neutral-500 cursor-pointer"
      >
        <Plus className="w-4 h-4" />
      </Button>
    </div>
  );
}
