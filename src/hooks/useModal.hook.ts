import {PostMessageService} from 'services'

const useModal = (messageService: PostMessageService) => {
	const {isWebView, modal} = messageService
	const openModal = (modalType: Modal.ModalType, modalData: Modal.ModalData) => {
		if (isWebView) {
			modal({modalType, data: modalData})
		} else {
			console.log('webview가 아닌 환경에서 모달을 호출합니다.')
			alert(JSON.stringify(modalData))
		}
	}
	const receiveModalAction = (modalEvent: Message.ModalEvent) => {
		switch (modalEvent.modalType) {
			case 'alert':
			case 'confirm':
			case 'event':
			case 'exit':
			case 'calender':
			case 'point':
			case 'lucky-prize':
			case 'notification':
			case 'select':
			default:
		}
	}
	return {openModal}
}
export default useModal
