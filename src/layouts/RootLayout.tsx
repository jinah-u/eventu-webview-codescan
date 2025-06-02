import { Container, Snackbar, styled } from '@mui/material';
import { useModal, usePostMessage, useReceiveMessage } from 'hooks';
import { useEffect, useRef, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { PostMessageService } from 'services';
import { eventStore, snackbarStore } from 'stores';
import { ErrorBoundary } from 'react-error-boundary';
import { FallbackError } from '../pages';
import { compare, validate } from 'compare-versions';

const RootLayoutContainer = styled(Container)(() => ({
  minWidth: 320,
  maxWidth: 430,
  padding: 0,
  userSelect: 'none',
}));
const RootLayout = () => {
  const service = new PostMessageService();
  const appVersion = window.Platform?.version ? window.Platform?.version.replace(' - DEV', '') : '';
  const appOs = window.Platform?.os || '';
  const appStoreUrl = 'https://apps.apple.com/kr/app/id6602889410';

  const [isUpdateRequired, setIsUpdateRequired] = useState(true);
  const { openAlert } = useModal(service);
  const { externalBrowser, sendToError } = usePostMessage(service);
  const { onClose, open: snackbar, message: snackbarMsg } = snackbarStore();

  useReceiveMessage();

  // event 코드성 데이터 fetch
  const { fetchCodes: fetchEventCodes } = eventStore();
  useEffect(() => {
    fetchEventCodes();
  }, []);

  // a 태그 클릭 시 외부 브라우저 호출
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!service.isWebView) return;
    const current = rootRef.current;
    if (!current) return;

    const handleClick = async (ev: MouseEvent) => {
      const target = ev.target as HTMLElement;
      if (target.tagName !== 'A') return;

      ev.preventDefault();
      const href = target.getAttribute('href');
      if (!href) return;

      await externalBrowser(href);
    };
    current.addEventListener('click', handleClick);

    return () => {
      current.removeEventListener('click', handleClick);
    };
  });

  useEffect(() => {
    if (service.isWebView && snackbar && snackbarMsg) {
      service.postMessage({ type: 'toast', payload: { text: snackbarMsg } });
      setTimeout(() => {
        onClose();
      }, 1000);
    }
  }, [snackbar, snackbarMsg]);

  // 웹뷰 런타임 에러 발생 시, 네이티브로 에러 전송
  const handleOnError = (error: Error) => {
    sendToError(error);
  };

  /**
   * IOS 앱 필수 업데이트 로직이 안도는 현상에 대한 조치
   * 추후 이전버전의 사용자가 충분히 없어짐을 확인하고 제거
   */
  useEffect(() => {
    (async () => {
      if (appOs === 'ios' && validate(appVersion) && compare(appVersion, '1.8.2', '=')) {
        setIsUpdateRequired(true);

        while (true) {
          await openAlert({
            title: [{ content: '필수 업데이트가 포함되어\n업데이트 후 앱을 재실행해 주세요.' }],
            description: [],
            btns: [{ btnType: 'primaryFilled', title: '확인' }],
          });
          await externalBrowser(appStoreUrl);
          window.location.reload();
        }
      }

      setIsUpdateRequired(false);
    })();
  }, []);

  const onButtonClick = () => {
    (function () {
      const deepLink = 'kakaotalk://inappbrowser/close';
      // 1. 숨겨진 iframe을 동적으로 생성합니다.
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none'; // 화면에 보이지 않도록 숨깁니다.
      iframe.src = deepLink; // iframe의 src에 딥링크 스킴을 설정
      // 2. iframe이 로드되거나 오류가 발생했을 때 처리할 로직
      iframe.onload = function () {
        console.log('iframe 로드 완료. 딥링크 스킴 호출 시도:', deepLink);
        // iframe 로드 후에도 딥링크가 제대로 작동하지 않을 수 있습니다.
        // 이는 브라우저/앱의 보안 정책 때문일 수 있습니다.
      };
      iframe.onerror = function () {
        console.error('iframe에서 딥링크 스킴 호출 오류 발생:', deepLink);
      };
      // 3. iframe을 body에 추가합니다.
      //    iframe을 DOM에 추가하는 순간 src에 설정된 URL(딥링크 스킴)을 로드하려고 시도합니다.
      document.body.appendChild(iframe);
      // 4. 짧은 지연 후 iframe을 제거합니다. (스킴이 실행될 시간을 주고 바로 제거)
      //    이 지연 시간은 시스템 성능에 따라 조절될 수 있습니다.
      setTimeout(() => {
        try {
          document.body.removeChild(iframe);
          console.log('iframe 제거 완료.');
        } catch (error) {
          console.error('iframe 제거 중 오류 발생:', error);
        }
      }, 100); // 100ms 지연
      console.log('카카오톡 인앱 브라우저 닫기 시도 (iframe 방식).');
    })();
  };

  return (
    <RootLayoutContainer ref={rootRef}>
      <a href="kakaoweb://closeBrowser" style={{ fontSize: 30 }}>
        aos
      </a>
      <a href="kakaotalk://inappbrowser/close" style={{ fontSize: 30 }}>
        ios
      </a>
      <button onClick={onButtonClick} style={{ fontSize: 30 }}>
        iframe!
      </button>
      <ErrorBoundary
        onError={handleOnError}
        fallbackRender={FallbackError}
        onReset={() => window.location.reload()}>
        {!isUpdateRequired && <Outlet />}
        {!service.isWebView && <Snackbar open={snackbar} onClose={onClose} message={snackbarMsg} />}
      </ErrorBoundary>
    </RootLayoutContainer>
  );
};
export default RootLayout;
