import { create } from "zustand";

interface SessionState {
  accountId: string | null;
  accountType: "PF" | "PJ" | null;
  setSession: (accountId: string, accountType: "PF" | "PJ") => void;
  clearSession: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  accountId: null,
  accountType: null,
  setSession: (accountId, accountType) => set({ accountId, accountType }),
  clearSession: () => set({ accountId: null, accountType: null }),
}));
