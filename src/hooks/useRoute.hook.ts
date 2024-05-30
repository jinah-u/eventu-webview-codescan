import { usePostMessage } from 'hooks';
import { useNavigate } from 'react-router-dom';
import { PostMessageService } from 'services';

const useRoute = () => {
  const service = new PostMessageService();
  const { route } = usePostMessage(service);
  const to = useNavigate();
  const navigate = ({ pathname, option }: Route.NavigateProps) => {
    let returnData: Message.RouteEvent;
    switch (pathname) {
      case 'back':
        to(-1);
        returnData = {
          path: '/',
          eventType: 'pop',
          direction: 'right',
          isHeader: true,
        };
        break;
      case 'mypage':
        returnData = {
          path: '/mypage',
          eventType: 'push',
          direction: 'left',
          isBottomTab: true,
          isHeader: true,
          leftBtn: { type: 'back' },
          rightBtn: { type: 'setting' },
        };
        break;
      case 'eventWrite':
        returnData = {
          path: '/event/eventid/write',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      default:
        returnData = {
          path: '/',
          eventType: 'push',
          direction: 'left',
          isBottomTab: true,
          isHeader: true,
          leftBtn: { type: 'notification' },
          rightBtn: { type: 'search' },
        };
    }
    route(returnData);
    to(returnData.path);
  };
  return navigate;
};
export default useRoute;
