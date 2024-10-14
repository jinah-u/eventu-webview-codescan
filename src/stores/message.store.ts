import { Deferred } from 'utils/deferred';
import { create } from 'zustand';
import { Message } from 'types';

interface MessageState {
  messageProps: Message.MessageProps | undefined;
}
interface MessageAction {
  postMessage: <PayloadType>(
    _messageProps: Message.MessageProps,
    d?: Deferred<Message.MessageData<PayloadType>>,
  ) => void;
  clearMessage: () => void;
}
const messageStore = create<MessageState & MessageAction>(set => ({
  messageProps: undefined,
  postMessage: <PayloadType>(
    _messageProps: Message.MessageProps,
    d?: Deferred<Message.MessageData<PayloadType>>,
  ) =>
    set(() => {
      const messageProps = { ..._messageProps };
      if (d && _messageProps) {
        messageProps.resolveMessage = (messageData: Message.MessageData<PayloadType>) => {
          if (_messageProps.resolveMessage) {
            _messageProps.resolveMessage(messageData);
            d.resolve(messageData);
          }
        };
        messageProps.rejectMessage = () => {
          if (_messageProps.rejectMessage) {
            _messageProps.rejectMessage();
            d.reject();
          }
        };
      }
      return { messageProps };
    }),
  clearMessage: () => set({ messageProps: undefined }),
}));
export default messageStore;
