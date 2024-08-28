import { Container, Snackbar, styled } from '@mui/material';
import { usePostMessage, useReceiveMessage } from 'hooks';
import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { PostMessageService } from 'services';
import { eventStore, snackbarStore } from 'stores';
const RootLayoutContainer = styled(Container)(() => ({
  minWidth: 360,
  padding: 0,
  userSelect: 'none',
}));
const RootLayout = () => {
  const service = new PostMessageService();
  const { externalBrowser } = usePostMessage(service);
  const { onClose, open: snackbar, message: snackbarMsg } = snackbarStore();

  // webviewHeight를 App에 전달
  let location = useLocation();
  useReceiveMessage();
  useEffect(() => {
    const webViewHeight = Math.max(document.body.offsetHeight, document.body.scrollHeight);
    service.postMessage({ type: 'init', payload: { webViewHeight } });
  }, [location]);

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

  return (
    <RootLayoutContainer ref={rootRef}>
      <Outlet />
      {!service.isWebView && <Snackbar open={snackbar} onClose={onClose} message={snackbarMsg} />}
    </RootLayoutContainer>
  );
};
export default RootLayout;
