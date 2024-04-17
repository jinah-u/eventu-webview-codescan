declare module Modal {
  type ModalType =
    | 'alert'
    | 'confirm'
    | 'event'
    | 'exit'
    | 'calender'
    | 'point'
    | 'lucky-prize'
    | 'notification'
    | 'select';
  type ModalData = DefaultModalData;
  interface ModalBtn {
    type: Button.EventUButtonType;
    text: string;
  }
  interface DefaultModalData {
    title?: string;
    mainImg?: string;
    description?: string[];
    modalAction?: ModalAction;
  }
  interface AlertModalData extends DefaultModalData {}
  interface ConfirmModalData extends DefaultModalData {}
}
