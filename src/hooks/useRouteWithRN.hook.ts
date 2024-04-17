// TODO: react router dom with react-native-webview bridge

import { useNavigate } from 'react-router-dom';
import { PostMessageService } from 'services/messageService';

const useRouteWithRN = () => {
  const { isWebView, route } = new PostMessageService();
  const navigate = useNavigate();
  const moveTo = (routeData: Message.RouteEvent) => {
    navigate(routeData.navigateUrl);
    if (isWebView) {
      route(routeData);
    } else {
      console.log('webview가 아닌 환경에서 라우팅합니다.');
    }
  };
  const goBack = () => {
    navigate(-1);
    if (isWebView) route({ type: 'go-back', navigateUrl: '', headerType: '', headerTitle: '' });
  };
  const goForward = () => {
    navigate(1);
    if (isWebView) route({ type: 'go-forward', navigateUrl: '', headerType: '', headerTitle: '' });
  };
  const moveToHome = () => {
    navigate('/');
    if (isWebView) route({ type: 'to', navigateUrl: '/', headerType: '', headerTitle: '' });
  };
  return { moveTo, goBack, goForward, moveToHome };
};
export default useRouteWithRN;
