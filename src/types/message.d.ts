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
    | 'deep-link'
    | 'loading';
  type RouteEvent = Route.Data;
  type ModalEvent = Modal.ModalData;
  interface RequestStorageEvent {
    type: AppStorage.StorageEventType;
    data:
      | AppStorage.Request.SetStorageItem
      | AppStorage.Request.GetStorageItem
      | AppStorage.Request.RemoveStorageItem
      | AppStorage.Request.ClearStorage;
  }
  interface ResponseStorageEvent {
    type: AppStorage.StorageEventType;
    data:
      | AppStorage.Response.SetStorageItem
      | AppStorage.Response.GetStorageItem
      | AppStorage.Response.RemoveStorageItem
      | AppStorage.Response.ClearStorage;
  }
  interface ImageCropEvent {
    data?: string;
    mime?: string;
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
  type MessagePayloadType =
    | RouteEvent
    | ModalEvent
    | StorageEvent
    | ImageCropEvent
    | ErrorEvent
    | FireBaseEvent
    | ExternalBrowserEvent
    | AuthorizationEvent
    | DeepLinkEvent
    | LoadingEvent;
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
