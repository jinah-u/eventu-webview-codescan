import { eventUColor } from 'constants/colors';
import { useModal } from 'hooks';
import { PostMessageService } from 'services';

const useDetailModal = (service: PostMessageService) => {
  const { openAlert, openEvent } = useModal(service);

  const openModalEventLink = async (url: string) => {
    if (service.isWebView) {
      const result = await openEvent({
        title: [{ content: '이벤트U는 이벤트 중개 앱이에요', fontSize: 18, fontWeight: 700 }],
        description: [
          {
            content:
              '이벤트U는 이벤트 사이트를 연결해주는 앱으로서 연결된 사이트를 통해 이벤트 참여 시, 필요한 개인정보 입력으로 발생되는 모든 책임은 본인에게 있습니다. 이벤트 참여 시 이 점을 유의해주시기 바랍니다.',
            color: eventUColor.black80,
            fontSize: 12,
            fontWeight: 400,
          },
          {
            content:
              '이벤트U는 앱 상으로 사용자의 주민등록번호, 계좌번호, 계좌 비밀번호, 보안카드 등의 정보를 요구하지 않습니다.',
            color: eventUColor.red50,
            fontSize: 12,
            fontWeight: 400,
          },
          {
            content: '이벤트 페이지로 이동할게요',
            color: eventUColor.black40,
            fontSize: 12,
            fontWeight: 400,
          },
        ],
        url,
      });
      console.log(result);
    } else {
      window.alert('이벤트U는 이벤트 중개 앱이에요');
      window.open(url);
    }
  };

  const openAlertNotFound = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '이벤트를 찾을 수 없었어요' }],
        description: [],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('이벤트를 찾을 수 없었어요');
      return true;
    }
  };

  return {
    openModalEventLink,
    openAlertNotFound,
  };
};
export default useDetailModal;
