import { useModal } from 'hooks';
import { PostMessageService } from 'services';

const useEventReportModal = (service: PostMessageService) => {
  const { openConfirm, openAlert } = useModal(service);

  const openConfirmSubmit = async () => {
    if (service.isWebView) {
      const result = await openConfirm({
        title: [{ content: '해당 사용자를 신고하시겠어요?' }],
        description: [],
        btns: [
          { title: '취소', btnType: 'primaryOutline' },
          { title: '확인', btnType: 'primaryFilled' },
        ],
      });
      return result === 'pressConfirm';
    } else {
      return window.confirm('해당 사용자를 신고하시겠어요?');
    }
  };

  const openAlertComplete = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '신고 접수가 완료되었어요.' }],
        description: [],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });
      return result === 'pressConfirm';
    } else {
      window.alert('신고 접수가 완료되었어요.');
      return true;
    }
  };

  const openAlertError = async (message: string) => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: message }],
        description: [],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });
      return result === 'pressConfirm';
    } else {
      window.alert(message);
      return true;
    }
  };

  return {
    openConfirmSubmit,
    openAlertComplete,
    openAlertError,
  };
};
export default useEventReportModal;
