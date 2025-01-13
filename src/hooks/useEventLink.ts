import { PostMessageService } from 'services';
import useModal from './useModal.hook';
import usePostMessage from './usePostMessage.hook';
import useAppStorage from './useAppStorage.hook';
import dayjs from 'dayjs';
import { eventUColor } from 'constants/colors';
import { AppStorage } from 'types';
import useWindowOpenNavigate from './useWindowOpenNavigate.hook';

const EVENT_LINK_STORAGE_KEY: AppStorage.StorageKey = 'eventLink';
const EVENT_LINK_MODAL_OPEN_LIMIT = 2;

/**
 * 이벤트 참여하기 (링크) 정책
 * https://www.notion.so/datau/04-00-a47e11d9c24243c69954d46d713ce589?pvs=4#e90b7b7d65bf46ce9df8f3f7af2db318
 */
export const useEventLink = (service: PostMessageService) => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const { isWebView } = service;

  const appStorage = useAppStorage();
  const { externalBrowser: openEvent } = usePostMessage(service);
  const { openEvent: openEventWithModal } = useModal(service);
  const { openNavigate } = useWindowOpenNavigate();

  const _openEvent = async (eventUrl: string) => {
    if (isWebView) {
      const result = await openEvent(eventUrl);
      return !!result.payload.value;
    } else {
      openNavigate(eventUrl);
      return true;
    }
  };

  const _openEventWithModal = async (eventUrl: string, eventNm: string) => {
    //firebase analytics 이벤트 상세정보에서 참여하기 버튼 클릭 후 안내팝업 발생 시
    logAnalyticsEvent({
      eventName: 'event_view_notice_popup',
      params: { event: eventNm },
    });

    if (isWebView) {
      const result = await openEventWithModal({
        title: [{ content: '이벤트U는 이벤트 중개 앱이에요', fontSize: 18, fontWeight: 700 }],
        description: [
          {
            content:
              '이벤트U는 이벤트 사이트를 연결해주는 앱으로서 연결된 사이트를 통해 이벤트 참여 시, 필요한 개인정보 입력으로 발생되는 모든 책임은 본인에게 있습니다. 이벤트 참여 시 이 점을 유의해주시기 바랍니다.',
            color: eventUColor.black80,
            fontSize: 12,
            fontWeight: 400,
          },
          {
            content:
              '이벤트U는 앱 상으로 사용자의 주민등록번호, 계좌번호, 계좌 비밀번호, 보안카드 등의 정보를 요구하지 않습니다.',
            color: eventUColor.red50,
            fontSize: 12,
            fontWeight: 400,
          },
          {
            content: '이벤트 페이지로 이동할게요',
            color: eventUColor.black40,
            fontSize: 12,
            fontWeight: 400,
          },
        ],
        url: eventUrl,
      });

      return result === 'pressExternalBrowser';
    } else {
      window.confirm('이벤트U는 이벤트 중개 앱이에요');
      return true;
    }
  };

  const open = async (eventUrl: string, eventNm: string) => {
    // 이벤트 링크이동 이력 데이터를 스토리지에서 조회
    const storageRaw = isWebView
      ? await appStorage.getItem(EVENT_LINK_STORAGE_KEY)
      : localStorage.getItem(EVENT_LINK_STORAGE_KEY);
    const storageData: AppStorage.EventLinkData = (() =>
      storageRaw
        ? JSON.parse(storageRaw as string)
        : {
            timestamp: dayjs().unix(),
            linkCount: 0,
          })();

    const isTodayData = dayjs.unix(storageData.timestamp).isToday();
    const isOpenDirect = isTodayData && storageData.linkCount >= EVENT_LINK_MODAL_OPEN_LIMIT;

    const hasOpened = isOpenDirect
      ? await _openEvent(eventUrl)
      : await _openEventWithModal(eventUrl, eventNm);

    if (hasOpened) {
      const newData: AppStorage.EventLinkData = isTodayData
        ? {
            timestamp: dayjs().unix(),
            linkCount: storageData.linkCount + 1,
          }
        : {
            timestamp: dayjs().unix(),
            linkCount: 1,
          };
      const newDataRaw = JSON.stringify(newData);

      isWebView
        ? await appStorage.setItem(EVENT_LINK_STORAGE_KEY, newDataRaw)
        : localStorage.setItem(EVENT_LINK_STORAGE_KEY, newDataRaw);
    }

    return hasOpened;
  };

  return { open };
};
