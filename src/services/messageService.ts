/* base 메시지 서비스 인터페이스,
 * isWebView: 클라이언트 작동환경이 웹뷰인지 확인.
 * receive: 웹뷰에서 메시지를 받을 때 사용하는 메서드.
 * detach: 이벤트 리스너 사용 후 해제.
 * */
interface MessageServiceInterface {
  isWebView: boolean;
  platform: Platform.DefaultProps;
  receive(eventListener: EventListener): void;
  detach(eventListener: EventListener): void;
}
class MessageService implements MessageServiceInterface {
  isWebView: boolean = false;
  platform: Platform.DefaultProps = {
    os: 'android',
    version: '0.0.0',
    reactNativeVersion: { major: 0, minor: 0, patch: 0 },
    isTesting: false,
  };
  constructor() {
    // RN에서는 window.ReactNativeWebView가 존재함.
    if (!!window.ReactNativeWebView) {
      this.isWebView = true;
    }
    if (!!window.Platform) {
      this.platform = window.Platform;
    }
  }

  protected send(message: string) {
    // webView환경에서는 window.ReactNativeWebView.postMessage로 메시지를 보냄.
    if (this.isWebView) {
      console.log('set to native ', message);
      window.ReactNativeWebView.postMessage(message);
    } else {
      // webView환경이 아닌 경우.
      console.log(`send message to native: ${message}`);
    }
  }
  receive(eventListener: EventListener) {
    if (this.isWebView) {
      if (this.platform.os === 'android') {
        // 안드로이드에서는 document.addEventListener('message', eventListener)로 메시지를 받음.
        document.addEventListener('message', eventListener);
      } else {
        // ios에서는 window.addEventListener('message', eventListener)로 메시지를 받음.
        window.addEventListener('message', eventListener);
      }
    } else {
      console.log('messageService: is not webView environment.');
    }
  }
  detach(eventListener: EventListener) {
    document.removeEventListener('message', eventListener);
    window.removeEventListener('message', eventListener);
  }
}

/* webview -> RN으로 보내는 서비스 */
class PostMessageService extends MessageService {
  postMessage<PayloadType>({ type, payload }: Message.MessageData<PayloadType>) {
    this.send(JSON.stringify({ type, payload }));
  }
  storage(request: Message.RequestStorageEvent) {
    this.postMessage({ type: 'storage', payload: request });
  }
}

export { PostMessageService, MessageService };
