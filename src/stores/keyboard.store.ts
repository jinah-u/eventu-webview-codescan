import { create } from 'zustand';

interface KeyboardState {
  height: number;
}

interface KeyboardAction {
  setHeight: (height: number) => void;
}

export const keyboardStore = create<KeyboardState & KeyboardAction>()(set => ({
  height: 0,
  setHeight: height => set({ height }),
}));
