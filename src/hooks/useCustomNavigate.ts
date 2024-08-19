import { useNavigate, NavigateOptions } from 'react-router-dom';
import { PostMessageService } from '../services';
import { Path } from '@remix-run/router/history';
import { debounce } from '@mui/material';
import { useCallback } from 'react';

interface CustomNavigateFunction {
  (to: string | Partial<Path> | number, options?: NavigateOptions): void;
}

export const useCustomNavigate = (): ((
  to: string | Partial<Path> | number,
  options?: NavigateOptions,
) => any) => {
  const postMessageService = new PostMessageService();

  const navigate = useNavigate();

  const handleWebviewNavigate = debounce(
    (to: string | Partial<Path> | number, options?: NavigateOptions) => {
      postMessageService.postMessage({ type: 'navigate', payload: { to, options } });
    },
    500,
  );

  const customNavigate: CustomNavigateFunction = (to: string | Partial<Path> | number, options) => {
    if (postMessageService.isWebView) {
      handleWebviewNavigate(to, options);
    } else {
      if (typeof to === 'number') {
        navigate(to);
      } else {
        navigate(to, options);
      }
    }
  };

  return customNavigate;
};
