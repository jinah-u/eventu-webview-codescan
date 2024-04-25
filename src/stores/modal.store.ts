import { create } from 'zustand';

interface ModalState {}
interface ModalAction {}

const modalStore = create<ModalState & ModalAction>()(set => ({}));
export default modalStore;
