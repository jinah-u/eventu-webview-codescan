import { ReactNode } from 'react';
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface SnackbarAction {
  openToSnackbar: (message: string) => void;
  onClose: () => void;
}
interface SnackbarState extends SnackbarAction {
  open: boolean;
  message: string;
  action?: ReactNode;
}

const useSnackbarStore = create<SnackbarState>()(
  devtools(
    persist(
      set => ({
        open: false,
        message: '',
        action: null,
        openToSnackbar: (message: string) => set({ open: true, message }),
        onClose: () => set({ open: false }),
      }),
      { name: 'snackbar' },
    ),
  ),
);

export default useSnackbarStore;
