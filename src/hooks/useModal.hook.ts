import { usePostMessage } from 'hooks';
import { PostMessageService } from 'services';

const useModal = (service: PostMessageService) => {
  const { modal } = usePostMessage(service);
  const alert = (alert: Modal.AlertModalData) => {
    modal({
      modalType: 'alert',
      data: alert,
    });
  };
  return { alert };
};
export default useModal;
