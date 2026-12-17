import { create } from "zustand";

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

export type RequestParam = {
  id: string;
  enabled: boolean;
  key: string;
  value: string;
};

export type RequestTab = {
  id: string;
  method: HttpMethod;
  name: string;
  url: string;
  params: RequestParam[];
  activeSection: "Params" | "Headers" | "Body" | "Auth" | "Settings";
};

export type HistoryItem = {
  id: string;
  method: HttpMethod;
  name: string;
  url?: string;
};

export type ResponseData = {
  status: string;
  statusCode: number;
  time: string;
  size: string;
  body: string;
  activeSection: "Response Body" | "Headers" | "Tests";
};

type DashboardState = {
  tabs: RequestTab[];
  activeTabId: string;
  history: HistoryItem[];
  response: ResponseData | null;
  isSending: boolean;

  setActiveTab: (id: string) => void;
  closeTab: (id: string) => void;
  addTab: () => void;
  updateTab: (id: string, updates: Partial<RequestTab>) => void;
  addParam: (tabId: string) => void;
  updateParam: (tabId: string, paramId: string, updates: Partial<RequestParam>) => void;
  removeParam: (tabId: string, paramId: string) => void;
  setResponseSection: (section: ResponseData["activeSection"]) => void;
  openHistoryItem: (itemId: string) => void;
  setSending: (val: boolean) => void;
};

const defaultTabs: RequestTab[] = [
  {
    id: "tab-1",
    method: "POST",
    name: "Login User",
    url: "https://api.craft.com/v1/auth/login",
    activeSection: "Params",
    params: [
      { id: "p1", enabled: true, key: "grant_type", value: "password" },
      { id: "p2", enabled: true, key: "scope", value: "read write" },
    ],
  },
  {
    id: "tab-2",
    method: "GET",
    name: "Get Profile",
    url: "https://api.craft.com/v1/users/profile",
    activeSection: "Params",
    params: [],
  },
];

const defaultHistory: HistoryItem[] = [
  { id: "hist-1", method: "GET", name: "Get Profile", url: "https://api.craft.com/v1/users/profile" },
  { id: "hist-2", method: "POST", name: "Login User", url: "https://api.craft.com/v1/auth/login" },
];

const defaultResponse: ResponseData = {
  status: "200 OK",
  statusCode: 200,
  time: "124 ms",
  size: "1.2 KB",
  activeSection: "Response Body",
  body: JSON.stringify(
    {
      status: "success",
      data: {
        access_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        expires_in: 3600,
        user: {
          id: 1024,
          email: "dev@apicraft.io",
          role: "admin",
        },
      },
    },
    null,
    2
  ),
};

export const useDashboardStore = create<DashboardState>((set, get) => ({
  tabs: defaultTabs,
  activeTabId: "tab-1",
  history: defaultHistory,
  response: defaultResponse,
  isSending: false,

  setActiveTab: (id) => set({ activeTabId: id }),

  closeTab: (id) => {
    const { tabs, activeTabId } = get();
    const filtered = tabs.filter((t) => t.id !== id);
    let newActiveId = activeTabId;
    if (activeTabId === id) {
      const idx = tabs.findIndex((t) => t.id === id);
      newActiveId = filtered[Math.max(0, idx - 1)]?.id ?? "";
    }
    set({ tabs: filtered, activeTabId: newActiveId });
  },

  addTab: () => {
    const newTab: RequestTab = {
      id: `tab-${Date.now()}`,
      method: "GET",
      name: "New Request",
      url: "",
      activeSection: "Params",
      params: [],
    };
    
    // Add to History
    const newHistoryItem: HistoryItem = {
      id: `hist-${Date.now()}`,
      method: newTab.method,
      name: newTab.name,
      url: newTab.url,
    };

    set((s) => ({
      tabs: [...s.tabs, newTab],
      activeTabId: newTab.id,
      history: [newHistoryItem, ...s.history],
    }));
  },

  updateTab: (id, updates) =>
    set((s) => ({
      tabs: s.tabs.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    })),

  addParam: (tabId) => {
    const newParam: RequestParam = { id: `p-${Date.now()}`, enabled: true, key: "", value: "" };
    set((s) => ({
      tabs: s.tabs.map((t) =>
        t.id === tabId ? { ...t, params: [...t.params, newParam] } : t
      ),
    }));
  },

  updateParam: (tabId, paramId, updates) =>
    set((s) => ({
      tabs: s.tabs.map((t) =>
        t.id === tabId
          ? {
              ...t,
              params: t.params.map((p) =>
                p.id === paramId ? { ...p, ...updates } : p
              ),
            }
          : t
      ),
    })),

  removeParam: (tabId, paramId) =>
    set((s) => ({
      tabs: s.tabs.map((t) =>
        t.id === tabId
          ? { ...t, params: t.params.filter((p) => p.id !== paramId) }
          : t
      ),
    })),

  setResponseSection: (section) =>
    set((s) => ({
      response: s.response ? { ...s.response, activeSection: section } : null,
    })),

  openHistoryItem: (itemId) => {
    const { history, tabs } = get();
    const item = history.find((i) => i.id === itemId);
    if (!item) return;

    const existing = tabs.find(
      (t) => t.name === item.name && t.method === item.method
    );
    if (existing) {
      set({ activeTabId: existing.id });
    } else {
      const newTab: RequestTab = {
        id: `tab-${Date.now()}`,
        method: item.method,
        name: item.name,
        url: item.url || "",
        activeSection: "Params",
        params: [],
      };
      set((s) => ({ tabs: [...s.tabs, newTab], activeTabId: newTab.id }));
    }
  },

  setSending: (val) => set({ isSending: val }),
}));
