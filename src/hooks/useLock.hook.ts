import { useState } from 'react';

const useLock = () => {
  const lockTime = 1500;
  const [lock, setLock] = useState<boolean>(false);

  const activeLock = () => {
    setLock(true);
    setTimeout(() => setLock(false), lockTime);
  };

  const locking = () => {
    if (lock) return;
    activeLock();
  };

  return {
    lock,
    activeLock,
    locking,
  };
};

export default useLock;
