import { usePostMessage } from 'hooks';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { messageStore } from 'stores';
import { PostMessageService } from 'services';
import { Message, Route } from 'types';
// import { keyboardStore } from 'stores/keyboard.store';

const useReceiveMessage = () => {
  const service = new PostMessageService();
  const { route } = usePostMessage(service);
  const [isReceived, setIsReceived] = useState<boolean>(false);
  const [data] = useState<string>('');
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // const setKeyboardHeight = keyboardStore(state => state.setHeight);

  /*const pullRequestEvent = () => {
    const rootDiv = document.getElementById('root');
    if (!rootDiv) return;
    if (rootDiv.scrollTop < 0) {
      !rootDiv.classList.contains('scroll-lock') && rootDiv.classList.add('scroll-lock');
      service.postMessage({ type: 'disable-scroll', payload: {} });
      window.eventTarget.addEventListener(
        'enable-scroll',
        () => {
          rootDiv.classList.contains('scroll-lock') && rootDiv.classList.remove('scroll-lock');
        },
        { once: true },
      );
    }
  };*/

  /* message store */
  const { messageProps } = messageStore(state => state);
  /* 수신된 메시지를 처리하는 함수 */
  const dataHandler = (data: Message.MessageData<Message.MessagePayloadType>) => {
    const { type, payload } = data;
    if (messageProps) {
      messageProps.resolveMessage(data);
    }
    if (type === 'route') {
      const routeData = payload as Route.Data;
      if (!!routeData) {
        const { eventType, path } = routeData;
        route(routeData);
        eventType === 'pop' ? navigate(-1) : navigate(path, { replace: eventType === 'replace' });
      }
    }
    if (type === 'storage') {
      const { eventType } = payload as unknown as Message.ResponseStorageEvent;
      if (eventType === 'temp-save') {
        window.dispatchEvent(new CustomEvent('temp-save'));
      }
    }

    if (type === 'access-token') {
      const { accessToken, refreshToken } = payload as unknown as {
        accessToken: string;
        refreshToken: string;
      };
      window.eventTarget.dispatchEvent(
        new CustomEvent<{ accessToken: string; refreshToken: string }>('access-token', {
          detail: {
            accessToken: accessToken,
            refreshToken: refreshToken,
          },
        }),
      );
    }

    if (type === 'more-menu') {
      window.eventTarget.dispatchEvent(
        new CustomEvent<{ key: string; value: string }>('more-menu', {
          detail: {
            key: 'more-menu',
            value: payload.toString(),
          },
        }),
      );
    }

    if (type === 'pass-phone') {
      const passPhoneRes = payload as unknown as {
        isSuccess: boolean;
      };

      window.eventTarget.dispatchEvent(
        new CustomEvent<{ isSuccess: boolean }>('pass-phone', {
          detail: passPhoneRes,
        }),
      );
    }

    if (type === 'enable-scroll') {
      window.eventTarget.dispatchEvent(new CustomEvent('enable-scroll'));
    }

    if (type === 'post-code') {
      const address = payload as unknown as {
        mainAddress: string;
        postNum: number;
      };

      window.eventTarget.dispatchEvent(
        new CustomEvent<{ mainAddress: string; postNum: number }>('post-code', {
          detail: address,
        }),
      );
    }

    if (type === 'wanna-go-back') {
      window.dispatchEvent(new CustomEvent('wanna-go-back'));
    }

    if (type === 'profile-image') {
      const profileImage = payload as unknown as {
        base64: string;
      };

      window.eventTarget.dispatchEvent(
        new CustomEvent<{ base64: string }>('profile-image', {
          detail: profileImage,
        }),
      );
    }

    if (type === 'close-page') {
      window.eventTarget.dispatchEvent(new CustomEvent('close-page'));
    }

    if (type === 'open-point-card') {
      const { drawingId, quantity } = payload as unknown as {
        drawingId: number;
        quantity: number;
      };
      window.eventTarget.dispatchEvent(
        new CustomEvent<{ drawingId: number; quantity: number }>('open-point-card', {
          detail: {
            drawingId: drawingId,
            quantity: quantity,
          },
        }),
      );
    }

    if (type === 'open-point-card-complete') {
      window.eventTarget.dispatchEvent(new CustomEvent('open-point-card-complete'));
    }

    if (type === 'keyboard') {
      const { isVisible } = payload as Message.KeyboardEvent;
      window.eventTarget.dispatchEvent(
        new CustomEvent<Message.KeyboardEvent>('keyboard', {
          detail: { isVisible },
        }),
      );
    }

    if (type === 'reward-video-closed') {
      const event = payload as Message.RewardVideoCloseEvent;
      console.log(`dispatched`, event);
      window.eventTarget.dispatchEvent(
        new CustomEvent<Message.RewardVideoCloseEvent>(`reward-video-closed`, {
          detail: event,
        }),
      );
    }
  };
  const messageEventHandler = (event: any) => {
    setIsReceived(true);
    const data = event.data;
    if (data) {
      try {
        dataHandler(JSON.parse(data));
      } catch (_) {
        // 파싱 불가능한 이벤트인 경우 (webkitHotReload 등)
      }
    }
  };

  useEffect(() => {
    service.receive(messageEventHandler);
    return () => service.detach(messageEventHandler);
  });

  useEffect(() => {
    const rootDiv = document.getElementById('root');
    if (window?.Platform?.os === 'ios' && !!rootDiv) {
      // rootDiv.removeEventListener('scroll', pullRequestEvent);
    }
  }, [pathname]);

  return { isReceived, data };
};
export default useReceiveMessage;
