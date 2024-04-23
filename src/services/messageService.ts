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
  private getWrapperdPromise(type: Message.MessageType) {
    let resolvePromise;
    let rejectPromise;
    const promise = new Promise((resolve, reject) => {
      resolvePromise = resolve;
      rejectPromise = reject;
    });
    return { promise, type, resolve: resolvePromise, reject: rejectPromise };
  }
  private async handlePostMessageResult(type: Message.MessageType) {
    const wrapperdPromise = this.getWrapperdPromise(type);
    const result = await wrapperdPromise.promise;
    return result;
  }
  private async postMessage({ type, payload, option }: Message.MessageData) {
    this.send(JSON.stringify({ type, payload }));
    if (option?.isAsync) {
      return await this.handlePostMessageResult(type);
    }
    return null;
  }
  route(event: Message.RouteEvent) {
    this.postMessage({ type: 'route', payload: event });
  }
  modal(event: Message.ModalEvent) {
    this.postMessage({ type: 'modal', payload: event });
  }
  storage(event: Message.StorageEvent) {
    this.postMessage({ type: 'storage', payload: event });
  }
  imageCrop(event: Message.ImageCropEvent) {
    this.postMessage({ type: 'image-crop', payload: event });
  }
  error(event: Message.ErrorEvent) {
    this.postMessage({ type: 'error', payload: event });
  }
  fireBase(event: Message.FireBaseEvent) {
    this.postMessage({ type: 'fire-base', payload: event });
  }
  externalBrowser(event: Message.ExternalBrowserEvent) {
    this.postMessage({ type: 'external-browser', payload: event });
  }
  authorization(event: Message.AuthorizationEvent) {
    this.postMessage({ type: 'authorization', payload: event });
  }
}

export { PostMessageService, MessageService };
