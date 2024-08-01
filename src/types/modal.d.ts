declare module Modal {
  type ModalType =
    | 'alert'
    | 'confirm'
    | 'event'
    | 'exit'
    | 'date-picker'
    | 'point'
    | 'lucky-prize'
    | 'notification'
    | 'advertise'
    | 'select';
  type DescriptionType = {
    content: string;
    fontSize?: CSSProperties['fontSize'];
    fontWeight?: CSSProperties['fontWeight'];
    fontFamily?: CSSProperties['fontFamily'];
    color?: CSSProperties['color'];
  };
  type ModalData = {
    modalType: ModalType;
    title?: DescriptionType[];
    mainImg?: string;
    description?: DescriptionType[];
    selectOptions?: string[];
    selectedOption?: string;
    btns?: ModalBtn[];
    url?: string;
    value?: string;
    // for banner
    bannerList?: Banner.Item[];
    // for luckyPrize
    luckyPrize?: LuckyPrize.Data;
    // for datePicker
    enabledFromDate?: string;
    enabledToDate?: string;
  };
  type ModalAction =
    | 'pressConfirm'
    | 'pressCancel'
    | 'pressPysicalBackBtn'
    | 'pressBanner'
    | 'pressBackground'
    | 'pressSelectOption'
    | 'openExternalBrowser'
    | 'canNotOpenExternalBrowser'
    | string
    | number
    | LuckyPrize.Data;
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
    onOpenExternalBrowser?: () => void;
    canNotOpenExternalBrowser?: () => void;
    onPressDatePick?: (date: string) => void;
    onPressLuckyPrizeApply?: (apply: LuckyPrize.Data) => void;
  }
  interface ModalBtn {
    btnType: Button.EventUButtonType;
    title: string;
  }
  type AlertModalData = Required<Pick<ModalData, 'title' | 'description' | 'btns'>>;
  type SelectModalData = Pick<ModalData, 'selectOptions' | 'selectedOption'>;
  type EventModalData = Pick<ModalData, 'title' | 'description' | 'url'>;
  type ExitModalData = Pick<ModalData, 'title' | 'description' | 'btns'>;
  type NotificationModalData = Pick<ModalData, 'title' | 'description' | 'mainImg' | 'btns'>;
  type AdvertiseModalData = Pick<ModalData, 'btns' | 'bannerList'>;
  type LuckyPrizeModalData = Pick<ModalData, 'title' | 'luckyPrize'>;
  type DatePickerModalData = Pick<ModalData, 'value' | 'btns' | 'enabledFromDate', 'enabledToDate'>;
}
