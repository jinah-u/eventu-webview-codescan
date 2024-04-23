import { EventUBtn, EventUList } from 'components';
import { PostMessageService } from 'services';
import { modalStore } from 'stores';

const WebViewInterfaceTest = () => {
  const instance = new PostMessageService();
  const { setResolve, setReject } = modalStore();
  const eventHandler = (event: any) => {
    console.log('react-native', event);
  };
  instance.receive(eventHandler);

  const handleClick = () => {
    new Promise<Modal.Response>((resolve, reject) => {
      console.debug('promise');
      setResolve(resolve);
      setReject(reject);
      instance.modal({ modalType: 'alert', data: { title: '타이틀' } });
      setTimeout(() => resolve({ modalAction: 'pressConfirm' }), 1000);
    }).then(res => {
      console.log('resolve', res);
    });
    // instance.route({
    //   type: 'to',
    //   navigateUrl: '/design-system',
    //   headerType: 'headerType',
    //   headerTitle: '디자인시스템',
    // });
    // instance.storage({ type: 'get', key: 'user' });
    // instance.imageCrop({ type: 'crop', data: { url: 'url' } });
    // instance.error({ errCode: 'code', errMsg: ['message'] });
    // instance.fireBase({ type: 'subscription', data: { category: 'category', action: 'action' } });
    // instance.externalBrowser({ type: 'open', url: 'url' });
    // instance.authorization({ type: 'login', data: { os: 'andoid', token: 'token' } });
  };
  return (
    <EventUList listType="default">
      {instance.isWebView && <li>웹뷰 환경</li>}
      <EventUBtn buttontype="primaryFilled" onClick={handleClick}>
        post all event
      </EventUBtn>
    </EventUList>
  );
};
export default WebViewInterfaceTest;
