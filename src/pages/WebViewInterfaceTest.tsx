import { EventUBtn } from 'components';
import { usePostMessage } from 'hooks';
import { useState } from 'react';
import { PostMessageService } from 'services';

const WebViewInterfaceTest = () => {
  const instance = new PostMessageService();
  const [receiveData, setReceiveData] = useState<any>();
  const [modalData, setModalData] = useState<any>();
  const eventHandler = (event: any) => {
    const data = JSON.stringify(event.data);
    setReceiveData(data);
  };
  document.addEventListener('message', eventHandler);
  const { modal } = usePostMessage(instance);
  const handleClick = () => {
    modal({
      modalType: 'alert',
      data: { title: 'promise test', description: ['test', 'test22'] },
    });
  };
  const modalHandler = (payload: Message.ModalEvent) => {
    alert('modalHandler');
    setModalData(payload);
  };
  const dataHandler = (data: Message.MessageData) => {};

  return (
    <div>
      {instance.isWebView && <li>웹뷰 환경</li>}
      <EventUBtn buttontype="primaryFilled" onClick={handleClick}>
        post all event
      </EventUBtn>
      <p>event.data : {receiveData}</p>
      <p>modal : {modalData}</p>
    </div>
  );
};
export default WebViewInterfaceTest;
