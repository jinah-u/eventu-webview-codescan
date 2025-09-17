import { create } from 'zustand';

type LoadStatus = 'loading' | 'succeed' | 'failed';

interface StoreState {
  scriptStatus: LoadStatus;
}

interface StoreAction {
  setScriptStatus: (status: LoadStatus) => void;
}

export const useAdpopcornStore = create<StoreState & StoreAction>(set => ({
  scriptStatus: 'loading',
  setScriptStatus: status => set({ scriptStatus: status }),
}));
