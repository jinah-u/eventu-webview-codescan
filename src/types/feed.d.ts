import { SearchEventResponse } from 'Search';

export type RandomColor = 'blue' | 'mint' | 'pink';

interface CardData {
  dataType: number; // 0: 이벤트, 1: 히든카드
  dataInfo: SearchEventResponse | number | null;
}

export interface HiddenCardItem {
  id: number;
  color: RandomColor;
  isGavePoint: boolean;
  isShow: boolean;
}
