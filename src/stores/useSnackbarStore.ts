import { ReactNode } from 'react';
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface SnackbarAction {
  openToSnackbar: (message: ReactNode) => void;
  onClose: () => void;
}
interface SnackbarState {
  open: boolean;
  message: ReactNode;
  action?: ReactNode;
}

const useSnackbarStore = create<SnackbarState & SnackbarAction>()(
  devtools(
    persist(
      set => ({
        open: false,
        message: '',
        action: null,
        openToSnackbar: (message: ReactNode) => set({ open: true, message }),
        onClose: () => set({ open: false }),
      }),
      { name: 'snackbar' },
    ),
  ),
);

export default useSnackbarStore;
