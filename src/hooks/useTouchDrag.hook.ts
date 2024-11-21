import { useState, useEffect } from 'react';

const useTouchDrag = () => {
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const handleTouchStart = () => setIsDragging(true);
    const handleTouchEnd = () => setIsDragging(false);
    const handleTouchCancel = () => setIsDragging(false);

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('touchcancel', handleTouchCancel);

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchCancel);
    };
  }, []);

  return { isDragging, setIsDragging };
};

export default useTouchDrag;
