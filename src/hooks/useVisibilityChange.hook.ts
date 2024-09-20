import { useEffect, useState } from 'react';

type UseVisibilityChangeConfig = {
  onVisible?: () => any;
  onHide?: () => any;
};
type UseVisibilityChangeReturn = {
  visibleCount: number;
  hideCount: number;
};
type UseVisibilityChange = (config: UseVisibilityChangeConfig) => UseVisibilityChangeReturn;

const useVisibilityChange: UseVisibilityChange = ({ onVisible, onHide }) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [hideCount, setHideCount] = useState(0);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        setVisibleCount(prev => prev + 1);
        onVisible && onVisible();
      } else {
        setHideCount(prev => prev + 1);
        onHide && onHide();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [onHide, onVisible]);

  return { visibleCount, hideCount };
};

export default useVisibilityChange;
