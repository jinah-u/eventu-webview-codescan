import { PostMessageService } from 'services';
import { messageStore } from 'stores';

const usePostMessage = (service: PostMessageService) => {
  /* 메시지 서비스 인스턴스 생성 */
  const { setPromise } = messageStore(state => state);
  const getWrapperdPromise = (type: Message.MessageType) => {
    let resolvePromise;
    let rejectPromise;
    const promise = new Promise((resolve, reject) => {
      resolvePromise = resolve;
      rejectPromise = reject;
    });
    return { promise, type, resolve: resolvePromise, reject: rejectPromise };
  };
  const handlePostMessageResult = async (type: Message.MessageType) => {
    const wrapperdPromise = getWrapperdPromise(type);
    setPromise(wrapperdPromise);
    const result = await wrapperdPromise.promise;
    return result;
  };
  const modal = (payload: Message.ModalEvent) => {
    service.postMessage({ type: 'modal', payload });
    // return handlePostMessageResult('modal');
  };
  const route = (payload: Message.RouteEvent, option: Message.MessageOption) => {
    service.postMessage({ type: 'route', payload });
    if (option.isAsync) {
      return handlePostMessageResult('route');
    }
  };

  return { route, modal };
};
export default usePostMessage;
