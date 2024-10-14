import { Platform } from './platform';
declare global {
  interface Window {
    /**
     * 리액트 네이티브에서 웹뷰를 호출할 때 주입하는 전역객체,
     */
    Platform: Platform.DefaultProps;
    /**
     * 네이티브에서 웹뷰 라이브러리를 통해 주입되는 전역객체, 웹뷰에서 사용하는 인터페이스를 정의.
     */
    ReactNativeWebView: { postMessage: (message: string) => void };
    injectObjectJson: () => string;
    eventTarget: EventTarget;
    /**
     * 페이지 이동 시 전달된 state 객체
     */
    __eventuLocationState__: any;

    originalOpen: typeof window.open;
    open: (
      url?: string | URL | undefined,
      target?: string | undefined,
      features?: string | undefined,
    ) => Window | null;
  }
}
export {};
