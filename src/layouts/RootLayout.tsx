import { Container, Snackbar, styled } from '@mui/material';
import { useModal, usePostMessage, useReceiveMessage } from 'hooks';
import { useEffect, useRef, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { PostMessageService } from 'services';
import { eventStore, snackbarStore } from 'stores';
import { ErrorBoundary } from 'react-error-boundary';
import { FallbackError } from '../pages';
import { compare, validate } from 'compare-versions';
import { useInitAdpopcorn } from 'hooks/useAdpopcorn';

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
  const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.datau.eventu';

  const [isUpdateRequired, setIsUpdateRequired] = useState(true);
  const { openAlert } = useModal(service);
  const { externalBrowser, sendToError } = usePostMessage(service);
  const { onClose, open: snackbar, message: snackbarMsg } = snackbarStore();

  useReceiveMessage();
  useInitAdpopcorn();

  // event 코드성 데이터 fetch
  const fetchEventCodes = eventStore(state => state.fetchCodes);
  useEffect(() => {
    fetchEventCodes();
  }, [fetchEventCodes]);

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
      // ios 1.8.2
      if (validate(appVersion) && appOs === 'ios' && compare(appVersion, '1.8.2', '=')) {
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

  /**
   * for android start..
   */
  const [isAfter100ms, setIsAfter100ms] = useState<boolean>(false);
  useEffect(() => {
    setTimeout(() => {
      setIsAfter100ms(true);
    }, 100);
  }, []);
  useEffect(() => {
    (async () => {
      if (!isAfter100ms) return;
      if (validate(appVersion) && appOs === 'android' && compare(appVersion, '1.10.2', '=')) {
        setIsUpdateRequired(true);

        while (true) {
          await openAlert({
            title: [{ content: '필수 업데이트가 포함되어\n업데이트 후 앱을 재실행해 주세요.' }],
            description: [],
            btns: [{ btnType: 'primaryFilled', title: '확인' }],
          });
          await externalBrowser(playStoreUrl);
          window.location.reload();
        }
      }
    })();
  }, [isAfter100ms]);
  /**
   * for android end..
   */

  return (
    <RootLayoutContainer ref={rootRef}>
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
