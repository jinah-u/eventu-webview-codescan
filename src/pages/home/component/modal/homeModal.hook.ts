import { useModal } from 'hooks';
import { PostMessageService } from 'services';

const useHomeModal = (service: PostMessageService) => {
  const { openAdvertise } = useModal(service);

  /**
   * @returns isCancel
   */
  const openHomeBanner = async (bannerList: Banner.Item[]) => {
    if (service.isWebView) {
      const result = await openAdvertise({
        bannerList,
        btns: [
          {
            btnType: 'primaryFilled',
            title: '오늘하루 보지 않기',
          },
          {
            btnType: 'primaryOutline',
            title: '닫기',
          },
        ],
      });

      return result === 'pressCancel';
    } else {
      return !window.confirm('확인: 닫기, 취소: 오늘하루 보지 않기');
    }
  };

  return {
    openHomeBanner,
  };
};
export default useHomeModal;
