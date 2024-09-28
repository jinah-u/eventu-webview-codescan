import { useBlocker } from 'react-router-dom';
import { useDidMountEffect } from './useDidMountEffect';
import { PostMessageService } from '../services';
import { eventUColor } from '../constants/colors';
import { useModal } from './index';
import { useEffect } from 'react';

type Params = {
  when: boolean;
  message?: string;
  cancelButtonText?: string;
  okButtonText?: string;
};

const usePrompt = ({
  when,
  message = '저장 버튼을 누루지 않으면 \n 변경사항이 반영되지 않아요',
  cancelButtonText = '취소',
  okButtonText = '나가기',
}: Params) => {
  const postMessageService = new PostMessageService();
  const { openConfirm } = useModal(postMessageService);
  const blocker = useBlocker(({ currentLocation, nextLocation }) => {
    return when && currentLocation.pathname !== nextLocation.pathname;
  });

  useDidMountEffect(() => {
    const blockCallback = () => {
      openConfirm({
        title: [],
        description: [
          {
            content: message,
            fontSize: '18px',
            color: eventUColor.black90,
            fontFamily: 'Noto Sans KR',
            fontWeight: '700',
          },
        ],
        btns: [
          { title: cancelButtonText, btnType: 'primaryOutline' },
          { title: okButtonText, btnType: 'primaryFilled' },
        ],
      }).then(res => {
        if (res === 'pressConfirm') {
          window.eventTarget.removeEventListener('close-page', blockCallback);
          postMessageService.postMessage({ type: 'page-unblock', payload: {} });
          setTimeout(() => {
            postMessageService.postMessage({ type: 'close-page', payload: {} });
          }, 200);
        }
      });
    };

    if (when) {
      postMessageService.postMessage({ type: 'page-block', payload: {} });
      window.eventTarget.addEventListener('close-page', blockCallback);
    } else {
      postMessageService.postMessage({ type: 'page-unblock', payload: {} });
      window.eventTarget.removeEventListener('close-page', blockCallback);
    }

    return () => {
      postMessageService.postMessage({ type: 'page-unblock', payload: {} });
      window.eventTarget.removeEventListener('close-page', blockCallback);
    };
  }, [when]);

  useDidMountEffect(() => {
    if (blocker.state !== 'blocked') return;

    if (window.confirm(message)) {
      setTimeout(() => {
        blocker.proceed();
      });
    } else {
      blocker.reset();
    }
  }, [blocker.state]);
};

export default usePrompt;
