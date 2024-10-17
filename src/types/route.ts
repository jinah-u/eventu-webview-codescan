import Message from './message';
import Header from './header';

namespace Route {
  export type DirectionType = 'left' | 'right' | 'up' | 'down' | 'none';
  export type EventType = 'push' | 'replace' | 'pop';

  export interface Data extends Header.State {
    eventType: EventType;
    path: string;
    direction: DirectionType;
    isBottomTab?: boolean;
    title?: string;
  }

  export type RouteNameType =
    | 'back'
    | 'home'
    | 'login'
    | 'search'
    | 'event'
    | 'feed'
    | 'mypage'
    | 'eventDetail'
    | 'eventReport'
    | 'eventRegister'
    | 'eventRegisterDetail'
    | 'eventModify'
    | 'notification'
    | 'luckyPrize'
    | 'luckyPrizeWinning'
    | 'luckyPrizeWinningDetail'
    | 'benefit'
    | 'attendance'
    | 'magazine'
    | 'magazineDetail'
    | 'todayOfMission'
    | 'friendInvite'
    | 'setting'
    | 'pushSetting'
    | 'accountManagement'
    | 'notice'
    | 'customerCenter'
    | 'terms'
    | 'termsDetail'
    | 'changePhoneNumber'
    | 'faq'
    | 'qna'
    | 'qnaWrite'
    | 'qnaDetail'
    | 'userProfile'
    | 'userProfileEdit'
    | 'pointHistory'
    | 'userClass'
    | 'brandPrize'
    | 'brandPrizeDetail'
    | 'interestBrandPrize'
    | 'monthlyEvent'
    | 'endline'
    | 'applyType'
    | 'popular'
    | 'popularTotal'
    | 'settingAccount'
    | 'eventAuthorProfile'
    | 'eventAuthorReport'
    | 'settingAccountPhone'
    | 'withdrawAccount';

  export type RouteOptionType = {
    overrides?: Partial<Message.RouteEvent>;
    pathParams?: { [key: string]: string | number };
    queryParams?: { [key: string]: string | number };
    state?: any;
  };
  export interface NavigateProps {
    pathname: RouteNameType;
    option?: RouteOptionType;
  }
}
export default Route;
