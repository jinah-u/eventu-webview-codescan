module Message {
  type MessageStateType = 'ready' | 'loading';
  type MessageType =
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
    | 'open-push-setting'
    | 'open-marketing-push'
    | 'open-service-push'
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
    | 'page-unblock';

  interface InitEvent {
    webViewHeight: number;
  }
  type RouteEvent = Route.Data;
  type ModalEvent = Modal.ModalData;
  type RequestStorageEvent = AppStorage.Request;
  type ResponseStorageEvent = AppStorage.Response;
  type ImageCropRequstEvent = ImageCropPicker.Request;
  type ImageCropResponseEvent = ImageOrVideo;
  interface ImageCropEvent {
    data: string;
    mime: string;
    path: string;
  }
  interface ErrorEvent {
    errCode: string;
    errMsg: string[];
  }
  interface FireBaseEvent {
    type: 'subscription' | '';
    data?: unknown;
  }
  interface ExternalBrowserEvent {
    url: string;
    value?: boolean;
  }
  interface AuthenticationEventData {
    os: string;
    token: string;
  }
  interface AuthorizationEvent {
    type: 'login' | 'logout' | 'refresh' | 'auto-login' | 'auto-logout';
    data?: AuthenticationEventData;
  }
  interface DeepLinkEvent {
    url: string;
  }
  interface LoadingEvent {
    type: 'show' | 'hide';
  }
  interface NotificationEvent {
    type: 'markAsRead';
    notificationId: string;
  }
  interface ShareSheetEvent {
    message: string;
  }
  interface FileDownEvent {
    url: string;
  }
  type MessagePayloadType =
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
    | ShareSheetEvent;
  type MessageOption = { isAsync: boolean };
  interface MessageData<PayloadType> {
    type: MessageType;
    payload: PayloadType;
  }
  interface MessageProps {
    resolveMessage: (messageData: MessageData) => void;
    rejectMessage: () => void;
  }
}
