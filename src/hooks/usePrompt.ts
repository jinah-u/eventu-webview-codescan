import { useBlocker } from 'react-router-dom';
import { PostMessageService } from '../services';
import { eventUColor } from '../constants/colors';
import { useModal } from './index';
import { useEffect, useRef } from 'react';
import { Modal } from 'types';

type Params = {
  when: boolean;
  title?: Modal.DescriptionType[];
  description?: Modal.DescriptionType[];
  cancelButton?: Modal.ModalBtn;
  okButton?: Modal.ModalBtn;
  confirmCallback?: () => Promise<void>;
  showModal?: boolean;
};

const usePrompt = ({
  when,
  title,
  description = [
    {
      content: '저장 버튼을 누르지 않으면 \n 변경사항이 반영되지 않아요',
      fontSize: '18px',
      color: eventUColor.black90,
      fontFamily: 'Noto Sans KR',
      fontWeight: '700',
    },
  ],
  cancelButton = { title: '취소', btnType: 'primaryOutline' },
  okButton = { title: '나가기', btnType: 'primaryFilled' },
  confirmCallback,
  // closeEvent,
  showModal = true, // 모달 표시 여부
}: Params) => {
  const postMessageService = new PostMessageService();
  const { openConfirmWithoutGesture } = useModal(postMessageService);
  const blocker = useBlocker(({ currentLocation, nextLocation }) => {
    return when && currentLocation.pathname !== nextLocation.pathname;
  });

  const confirmCallbackRef = useRef(confirmCallback);

  // 외부에서 confirmCallback이 바뀔 때마다 Ref 갱신
  useEffect(() => {
    confirmCallbackRef.current = confirmCallback;
  }, [confirmCallback]);

  const blockCallback = () => {
    if (!showModal) {
      return;
    }
    (document.activeElement as HTMLElement)?.blur();
    openConfirmWithoutGesture({
      title,
      description,
      btns: [cancelButton, okButton],
    }).then(res => {
      if (res === 'pressConfirm') {
        window.eventTarget.removeEventListener('close-page', blockCallback);
        postMessageService.postMessage({ type: 'page-unblock', payload: {} });
        setTimeout(() => {
          confirmCallbackRef.current
            ? confirmCallbackRef.current().then()
            : postMessageService.postMessage({ type: 'close-page', payload: {} });
        }, 200);
      }
    });
  };

  const disabledBlock = () => {
    postMessageService.postMessage({ type: 'page-unblock', payload: {} });
    window.eventTarget.removeEventListener('close-page', blockCallback);
  };

  const enableBlock = () => {
    postMessageService.postMessage({ type: 'page-block', payload: {} });
    window.eventTarget.addEventListener('close-page', blockCallback);
  };

  useEffect(() => {
    if (when) {
      enableBlock();
    } else {
      disabledBlock();
    }
    return () => {
      disabledBlock();
    };
  }, [when]);

  useEffect(() => {
    if (blocker.state !== 'blocked') return;

    if (!when) {
      blocker.proceed();
      return;
    }

    if (window.confirm(description[0].content)) {
      setTimeout(() => {
        blocker.proceed();
      });
    } else {
      blocker.reset();
    }
  }, [blocker.state]);

  return {
    disabledBlock,
    enableBlock,
  };
};

export default usePrompt;
