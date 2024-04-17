declare module Modal {
	type ModalType =
		| 'alert'
		| 'confirm'
		| 'event'
		| 'exit'
		| 'calender'
		| 'point'
		| 'lucky-prize'
		| 'notification'
		| 'select'
	type ModalData = DefaultModalData | AlertModalData | ConfirmModalData
	interface ModalBtn {
		type: Button.EventUButtonType
		text: string
		btnAction: () => void
	}
	interface DefaultModalData {
		isResolved: boolean
		title?: string
		mainImg?: string
		description?: string[]
	}
	interface AlertModalData extends DefaultModalData {
		btn?: ModalBtn
	}
	interface ConfirmModalData extends DefaultModalData {
		cancelBtn?: ModalBtn
		confirmBtn?: ModalBtn
	}
}
