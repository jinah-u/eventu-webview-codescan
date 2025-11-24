import { PostMessageService } from 'services';
import { messageStore } from 'stores';
import { deferred } from 'utils';
import { Message, Modal, ImageCrop } from 'types';
import { Analytics } from 'types/analytics';
import { Ad } from 'types/ad';

const usePostMessage = (service: PostMessageService) => {
  /* 메시지 서비스 인스턴스 생성 */
  const { postMessage, clearMessage } = messageStore(state => state);

  /* create deferred message function */
  const createDeferredMessage = <T>() => {
    const d = deferred<Message.MessageData<T>>();
    postMessage(
      {
        resolveMessage: clearMessage,
        rejectMessage: clearMessage,
      },
      d,
    );
    return d.promise;
  };
  /* 메시지 전송 함수 */
  const modal = async (payload: Modal.ModalData) => {
    service.postMessage<Modal.ModalData>({ type: 'modal', payload });
    return createDeferredMessage<Modal.ModalData>();
  };
  const route = (payload: Message.RouteEvent) => {
    service.postMessage({ type: 'route', payload });
  };
  const imgCrop = async (request: ImageCrop.ImageCropRequest) => {
    service.postMessage({ type: 'image-crop', payload: request });
    return createDeferredMessage<Message.ImageCropEvent>();
  };
  const storage = async (request: Message.RequestStorageEvent) => {
    service.postMessage({ type: 'storage', payload: request });
    return createDeferredMessage<Message.ResponseStorageEvent>();
  };
  const loading = (type: Message.LoadingEvent['type']) => {
    service.postMessage({ type: 'loading', payload: { type } });
  };
  const externalBrowser = (url: string) => {
    service.postMessage({ type: 'external-browser', payload: { url } });
    return createDeferredMessage<Message.ExternalBrowserEvent>();
  };
  const notification = (payload: Message.NotificationEvent) => {
    service.postMessage({ type: 'notification', payload });
  };
  const shareSheet = (payload: Message.ShareSheetEvent) => {
    service.postMessage({ type: 'share-sheet', payload });
  };
  const fileDown = (url: string) => {
    const payload: Message.FileDownEvent = {
      url: url,
    };
    service.postMessage({ type: 'file-down', payload });
    return createDeferredMessage<{ isSuccess: boolean }>();
  };
  const sendToError = (payload: Error) => {
    service.postMessage<Error>({ type: 'error', payload });
  };
  const logAnalyticsEvent = (event: Analytics.Event) => {
    service.postMessage({ type: 'log-analytics-event', payload: event });
  };
  const logAdEvent = (event: Ad.Event) => {
    service.postMessage({ type: 'log-ad-event', payload: event });
  };
  const checkPermission = (request: Message.CheckPermissionRequestEvent) => {
    service.postMessage({ type: 'check-permission', payload: request });
    return createDeferredMessage<Message.CheckPermissionResponseEvent>();
  };
  // const checkServicePush = () => {
  //   service.postMessage({ type: 'check-service-push', payload: {} });
  //   return createDeferredMessage<Message.CheckServicePushResponse>();
  // };
  // const updateServicePush = (subscribeYn: Message.UpdatePushEvent['subscribeYn']) => {
  //   service.postMessage({ type: 'update-service-push', payload: { subscribeYn } });
  //   return createDeferredMessage<Message.UpdatePushEvent>();
  // };
  const updateMarketingPush = (settingYn: Message.UpdatePushEvent['settingYn']) => {
    service.postMessage({ type: 'update-marketing-push', payload: { settingYn } });
    return createDeferredMessage<Message.UpdatePushEvent>();
  };
  const getAdid = () => {
    service.postMessage({ type: 'get-adid', payload: {} });
    return createDeferredMessage<Message.GetAdidEvent>();
  };
  const getAppInfo = () => {
    service.postMessage({ type: 'get-app-info', payload: {} });
    return createDeferredMessage<Message.GetAppInfoEvent>();
  };
  const showRewardVideo = (id: string, placementId: string) => {
    service.postMessage({ type: 'show-reward-video', payload: { id, placementId } });
  };
  const showAnimation = (url: string) => {
    service.postMessage({ type: 'show-animation', payload: { url } });
  };

  // Analytics 관련 함수들
  const setUserProperties = (payload: Analytics.SetUserPropertiesEvent) => {
    service.postMessage({
      type: 'set-user-properties',
      payload,
    });
  };

  const setUserProperty = (payload: Analytics.SetUserPropertyEvent) => {
    service.postMessage({
      type: 'set-user-property',
      payload,
    });
  };

  const unsetUserProperties = (payload: Analytics.UnsetUserPropertiesEvent) => {
    service.postMessage({
      type: 'unset-user-properties',
      payload,
    });
  };

  const clearAllUserProperties = (payload: Analytics.ClearAllUserPropertiesEvent) => {
    service.postMessage({
      type: 'clear-all-user-properties',
      payload,
    });
  };

  const resetUser = (payload: Analytics.ResetUserEvent) => {
    service.postMessage({
      type: 'reset-user',
      payload,
    });
  };

  return {
    route,
    modal,
    imgCrop,
    storage,
    loading,
    externalBrowser,
    notification,
    shareSheet,
    fileDown,
    sendToError,
    logAnalyticsEvent,
    logAdEvent,
    checkPermission,
    // checkServicePush,
    // updateServicePush,
    updateMarketingPush,
    getAdid,
    getAppInfo,
    showRewardVideo,
    showAnimation,
    // Analytics 관련 함수들
    setUserProperties,
    setUserProperty,
    unsetUserProperties,
    clearAllUserProperties,
    resetUser,
  };
};
export default usePostMessage;
