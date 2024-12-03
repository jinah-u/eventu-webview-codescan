import { useState } from 'react';
import { lockTime } from '../constants/lock';

const useWindowOpenNavigate = () => {
  const [lock, setLock] = useState<boolean>(false);
  const activeLock = () => {
    setLock(true);
    setTimeout(() => setLock(false), lockTime);
  };
  const openNavigate = (url?: string | URL | undefined) => {
    if (lock) return;
    activeLock();
    window.open(url);
  };
  return {
    openNavigate,
  };
};
export default useWindowOpenNavigate;
