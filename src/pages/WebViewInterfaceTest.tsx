import { EventUBtn, EventUList } from 'components';
import { useEffect } from 'react';
import { PostMessageService } from 'services';

const WebViewInterfaceTest = () => {
  const instance = new PostMessageService();
  useEffect(() => {
    alert(instance.isWebView);
  }, []);
  const handleClick = () => {
    instance.route({
      type: 'to',
      navigateUrl: '/design-system',
      headerType: 'headerType',
      headerTitle: '디자인시스템',
    });
    instance.modal({ modalType: 'alert', data: { title: '타이틀' } });
    instance.storage({ type: 'get', key: 'user' });
    instance.imageCrop({ type: 'crop', data: { url: 'url' } });
    instance.error({ errCode: 'code', errMsg: ['message'] });
    instance.fireBase({ type: 'subscription', data: { category: 'category', action: 'action' } });
    instance.externalBrowser({ type: 'open', url: 'url' });
    instance.authorization({ type: 'login', data: { os: 'andoid', token: 'token' } });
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
