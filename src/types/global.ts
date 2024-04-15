declare global {
  interface Window {
    /**
     * 리액트 네이티브에서 웹뷰를 호출할 때 주입하는 전역객체,
     * ```typescript
     *  user = `
     *  window.isWebview = {device: 'iPhoneSE', os: 'ios', token: 'test token'}
     *  true;
     *  `
     *  injectedJavaScriptBeforeContentLoaded={user}
     * ```
     */
    user: {
      device: string;
      os: string;
      token: string;
    };
    /**
     * 네이티브에서 웹뷰 라이브러리를 통해 주입되는 전역객체, 웹뷰에서 사용하는 인터페이스를 정의.
     */
    ReactNativeWebView: { postMessage: (message: string) => void };
    injectObjectJson: () => string;
  }
}
export {};
