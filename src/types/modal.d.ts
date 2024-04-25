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
  type ModalData = DefaultModalData | AlertModalData | ConfirmModalData | SelectModalData;
  type ModalAction =
    | 'pressConfirm'
    | 'pressCancel'
    | 'pressPysicalBackBtn'
    | 'pressBanner'
    | 'pressSelectOption';
  interface ModalBtn {
    type: Button.EventUButtonType;
    text: string;
  }
  interface DefaultModalData {
    title?: string;
    mainImg?: string;
    description?: string[];
    /* RN에서 반환 시에 사용되는 변수 */
    modalAction?: ModalAction;
  }
  interface AlertModalData extends DefaultModalData {
    confirmBtn: ModalBtn;
  }
  interface ConfirmModalData extends DefaultModalData {
    confirmBtn: ModalBtn;
    cancelBtn: ModalBtn;
  }
  interface SelectModalData extends DefaultModalData {
    data: string[];
  }
}
