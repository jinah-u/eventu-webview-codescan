import { useNavigate, NavigateOptions } from 'react-router-dom';
import { PostMessageService } from '../services';
import { Path } from '@remix-run/router/history';

interface CustomNavigateFunction {
  (to: string | Partial<Path> | number, options?: NavigateOptions): void;
}

export const useCustomNavigate = (): ((
  to: string | Partial<Path> | number,
  options?: NavigateOptions,
) => any) => {
  const postMessageService = new PostMessageService();

  const navigate = useNavigate();
  const customNavigate: CustomNavigateFunction = (to: string | Partial<Path> | number, options) => {
    if (postMessageService.isWebView) {
      console.warn('postMessageService.isWebView :: ', postMessageService.isWebView);
      postMessageService.postMessage({ type: 'navigate', payload: { to, options } });
    } else {
      console.warn('postMessageService.isWebView :: ', postMessageService.isWebView);
      if (typeof to === 'number') {
        navigate(to);
      } else {
        navigate(to, options);
      }
    }
  };

  return customNavigate;
};
