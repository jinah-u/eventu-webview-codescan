import { create } from 'zustand';

interface ModalState {
  complete: boolean;
  modalAction: Modal.ModalAction;
  resolve: (value: Modal.Response | PromiseLike<Modal.Response>) => void;
  reject: (reason?: any) => void;
}
interface ModalAction {
  setComplete: (complete: boolean) => void;
  setModalAction: (action: Modal.ModalAction) => void;
  setResolve: (resolve: (value: Modal.Response | PromiseLike<Modal.Response>) => void) => void;
  setReject: (reject: (reason?: any) => void) => void;
}

const modalStore = create<ModalState & ModalAction>()(set => ({
  complete: false,
  modalAction: 'pressConfirm',
  resolve: () => {},
  reject: () => {},
  setComplete: (complete: boolean) => set({ complete }),
  setModalAction: (modalAction: Modal.ModalAction) => set({ modalAction }),
  setResolve: resolve => set({ resolve }),
  setReject: (reject: (reason?: any) => void) => set({ reject }),
}));
export default modalStore;
