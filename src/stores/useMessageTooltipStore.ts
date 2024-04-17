import {create} from 'zustand'
import {devtools, persist} from 'zustand/middleware'

export interface MessageTooltipAction {
	openToMessageTooltip: (message: string) => void
	close: () => void
}
export interface MessageTooltipState {
	active: boolean
	message: string
}
const useMessageTooltipStore = create<MessageTooltipState & MessageTooltipAction>()(
	devtools(
		persist(
			(set) => ({
				message: '',
				active: false,
				openToMessageTooltip: (message: string) => set({active: true, message}),
				close: () => set({active: false}),
			}),
			{name: 'message-tooltip'},
		),
	),
)
export default useMessageTooltipStore
