'use client';

import dynamic from 'next/dynamic';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useDashboardStore } from '@/store/dashboard.store';
import { cn } from '@/lib/utils';

// Dynamically import to avoid SSR issues
const ReactJson = dynamic(() => import('@microlink/react-json-view'), { ssr: false });

function tryParseJson(raw: string): object | null {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export default function ResponsePanel() {
  const { response, setResponseSection } = useDashboardStore();

  if (!response) {
    return (
      <div className="flex-1 flex items-center justify-center text-neutral-600 text-sm">
        Send a request to see the response.
      </div>
    );
  }

  const parsed = tryParseJson(response.body);

  const statusColor =
    response.statusCode >= 200 && response.statusCode < 300
      ? 'text-emerald-400'
      : response.statusCode >= 400
        ? 'text-red-400'
        : 'text-amber-400';

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Tabs
        value={response.activeSection}
        onValueChange={(v) => setResponseSection(v as typeof response.activeSection)}
        className="flex flex-col h-full"
      >
        {/* Tab bar + meta */}
        <div className="flex items-center justify-between px-4 h-10 border-b border-neutral-800 bg-neutral-900/30 shrink-0">
          <TabsList className="bg-transparent rounded-none gap-0 h-10 p-0 border-none">
            {(['Response Body', 'Headers', 'Tests'] as const).map((section) => (
              <TabsTrigger
                key={section}
                value={section}
                className="text-xs h-10 px-2 rounded-none border-b-2 border-transparent data-[state=active]:border-b-white data-[state=active]:text-white text-neutral-500 hover:text-white data-[state=active]:bg-transparent transition-colors cursor-pointer focus:outline-none focus-visible:outline-none focus-visible:ring-0 shadow-none data-[state=active]:shadow-none"
              >
                {section}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {/* Response Body */}
        <TabsContent value="Response Body" className="flex-1 overflow-hidden m-0">
          <ScrollArea className="h-full w-full">
            <div className="bg-black p-4 min-h-full">
              {parsed ? (
                <ReactJson
                  src={parsed}
                  theme="monokai"
                  style={{
                    background: 'transparent',
                    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                    fontSize: '12px',
                    lineHeight: '1.6',
                  }}
                  displayDataTypes={false}
                  displayObjectSize={false}
                  enableClipboard={true}
                  collapsed={false}
                  iconStyle="circle"
                  indentWidth={2}
                  name={false}
                />
              ) : (
                <pre className="text-neutral-300 text-sm font-mono whitespace-pre-wrap">
                  {response.body}
                </pre>
              )}
            </div>
          </ScrollArea>
        </TabsContent>

        {/* Headers */}
        <TabsContent value="Headers" className="flex-1 overflow-hidden m-0">
          <ScrollArea className="h-full">
            <div className="bg-black p-4 space-y-3">
              {[
                ['Content-Type', 'application/json'],
                ['Cache-Control', 'no-cache'],
                ['X-Request-Id', 'a1b2c3d4-e5f6-7890'],
              ].map(([key, val]) => (
                <div key={key} className="flex gap-4 text-xs font-mono">
                  <span className="text-neutral-500 w-44 shrink-0">{key}</span>
                  <span className="text-neutral-300">{val}</span>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        {/* Tests */}
        <TabsContent value="Tests" className="flex-1 overflow-hidden m-0">
          <ScrollArea className="h-full">
            <div className="bg-black p-4">
              <p className="text-neutral-500 text-xs">No tests defined for this request.</p>
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}
