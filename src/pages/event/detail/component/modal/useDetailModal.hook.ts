import { useModal } from 'hooks';
import { PostMessageService } from 'services';

const useDetailModal = (service: PostMessageService) => {
  const { openAlert } = useModal(service);

  const openAlertNotFound = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '이벤트가 존재하지 않습니다' }],
        description: [],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('이벤트가 존재하지 않습니다');
      return true;
    }
  };

  return {
    openAlertNotFound,
  };
};
export default useDetailModal;
