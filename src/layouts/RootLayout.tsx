import { Container, Snackbar, styled } from '@mui/material';
import { usePostMessage, useReceiveMessage } from 'hooks';
import { useEffect, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import { PostMessageService } from 'services';
import { eventStore, snackbarStore } from 'stores';
import { ErrorBoundary } from 'react-error-boundary';
import { FallbackError } from '../pages';
// import { useKeyboardAvoid } from 'hooks/useKeyboardAvoid';
const RootLayoutContainer = styled(Container)(() => ({
  minWidth: 320,
  maxWidth: 430,
  padding: 0,
  userSelect: 'none',
}));
const RootLayout = () => {
  const service = new PostMessageService();
  const { externalBrowser, sendToError } = usePostMessage(service);
  const { onClose, open: snackbar, message: snackbarMsg } = snackbarStore();

  useReceiveMessage();
  // useKeyboardAvoid(service);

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

  return (
    <RootLayoutContainer ref={rootRef}>
      <ErrorBoundary
        onError={handleOnError}
        fallbackRender={FallbackError}
        onReset={() => window.location.reload()}>
        <Outlet />
        {!service.isWebView && <Snackbar open={snackbar} onClose={onClose} message={snackbarMsg} />}
      </ErrorBoundary>
    </RootLayoutContainer>
  );
};
export default RootLayout;
