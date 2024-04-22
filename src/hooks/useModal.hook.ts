import { PostMessageService } from 'services/messageService';

// TODO: 모달 관련 custom hook, 모달을 호출할 때 사용한다. 모달을 열고 닫는 함수를 반환한다.
const useModal = (postMessageService: PostMessageService) => {
  const { isWebView, modal } = postMessageService;
  const openModal = (modalType: Modal.ModalType, modalData: Modal.ModalData) => {
    if (isWebView) {
      modal({ modalType, data: modalData });
    } else {
      console.log('webview가 아닌 환경에서 모달을 호출합니다.');
      alert(JSON.stringify(modalData));
    }
  };
  return { openModal };
};
export default useModal;
