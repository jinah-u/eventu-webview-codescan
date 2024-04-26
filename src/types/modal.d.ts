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
  type DescriptionType = {
    content: string;
    fontSize?: number;
    color?: string;
    fontWeight?: number;
  };
  type ModalData = {
    modalType: ModalType;
    title?: string;
    mainImg?: string;
    description?: DescriptionType[];
    selectOptions?: string[];
    selectedOption?: string;
    btns?: ModalBtn[];
    value?: string;
  };
  type ModalAction =
    | 'pressConfirm'
    | 'pressCancel'
    | 'pressPysicalBackBtn'
    | 'pressBanner'
    | 'pressBackground'
    | 'pressSelectOption'
    | number
    | string;
  interface ModalProps extends ModalData {
    width?: number;
    height?: number;
    contentContainerStyle?: StyleProp<ViewStyle>;
    onPressConfirm?: () => void;
    onPressCancel?: () => void;
    onPressPysicalBackBtn?: () => void;
    onPressBanner?: () => void;
    onPressSelectOption?: (option: string) => void;
    onPressBackground?: () => void;
  }
  interface ModalBtn {
    btnType: Button.EventUButtonType;
    title: string;
  }
  type AlertModalData = Pick<ModalData, 'title' | 'description' | 'btns'>;
  type SelectModalData = Pick<ModalData, 'selectOptions' | 'selectedOption'>;
  type EventModalData = Pick<ModalData, 'title' | 'description'>;
}
