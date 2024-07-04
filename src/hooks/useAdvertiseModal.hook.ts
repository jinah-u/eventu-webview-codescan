import { PostMessageService } from 'services';
import useModal from './useModal.hook';
import useAppStorage from './useAppStorage.hook';
import dayjs from 'dayjs';
import { dateTimeUtils } from 'utils';

const useAdvertiseModal = (service: PostMessageService) => {
  const { openAdvertise } = useModal(service);
  const { getItem, setItem } = useAppStorage();

  const tomorrowZero = dateTimeUtils.toZero(dayjs().add(1, 'day'));
  const appStorageKey = 'dontShowBannerUntil';

  const open = async () => {
    let storageValue = service.isWebView
      ? await getItem(appStorageKey)
      : localStorage.getItem(appStorageKey);

    let dontShowUntil = !!storageValue ? dayjs.unix(Number(storageValue)) : undefined;
    if (!!dontShowUntil && !dayjs().isAfter(dontShowUntil)) {
      return;
    }

    if (service.isWebView) {
      const modalResult = await openAdvertise({
        // todo: 배너 리스트 함께 송신
        bannerList: [],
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
      if (modalResult === 'pressCancel') {
        await setItem(appStorageKey, tomorrowZero.unix().toString());
      }
    } else {
      const modalResult = !window.confirm('광고 모달 (취소 - 오늘하루 보지 않기)');
      if (!modalResult) {
        localStorage.setItem(appStorageKey, tomorrowZero.unix().toString());
      }
    }
  };

  return { open };
};

export default useAdvertiseModal;
