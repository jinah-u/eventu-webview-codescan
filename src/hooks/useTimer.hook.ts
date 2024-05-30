import { useEffect, useState } from 'react';

type UseTimerConfig = {
  timeMillis: number;
  onTimeover?: () => any;
  autoStart?: boolean;
};
type UseTimerReturn = {
  start: () => void;
  isCounting: boolean;
};
type UseTimer = (params: UseTimerConfig) => UseTimerReturn;

const useTimer: UseTimer = ({ timeMillis, autoStart, onTimeover }) => {
  const [isCounting, setIsCounting] = useState(!!autoStart);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    if (isCounting) {
      timer = setTimeout(() => {
        setIsCounting(false);
        onTimeover && onTimeover();
      }, timeMillis);
    }

    return () => {
      timer && clearTimeout(timer);
    };
  }, [isCounting, onTimeover, timeMillis]);

  const start = () => {
    setIsCounting(true);
  };

  return { start, isCounting };
};

export default useTimer;
