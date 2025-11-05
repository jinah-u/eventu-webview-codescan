import { CSSProperties } from 'react';
import Banner from './banner';
import LuckyPrize from './luckyPrize';
import { StyleProp, ViewStyle } from 'react-native';

namespace Modal {
  export type ModalType =
    | 'alert'
    | 'confirm'
    | 'event'
    | 'exit'
    | 'date-picker'
    | 'point'
    | 'lucky-prize'
    | 'notification'
    | 'advertise'
    | 'select'
    | 'update'
    | 'apply-complete'
    | 'marketing-agree';
  export type DescriptionType = {
    content: string;
    fontSize?: CSSProperties['fontSize'];
    fontWeight?: CSSProperties['fontWeight'];
    fontFamily?: CSSProperties['fontFamily'];
    color?: CSSProperties['color'];
    textDecoration?: string;
    linkUri?: string;
    // --- 하이라이트 기능 추가 ---
    /**
     * content 문자열 내에서 강조하고 싶은 특정 단어 또는 구문
     */
    highlightWord?: string;
    /**
     * highlightWord에 적용할 글자 색상
     */
    highlightColor?: CSSProperties['color'];
  };
  export type ModalData = {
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
    bannerList?: Banner.Common[];
    // for luckyPrize
    luckyPrize?: LuckyPrize.Data;
    // for datePicker
    enabledFromDate?: string;
    enabledToDate?: string;
    imgUrl?: string;
  };
  export type ModalAction =
    | 'pressConfirm'
    | 'pressCancel'
    | 'pressPysicalBackBtn'
    | 'pressBanner'
    | 'pressBackground'
    | 'pressSelectOption'
    | 'openExternalBrowser'
    | 'canNotOpenExternalBrowser'
    | 'pressHardwareBack'
    | string
    | number
    | LuckyPrize.Data;
  export interface ModalProps extends ModalData {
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
  export interface ModalBtn {
    btnType: Button.EventUButtonType;
    title: string;
  }
  export type AlertModalData = Required<Pick<ModalData, 'title' | 'description' | 'btns'>> &
    Pick<ModalData, 'imgUrl'>;
  export type SelectModalData = Pick<ModalData, 'selectOptions' | 'selectedOption'>;
  export type EventModalData = Pick<ModalData, 'title' | 'description' | 'url'>;
  export type ExitModalData = Pick<ModalData, 'title' | 'description' | 'btns'>;
  export type NotificationModalData = Pick<ModalData, 'title' | 'description' | 'mainImg' | 'btns'>;
  export type AdvertiseModalData = Pick<ModalData, 'btns' | 'bannerList'>;
  export type LuckyPrizeModalData = Pick<ModalData, 'title' | 'luckyPrize'>;
  export type MarketingAgreeModalData = Pick<ModalData, 'btns'>;
  export type DatePickerModalData = Pick<
    ModalData,
    'value' | 'btns' | 'enabledFromDate' | 'enabledToDate'
  >;
}
export default Modal;
