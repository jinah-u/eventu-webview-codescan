import { useEffect, useState } from 'react';

// TODO: Implement useWebview hook, post message to RN
const useWebView = () => {
  /* 실행환경이 웹뷰인지 확인 */
  const [isWebView, setIsWebView] = useState(false);
  useEffect(() => {
    if (!!window.ReactNativeWebView) {
      setIsWebView(true);
    }
  }, []);
  const routeTest = () => {};
  return { routeTest };
};
export default useWebView;
