import { usePostMessage } from 'hooks';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { messageStore } from 'stores';
import { PostMessageService } from 'services';
import useRouteInterceptor from './useRouteInterceptor';
import useTempSave from './useTempSave.hook';

const useReceiveMessage = () => {
  const service = new PostMessageService();
  const { route } = usePostMessage(service);
  const [isReceived, setIsReceived] = useState<boolean>(false);
  const [data, setData] = useState<string>('');
  const navigate = useNavigate();

  const { interceptAsync } = useRouteInterceptor();
  const tempSave = useTempSave();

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
      interceptAsync(routeData).then(routeData => {
        if (!!routeData) {
          const { eventType, path } = routeData;
          route(routeData);
          eventType === 'pop' ? navigate(-1) : navigate(path, { replace: eventType === 'replace' });
        }
      });
    }
    if (type === 'storage') {
      const { eventType } = payload as unknown as Message.ResponseStorageEvent;
      if (eventType === 'temp-save') {
        tempSave.setValue();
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
