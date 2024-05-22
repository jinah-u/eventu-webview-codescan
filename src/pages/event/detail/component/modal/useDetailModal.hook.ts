import { useModal } from 'hooks';
import { PostMessageService } from 'services';

const useDetailModal = (service: PostMessageService) => {
  const { openAlert } = useModal(service);

  const openAlertNotFound = async () => {
    if (!!window.ReactNativeWebView) {
      const result = await openAlert({
        title: [],
        description: [{ content: '이벤트를 찾을 수 없었어요' }],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('이벤트를 찾을 수 없었어요');
      return true;
    }
  };

  return {
    openAlertNotFound,
  };
};
export default useDetailModal;
