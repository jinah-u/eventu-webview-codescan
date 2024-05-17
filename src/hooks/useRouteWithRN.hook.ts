// TODO: react router dom with react-native-webview bridge

import { useNavigate } from 'react-router-dom';
import { PostMessageService } from 'services/messageService';

const useRouteWithRN = () => {
  const instance = new PostMessageService();
  const navigate = useNavigate();
  const moveTo = (routeData: Message.RouteEvent) => {
    const { path } = routeData;
    if (path) navigate(path);
    if (instance.isWebView) {
    } else {
      console.log('webview가 아닌 환경에서 라우팅합니다.');
    }
  };
  const goBack = () => {
    navigate(-1);
  };
  const goForward = () => {
    navigate(1);
  };
  const moveToHome = () => {
    navigate('/');
  };
  return { moveTo, goBack, goForward, moveToHome };
};
export default useRouteWithRN;
