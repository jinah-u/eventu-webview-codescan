import { usePostMessage } from 'hooks';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PostMessageService } from 'services';
import { messageStore } from 'stores';

const useReceiveMessage = () => {
  const service = new PostMessageService();
  const { route } = usePostMessage(service);
  const [isReceived, setIsReceived] = useState<boolean>(false);
  const [data, setData] = useState<string>('');
  const navigate = useNavigate();
  /* message store */
  const { messageProps } = messageStore(state => state);
  /* 수신된 메시지를 처리하는 함수 */
  const dataHandler = (data: Message.MessageData<Message.MessagePayloadType>) => {
    setData(JSON.stringify(data));
    const { type, payload } = data;
    if (messageProps) {
      messageProps.resolveMessage(data);
    }
    if (type === 'route') {
      const routeData = payload as Route.Data;
      navigate(routeData.path, { replace: routeData.eventType === 'replace' });
      route(routeData);
    }
    if (type === 'storage') {
      const { eventType } = payload as Message.ResponseStorageEvent;
      if (eventType === 'temp-save') {
        // TODO: 현재 작성중인 이벤트 정보를 전송하는 로직 추가
        service.storage({
          eventType: 'set',
          key: 'eventWriteFormValues',
          value: 'test temp-save',
        });
      }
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
