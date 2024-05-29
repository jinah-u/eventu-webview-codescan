declare module Route {
  type DirectionType = 'left' | 'right' | 'up' | 'down' | 'none';
  type EventType = 'push' | 'replace' | 'pop';
  interface Data extends Header.State {
    eventType: EventType;
    path: string;
    direction: DirectionType;
    isBottomTab?: boolean;
    title?: string;
  }
  type RouteNameType =
    | 'back'
    | 'home'
    | 'login'
    | 'search'
    | 'event'
    | 'feed'
    | 'mypage'
    | 'eventDetail'
    | 'eventWrite'
    | 'notification'
    | 'luckyPrize'
    | 'benefit'
    | 'magazine'
    | 'magazineDetail'
    | 'todayOfMission'
    | 'inviteFriend'
    | 'setting'
    | 'pushSetting'
    | 'accountManagement'
    | 'notice'
    | 'customerCenter'
    | 'termsOfService'
    | 'changePhoneNumber'
    | 'qna'
    | 'qnaWrite'
    | 'qnaDetail'
    | 'userProfile'
    | 'userProfileEdit'
    | 'pointHistory'
    | 'userClass';
  interface NavigateProps {
    pathname: RouteNameType;
    option?: string;
  }
}
