/* base 메시지 서비스 인터페이스,
 * isWebView: 클라이언트 작동환경이 웹뷰인지 확인.
 * receive: 웹뷰에서 메시지를 받을 때 사용하는 메서드.
 * */
interface MessageServiceInterface {
  isWebView: boolean;
  receive(eventListener: EventListener): void;
}
class MessageService implements MessageServiceInterface {
  isWebView: boolean = false;
  constructor() {
    // RNㅇ에서는 window.ReactNativeWebView가 존재함.
    if (!!window.ReactNativeWebView) {
      this.isWebView = true;
    }
  }
  protected send(message: string) {
    // webView환경에서는 window.ReactNativeWebView.postMessage로 메시지를 보냄.
    if (this.isWebView) {
      window.ReactNativeWebView.postMessage(message);
    } else {
      // webView환경이 아닌 경우.
      console.log(`send message to native: ${message}`);
    }
  }
  receive(eventListener: EventListener) {
    if (this.isWebView) {
      document.addEventListener('message', eventListener);
    } else {
      console.log('messageService: is not webView environment.');
    }
  }
}

/* webview -> RN으로 보내는 서비스 */
class PostMessageService extends MessageService {
  postMessage<PayloadType>({ type, payload }: Message.MessageData<PayloadType>) {
    this.send(JSON.stringify({ type, payload }));
  }
}

export { PostMessageService, MessageService };
