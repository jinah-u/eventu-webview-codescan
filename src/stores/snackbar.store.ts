import { ReactNode } from 'react';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface SnackbarAction {
  openToSnackbar: (message: ReactNode) => void;
  onClose: () => void;
}
interface SnackbarState {
  open: boolean;
  message: ReactNode;
  action?: ReactNode;
}

const snackbarStore = create<SnackbarState & SnackbarAction>()(
  devtools(set => ({
    open: false,
    message: '',
    action: null as ReactNode,
    openToSnackbar: (message: ReactNode) => set({ open: true, message }),
    onClose: () => set({ open: false }),
  })),
);

export default snackbarStore;
