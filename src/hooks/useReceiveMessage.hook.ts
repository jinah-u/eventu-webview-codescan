import { usePostMessage } from 'hooks';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { messageStore } from 'stores';
import useTemporalSave from './useTemporalSave.hook';
import { PostMessageService } from 'services';

const useReceiveMessage = () => {
  const service = new PostMessageService();
  const { route } = usePostMessage(service);
  const [isReceived, setIsReceived] = useState<boolean>(false);
  const [data, setData] = useState<string>('');
  const navigate = useNavigate();
  const temporalSave = useTemporalSave(service);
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
        temporalSave.save();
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

  useEffect(() => {
    service.receive(messageEventHandler);
    return () => service.detach(messageEventHandler);
  });

  return { isReceived, data };
};
export default useReceiveMessage;
