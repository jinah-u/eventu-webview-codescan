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
  type ModalAction = 'pressConfirm' | 'pressCancel' | 'pressPysicalBackBtn' | 'pressBanner';
  interface ModalBtn {
    type: Button.EventUButtonType;
    text: string;
  }
  interface DefaultModalData {
    title?: string;
    mainImg?: string;
    description?: string[];
  }
  interface AlertModalData extends DefaultModalData {
    confirmBtn: ModalBtn;
  }
  interface ConfirmModalData extends DefaultModalData {
    confirmBtn: ModalBtn;
    cancelBtn: ModalBtn;
  }
  interface Response {
    modalAction: ModalAction;
  }
}
