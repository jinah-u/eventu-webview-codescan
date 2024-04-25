import { EventUBtn } from 'components';
import { useModal, useReceiveMessage } from 'hooks';
import { PostMessageService } from 'services';

const WebViewInterfaceTest = () => {
  const instance = new PostMessageService();

  const { alert } = useModal(instance);
  const handleClick = () => {
    alert({
      title: 'alert modal',
      description: ['alert desc'],
      confirmBtn: { type: 'primaryFilled', text: '확인버튼' },
    });
  };

  const { isReceived, data, modalData } = useReceiveMessage(instance);
  return (
    <div>
      {instance.isWebView && <li>웹뷰 환경</li>}
      <EventUBtn buttontype="primaryFilled" onClick={handleClick}>
        post all event
      </EventUBtn>
      <p>eventReceived : {isReceived ? 'received' : 'ready'}</p>
      <p>data: {data}</p>
      <p>modalData: modalAction: {modalData?.data.modalAction}</p>
    </div>
  );
};
export default WebViewInterfaceTest;
