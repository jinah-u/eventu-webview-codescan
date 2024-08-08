import { SearchEventResponse } from 'Search';

export type RandomColor = 'blue' | 'mint' | 'pink';

interface CardData {
  dataType: number; // 0: 이벤트, 1: 히든카드
  dataInfo: SearchEventResponse | number;
}

export interface HiddenCardItem extends Advertise {
  color: RandomColor;
  isGavePoint: boolean;
  isShow: boolean;
}

export interface Advertise {
  id: number;
  url: string;
}
