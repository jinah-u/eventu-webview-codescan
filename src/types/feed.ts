import Search from './search';

namespace Feed {
  export type RandomColor = 'blue' | 'purple' | 'pink';

  export interface CardData {
    dataType: number; // 0: 이벤트, 1: 히든카드
    dataInfo: Search.SearchEventResponse | number | null;
  }

  export interface HiddenCardItem {
    id: number;
    color: RandomColor;
    isGavePoint: boolean;
    isShow: boolean;
    point?: number;
  }

  export type InterestData = {
    yn: 'Y' | 'N';
    count: number;
  };
}

export default Feed;
