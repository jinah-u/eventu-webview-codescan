import { eventUColor } from 'constants/colors';
import { useModal } from 'hooks';
import { PostMessageService } from 'services';

const useEventModal = (service: PostMessageService) => {
  const { openConfirm } = useModal(service);

  const openConfirmTempSave = async (eventApplyPlatform: string, eventHost: string) => {
    if (service.isWebView) {
      const result = await openConfirm({
        title: [
          { content: `${eventApplyPlatform} / ${eventHost}`, color: eventUColor.brand50 },
          { content: '임시 저장된 내용이 있어요\n이어서 등록하시겠어요?' },
        ],
        description: [
          { content: '* 새로 등록할 경우 저장 내역은 사라져요', color: eventUColor.red50 },
        ],
        btns: [
          { title: '새로 등록하기', btnType: 'primaryOutline' },
          { title: '이어서 등록하기', btnType: 'primaryFilled' },
        ],
      });

      return result;
    } else {
      return window.confirm('임시 저장된 내용이 있어요\n이어서 등록하시겠어요?')
        ? 'pressConfirm'
        : 'pressCancel';
    }
  };

  return { openConfirmTempSave };
};

export default useEventModal;
