import { useState } from 'react';
import { MessageService } from 'services';

const useReceiveMessage = (service: MessageService) => {
  const [isReceived, setIsReceived] = useState<boolean>(false);
  const [data, setData] = useState<string>('');
  const [modalData, setModalData] = useState<Message.ModalEvent>();

  const modalHandler = (payload: Message.ModalEvent) => {
    const { modalType, data } = payload;
    switch (modalType) {
      case 'alert':
      case 'confirm':
      case 'event':
      case 'exit':
      case 'calender':
      case 'point':
      case 'lucky-prize':
      case 'notification':
      case 'select':
      default:
        setModalData(payload);
    }
  };
  const dataHandler = ({ type, payload }: Message.MessageData) => {
    switch (type) {
      case 'modal':
        modalHandler(payload as Message.ModalEvent);
        break;
      default:
        break;
    }
  };
  const messageEventHandler = (event: any) => {
    setIsReceived(true);
    const data = event.data;
    setData(data);
    dataHandler(JSON.parse(data));
  };
  service.receive(messageEventHandler);
  return { isReceived, data, modalData };
};
export default useReceiveMessage;
