import { useLocation } from 'react-router-dom';
import { PostMessageService } from 'services';

export const useCustomLocation = () => {
  const postMessageService = new PostMessageService();
  const location = useLocation();

  if (postMessageService.isWebView) {
    const state = window.__eventuLocationState__;
    if (state) {
      location.state = state;
      Object.freeze(location.state);
    }
  }

  return location;
};
