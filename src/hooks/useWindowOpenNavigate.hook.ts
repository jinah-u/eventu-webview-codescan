import useLock from './useLock.hook';

const useWindowOpenNavigate = () => {
  const { lock, activeLock } = useLock();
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
