import { usePostMessage } from 'hooks';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { messageStore } from 'stores';
import { PostMessageService } from 'services';
import useRouteInterceptor from './useRouteInterceptor';
import { Message, Route } from 'types';

const useReceiveMessage = () => {
  const service = new PostMessageService();
  const { route } = usePostMessage(service);
  const [isReceived, setIsReceived] = useState<boolean>(false);
  const [data] = useState<string>('');
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { interceptAsync } = useRouteInterceptor();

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
      interceptAsync(routeData).then(routeData => {
        if (!!routeData) {
          const { eventType, path } = routeData;
          route(routeData);
          eventType === 'pop' ? navigate(-1) : navigate(path, { replace: eventType === 'replace' });
        }
      });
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
      window.eventTarget.dispatchEvent(
        new CustomEvent<{ key: string; value: string }>('pass-phone', {
          detail: {
            key: 'pass-phone',
            value: '',
          },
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

    if (type === 'keyboard') {
      const { height } = payload as Message.KeyboardEvent;
      const isKeyboardShowing = height > 0;

      (() => {
        const rootEl = document.getElementById('root');
        const lifterEl = document.getElementById('lifter-for-keyboard-avoid');

        if (service.platform.os !== 'android') {
          return;
        }

        if (!isKeyboardShowing) {
          lifterEl && rootEl.removeChild(lifterEl);
          return;
        }

        if (isKeyboardShowing) {
          if (!lifterEl) {
            const newLifterEl = document.createElement('div');
            newLifterEl.setAttribute('id', 'lifter-for-keyboard-avoid');
            newLifterEl.setAttribute('style', `padding-bottom: ${height}px`);
            rootEl.appendChild(newLifterEl);
          }
        }

        const focusedEl = document.activeElement;
        if (!focusedEl) {
          return;
        }

        const prettifyMarginOffset = 4; // 요소가 소프트 키보드 하단에 딱 붙지 않도록 마진 부여
        const distFromBottom =
          window.innerHeight - (focusedEl.getBoundingClientRect().bottom + prettifyMarginOffset);
        const diff = height - distFromBottom;

        if (diff <= 0) {
          return;
        }

        rootEl.scrollTo({
          top: diff,
          behavior: 'smooth',
        });
      })();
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
