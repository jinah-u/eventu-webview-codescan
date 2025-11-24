import ImageCrop from './imageCrop';
import Modal from './modal';
import Route from './route';
import AppStorage from './appStorage';
import { Analytics } from './analytics';
import { RewardVideoStatus } from 'hooks/useAdpopcorn';
import { AppInfo } from './appInfo';

namespace Message {
  export type MessageType =
    | 'init'
    | 'route'
    | 'error'
    | 'modal'
    | 'storage'
    | 'image-crop'
    | 'fire-base'
    | 'external-browser'
    | 'authorization'
    | 'deep-link'
    | 'loading'
    | 'notification'
    | 'file-down'
    | 'pass-phone'
    | 'log-in'
    | 'log-out'
    | 'access-token'
    | 'refresh-token'
    | 'share-sheet'
    | 'more-menu'
    // | 'open-push-setting'
    | 'open-marketing-push'
    | 'update-marketing-push'
    // | 'check-service-push'
    | 'open-service-push'
    // | 'update-service-push'
    | 'open-window'
    | 'navigate'
    | 'close-page'
    | 'open-image'
    | 'toast'
    | 'toast-link'
    | 'disable-scroll'
    | 'block'
    | 'enable-scroll'
    | 'enable-pull-request'
    | 'disable-pull-request'
    | 'post-code'
    | 'wanna-go-back'
    | 'dont-go-back'
    | 'profile-image'
    | 'page-block'
    | 'page-unblock'
    | 'open-point-card'
    | 'open-point-card-complete'
    | 'log-analytics-event'
    | 'log-ad-event'
    | 'keyboard'
    | 'check-permission'
    | 'open-native-setting'
    | 'open-offerwall'
    | 'get-adid'
    | 'get-app-info'
    | 'show-reward-video'
    | 'reward-video-closed'
    | 'show-animation'
    | 'squeeze-page'
    | 'keyboard-visible'
    | 'set-user-properties'
    | 'set-user-property'
    | 'unset-user-properties'
    | 'clear-all-user-properties'
    | 'reset-user';

  export interface InitEvent {
    webViewHeight: number;
  }
  export type RouteEvent = Route.Data;
  export type ModalEvent = Modal.ModalData;
  export type RequestStorageEvent = AppStorage.Request;
  export type ResponseStorageEvent = AppStorage.Response;
  export type ImageCropRequstEvent = ImageCrop.ImageCropRequest;
  export type ImageCropResponseEvent = ImageCrop.ImageCropResponse;
  export interface ImageCropEvent {
    data: string;
    mime: string;
    path: string;
  }
  export interface ErrorEvent {
    errCode: string;
    errMsg: string[];
  }
  export interface FireBaseEvent {
    type: 'subscription' | '';
    data?: unknown;
  }
  export interface ExternalBrowserEvent {
    url: string;
    value?: boolean;
  }
  export interface AuthenticationEventData {
    os: string;
    token: string;
  }
  export interface AuthorizationEvent {
    type: 'login' | 'logout' | 'refresh' | 'auto-login' | 'auto-logout';
    data?: AuthenticationEventData;
  }
  export interface DeepLinkEvent {
    url: string;
  }
  export interface LoadingEvent {
    type: 'show' | 'hide';
  }
  export interface NotificationEvent {
    type: 'markAsRead';
    notificationId: string;
  }
  export interface ShareSheetEvent {
    message: string;
  }
  export interface FileDownEvent {
    url: string;
  }
  export interface ToastEvent {
    text: string;
    text1?: string;
    text2?: string;
    url?: string;
    position?: 'top' | 'bottom';
  }
  export interface KeyboardEvent {
    height?: number;
    isVisible: boolean;
  }
  export interface CheckPermissionRequestEvent {
    group: 'storage' | 'notification';
  }
  export interface CheckPermissionResponseEvent {
    status: 'unavailable' | 'blocked' | 'denied' | 'granted' | 'limited';
  }
  export interface CheckServicePushResponse {
    status: 'Y' | 'N';
  }
  export interface UpdatePushEvent {
    settingYn: 'Y' | 'N';
  }
  export interface GetAdidEvent {
    id: string | null;
  }
  export type GetAppInfoEvent = AppInfo;
  export interface RewardVideoShowEvent {
    id: string;
    placementId: string;
  }

  export interface RewardVideoCloseEvent {
    id: string;
    status: RewardVideoStatus;
  }

  export type MessagePayloadType =
    | InitEvent
    | RouteEvent
    | ModalEvent
    | StorageEvent
    | ImageCropEvent
    | ErrorEvent
    | FireBaseEvent
    | ExternalBrowserEvent
    | AuthorizationEvent
    | DeepLinkEvent
    | LoadingEvent
    | ShareSheetEvent
    | ToastEvent
    | Analytics.Event
    | KeyboardEvent
    | RewardVideoCloseEvent;

  export type MessageOption = { isAsync: boolean };
  export interface MessageData<PayloadType> {
    type: MessageType;
    payload: PayloadType;
  }
  export interface MessageProps {
    resolveMessage: (messageData: MessageData<any>) => void;
    rejectMessage: () => void;
  }
  export interface ShowAnimationEvent {
    url: string;
  }
}
export default Message;
