declare module Message {
  type MessageType =
    | 'route'
    | 'error'
    | 'modal'
    | 'storage'
    | 'image-crop'
    | 'fire-base'
    | 'external-browser'
    | 'authorization'
    | 'deep-link';
  interface RouteEvent {
    type: 'go-back' | 'go-forward' | 'to';
    navigateUrl: string;
    headerType: string;
    headerTitle: string;
  }
  type ModalEvent = Modal.ModalData;
  interface StorageEvent {
    type: AppStorage.StorageEventType;
    key?: AppStorage.StorageKey;
    data?: unknown;
  }
  interface ImageCropEvent {
    type: 'crop' | 'cancel';
    data?: Base64Image;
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
    type: 'open' | 'close';
    url: string;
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
  type MessagePayloadType =
    | RouteEvent
    | ModalEvent
    | StorageEvent
    | ImageCropEvent
    | ErrorEvent
    | FireBaseEvent
    | ExternalBrowserEvent
    | AuthorizationEvent;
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
