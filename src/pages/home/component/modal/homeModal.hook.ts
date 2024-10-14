import { useModal } from 'hooks';
import { PostMessageService } from 'services';
import { Banner } from 'types/banner';

const useHomeModal = (service: PostMessageService) => {
  const { openAdvertise } = useModal(service);

  /**
   * @returns isCancel
   */
  const openHomeBanner = async (bannerList: Banner.Common[]) => {
    if (service.isWebView && bannerList.length > 0) {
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
