import { usePostMessage } from 'hooks';
import { PostMessageService } from 'services';

const useModal = (service: PostMessageService) => {
  const { modal } = usePostMessage(service);
  const alert = (alert: Modal.AlertModalData) => {
    return modal({ ...alert, modalType: 'alert' });
  };
  const confirm = (confirm: Modal.AlertModalData) => {
    return modal({ ...confirm, modalType: 'confirm' });
  };
  const select = (select: Modal.SelectModalData) => {
    return modal({ ...select, modalType: 'select' });
  };
  return { alert, confirm, select };
};
export default useModal;
