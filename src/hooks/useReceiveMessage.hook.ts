import { useState } from 'react';
import { MessageService } from 'services';
import { messageStore } from 'stores';

const useReceiveMessage = (service: MessageService) => {
  const [isReceived, setIsReceived] = useState<boolean>(false);
  const [data, setData] = useState<string>('');
  const [msgProps, setMsgProps] = useState();
  /* message store */
  const { messageProps } = messageStore(state => state);
  /* 수신된 메시지를 처리하는 함수 */
  const dataHandler = (data: Message.MessageData<Message.MessagePayloadType>) => {
    setData(JSON.stringify(data));
    if (messageProps) {
      messageProps.resolveMessage(data);
    }
  };
  const messageEventHandler = (event: any) => {
    setIsReceived(true);
    const data = event.data;
    if (data) {
      dataHandler(JSON.parse(data));
    }
  };
  service.receive(messageEventHandler);
  return { isReceived, data };
};
export default useReceiveMessage;
