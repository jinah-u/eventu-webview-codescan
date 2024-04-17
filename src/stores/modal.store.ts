import {create} from 'zustand'
import {devtools, persist} from 'zustand/middleware'

interface ModalAction {
	openModal: (modal: Message.ModalEvent) => void
	closeModal: (index: number) => void
	closeAllModal: () => void
}
interface ModalState {
	isOpen: boolean
	modalList: Modal.ModalData[]
}
const modalStore = create<ModalState & ModalAction>()(
	devtools(
		persist(
			(set) => ({
				isOpen: false,
				modalList: [],
				openModal: (modal) => set((state) => ({isOpen: true, modalList: [...state.modalList, modal.data]})),
				closeModal: (index) => set((state) => ({modalList: state.modalList.filter((_, i) => i !== index)})),
				closeAllModal: () => set({isOpen: false, modalList: []}),
			}),
			{name: 'modal'},
		),
	),
)
export default modalStore
