'use client';

import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useDashboardStore, type HttpMethod } from '@/store/dashboard.store';
import { cn } from '@/lib/utils';

const HTTP_METHODS: HttpMethod[] = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];

const METHOD_COLORS: Record<string, string> = {
  GET: 'text-emerald-400 focus:text-emerald-400 data-[highlighted]:text-emerald-400',
  POST: 'text-amber-400 focus:text-amber-400 data-[highlighted]:text-amber-400',
  PUT: 'text-blue-400 focus:text-blue-400 data-[highlighted]:text-blue-400',
  DELETE: 'text-red-400 focus:text-red-400 data-[highlighted]:text-red-400',
  PATCH: 'text-purple-400 focus:text-purple-400 data-[highlighted]:text-purple-400',
};

export default function RequestEditor() {
  const {
    tabs,
    activeTabId,
    updateTab,
    addParam,
    updateParam,
    removeParam,
    setSending,
    isSending,
  } = useDashboardStore();

  const tab = tabs.find((t) => t.id === activeTabId);

  if (!tab) {
    return (
      <div className="flex-1 flex items-center justify-center text-neutral-600 text-sm p-8">
        No active tab — click &quot;New Request&quot; to get started.
      </div>
    );
  }

  const handleSend = async () => {
    setSending(true);
    await new Promise((r) => setTimeout(r, 800));
    setSending(false);
  };

  return (
    <div className="flex-1 flex flex-col p-4 space-y-4 min-h-0">
      {/* URL bar */}
      <div className="flex gap-2 shrink-0">
        {/* Method Select */}
        <Select
          value={tab.method}
          onValueChange={(val) => updateTab(tab.id, { method: val as HttpMethod })}
        >
          <SelectTrigger
            className={cn(
              'w-28 shrink-0 bg-neutral-900 border-neutral-800 font-bold text-xs focus:ring-0 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 cursor-pointer hover:bg-neutral-800',
              METHOD_COLORS[tab.method],
            )}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent
            position="popper"
            sideOffset={4}
            className="bg-neutral-900 border-neutral-800 ml-4"
          >
            {HTTP_METHODS.map((m) => (
              <SelectItem
                key={m}
                value={m}
                className={cn(
                  'text-xs font-bold cursor-pointer focus:bg-neutral-800 p-2',
                  METHOD_COLORS[m],
                )}
              >
                {m}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* URL Input */}
        <Input
          value={tab.url}
          onChange={(e) => updateTab(tab.id, { url: e.target.value })}
          placeholder="Enter request URL"
          className="flex-1 bg-neutral-900 border-neutral-800 text-neutral-200 text-xs placeholder-neutral-600 focus-visible:border-white focus-visible:ring-0 h-9"
        />

        {/* Send Button */}
        <Button
          onClick={handleSend}
          disabled={isSending}
          className="bg-emerald-400 hover:bg-emerald-600 text-black font-semibold px-6 h-9 shadow-none cursor-pointer"
        >
          {isSending ? 'Sending…' : 'Send'}
        </Button>
      </div>

      {/* Section Tabs */}
      <Tabs
        value={tab.activeSection}
        onValueChange={(v) =>
          updateTab(tab.id, {
            activeSection: v as typeof tab.activeSection,
          })
        }
        className="flex-1 flex flex-col min-h-0"
      >
        <TabsList className="bg-transparent rounded-none gap-0 h-10 p-0 border-none shrink-0">
          {(['Params', 'Headers', 'Body', 'Auth', 'Settings'] as const).map((s) => (
            <TabsTrigger
              key={s}
              value={s}
              className="text-xs h-10 px-2 rounded-none border-b-2 border-transparent data-[state=active]:border-b-white data-[state=active]:text-white text-neutral-500 hover:text-white data-[state=active]:bg-transparent transition-colors cursor-pointer focus:outline-none focus-visible:outline-none focus-visible:ring-0 shadow-none data-[state=active]:shadow-none"
            >
              {s}
              {s === 'Headers' && (
                <span className="text-[10px] bg-neutral-800 px-1 rounded ml-1">3</span>
              )}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Params tab */}
        <TabsContent value="Params" className="mt-3 flex-1 overflow-hidden min-h-0">
          <ScrollArea className="h-full">
            {tab.params.length === 0 ? (
              <div className="bg-neutral-900/50 border border-neutral-800/50 rounded-lg flex items-center justify-center h-full min-h-[120px]">
                <Button
                  onClick={() => addParam(tab.id)}
                  className="bg-transparent border-dashed border-neutral-700 text-neutral-400 hover:text-white hover:bg-neutral-800"
                >
                  + Add New
                </Button>
              </div>
            ) : (
              <div className="bg-neutral-900/50 border border-neutral-800/50 rounded-lg p-2 min-h-full">
                {tab.params.map((param, index) => (
                  <div key={param.id} className="flex gap-4 items-center px-2 py-1.5 group">
                    <Checkbox
                      checked={param.enabled}
                      onCheckedChange={(checked) =>
                        updateParam(tab.id, param.id, { enabled: !!checked })
                      }
                      className="w-3.5 h-3.5 shrink-0 border-neutral-700 data-[state=checked]:bg-white data-[state=checked]:border-white data-[state=checked]:text-black"
                    />
                    <Input
                      value={param.key}
                      onChange={(e) => {
                        const newValue = e.target.value;
                        updateParam(tab.id, param.id, { key: newValue });
                        if (index === tab.params.length - 1 && newValue !== '') {
                          addParam(tab.id);
                        }
                      }}
                      placeholder="Key"
                      className="flex-1 h-7 bg-neutral-800 border-neutral-700 text-white text-xs focus-visible:ring-0.5 focus-visible:ring-white focus-visible:border-white"
                    />
                    <Input
                      value={param.value}
                      onChange={(e) => updateParam(tab.id, param.id, { value: e.target.value })}
                      placeholder="Value"
                      className="flex-1 h-7 bg-neutral-800 border-neutral-700 text-white text-xs focus-visible:ring-0.5 focus-visible:ring-white focus-visible:border-white"
                    />
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => removeParam(tab.id, param.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-neutral-600 hover:bg-neutral-800 w-7 h-7 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-red-400" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </TabsContent>

        {/* Placeholder content for other sections */}
        {(['Headers', 'Body', 'Auth', 'Settings'] as const).map((s) => (
          <TabsContent key={s} value={s} className="mt-3 flex-1 overflow-y-auto min-h-0">
            <div className="bg-neutral-900/50 border border-neutral-800/50 rounded-lg p-4 h-full min-h-[120px] flex items-center justify-center">
              <span className="text-neutral-600 text-xs">{s} editor coming soon.</span>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
