import { useNavigate, NavigateOptions } from 'react-router-dom';
import { PostMessageService } from '../services';
import { Path } from '@remix-run/router/history';
import { useState } from 'react';
import { lockTime } from '../constants/lock';

interface CustomNavigateFunction {
  (to: string | Partial<Path> | number, options?: NavigateOptions): void;
}

export const useCustomNavigate = () => {
  const postMessageService = new PostMessageService();
  const navigate = useNavigate();
  const [lock, setLock] = useState<boolean>(false);

  const activeLock = () => {
    setLock(true);
    setTimeout(() => setLock(false), lockTime);
  };

  const handleWebviewNavigate = (
    to: string | Partial<Path> | number,
    options?: NavigateOptions,
  ) => {
    postMessageService.postMessage({ type: 'navigate', payload: { to, options } });
  };

  const customNavigate: CustomNavigateFunction = (to: string | Partial<Path> | number, options) => {
    if (lock) return;
    activeLock();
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
