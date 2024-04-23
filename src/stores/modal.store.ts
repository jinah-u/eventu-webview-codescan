import { create } from 'zustand';

interface ModalState {
  complete: boolean;
  modalAction: Modal.ModalAction;
}
interface ModalAction {
  setComplete: (complete: boolean) => void;
  setModalAction: (action: Modal.ModalAction) => void;
}

const modalStore = create<ModalState & ModalAction>()(set => ({
  complete: false,
  modalAction: 'pressConfirm',
  resolve: () => {},
  reject: () => {},
  setComplete: (complete: boolean) => set({ complete }),
  setModalAction: (modalAction: Modal.ModalAction) => set({ modalAction }),
}));
export default modalStore;
