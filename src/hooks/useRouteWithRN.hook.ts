// TODO: react router dom with react-native-webview bridge

import { usePostMessage } from 'hooks';
import { useNavigate } from 'react-router-dom';
import { PostMessageService } from 'services/messageService';

const useRouteWithRN = () => {
  const instance = new PostMessageService();
  const { route } = usePostMessage(instance);
  const navigate = useNavigate();
  const moveTo = (routeData: Message.RouteEvent) => {
    const { path } = routeData;
    if (path) navigate(path);
    if (instance.isWebView) {
      route(routeData);
    } else {
      console.log('webview가 아닌 환경에서 라우팅합니다.');
    }
  };
  const moveToHome = () => {
    navigate('/');
  };
  return { moveTo, moveToHome };
};
export default useRouteWithRN;
