import { useState } from 'react';

const useLock = () => {
  const lockTime = 1500;
  const [lock, setLock] = useState<boolean>(false);

  const activeLock = (time?: number) => {
    setLock(true);
    setTimeout(() => setLock(false), time ?? lockTime);
  };

  return {
    lock,
    activeLock,
  };
};

export default useLock;
