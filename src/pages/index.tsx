import Home from './home/Home';
import FallbackError from './FallbackError';
import { lazy } from 'react';

const Search = lazy(() => import('pages/search/Search'));

const Notification = lazy(() => import('pages/notification/Notification'));

// event
const Event = lazy(() => import('pages/event/home/Event'));
const EventDetail = lazy(() => import('pages/event/detail'));
const EventWriteApplyUrl = lazy(() => import('pages/event/write/ApplyUrl'));
const EventWriteDetail = lazy(() => import('pages/event/write/Detail'));
const EventReport = lazy(() => import('pages/event/report'));
const EndlineEvent = lazy(() => import('pages/event/EndlineEvent'));
const BrandPrize = lazy(() => import('pages/event/BrandPrize'));
const BrandPrizeDetail = lazy(() => import('pages/event/BrandPrizeDetail'));
const ApplyTypeEvent = lazy(() => import('pages/event/ApplyTypeEvent'));
const PopularBrandPrize = lazy(() => import('pages/event/PopularBrandPrize'));
const PopularBrandPrizeTotal = lazy(() => import('pages/event/PopularBrandPrizeTotal'));
const AuthorProfile = lazy(() => import('pages/event/author/Author'));
const AuthorReport = lazy(() => import('pages/event/author/report/Report'));
const MonthlyEvent = lazy(() => import('pages/monthlyEvent'));
const MonthlyEventAddress = lazy(() => import('pages/monthlyEvent/address'));

// benefit
const Benefit = lazy(() => import('pages/benefit/home/Benefit'));
const Attendance = lazy(() => import('pages/benefit/attendance/Attendance'));
const FriendInvit = lazy(() => import('pages/benefit/friendInvit/FriendInvit'));
const Magazine = lazy(() => import('pages/benefit/magazine/Magazine'));
const MagazineDetail = lazy(() => import('pages/benefit/magazine/MagazineDetail'));
const TodayOfMission = lazy(() => import('pages/benefit/todayOfMission/TodayOfMission'));
const Drawing = lazy(() => import('pages/benefit/drawing/Drawing'));
const WinningList = lazy(() => import('pages/benefit/drawing/winning/WinningList'));
const WinningDetail = lazy(() => import('pages/benefit/drawing/winning/WinningDetail'));
// mypage
const Mypage = lazy(() => import('pages/mypage/mypage/Mypage'));
const InterestBrandPrize = lazy(() => import('pages/mypage/interestBrandPrize/InterestBrandPrize'));
const PointHistory = lazy(() => import('pages/mypage/pointHistory/PointHistory'));
const MemberClass = lazy(() => import('pages/mypage/memberClass/MemberClass'));
const Setting = lazy(() => import('pages/mypage/setting/setting/Setting'));
const Faq = lazy(() => import('pages/mypage/setting/faq/Faq'));
const Notice = lazy(() => import('pages/mypage/setting/notice/Notice'));
const Qna = lazy(() => import('pages/mypage/setting/qna/Qna'));
const QnaDetail = lazy(() => import('pages/mypage/setting/qnaDetail/QnaDetail'));
const QnaWrite = lazy(() => import('pages/mypage/setting/qnaWrite/QnaWrite'));
const Terms = lazy(() => import('pages/mypage/setting/terms/Terms'));
const TermsDetail = lazy(() => import('pages/mypage/setting/termsDetail/TermsDetail'));
const MyProfile = lazy(() => import('pages/mypage/mypage/myProfile'));
const Account = lazy(() => import('pages/mypage/setting/account/Account'));
const AccountPhone = lazy(() => import('pages/mypage/setting/account/phone/Phone'));
const AccountWithdraw = lazy(() => import('pages/mypage/setting/account/withdraw/Withdraw'));

export {
  Home,
  FallbackError,
  Search,
  Notification,
  // event
  Event,
  EventDetail,
  EventWriteApplyUrl,
  EventWriteDetail,
  EventReport,
  MonthlyEvent,
  MonthlyEventAddress,
  EndlineEvent,
  BrandPrize,
  BrandPrizeDetail,
  ApplyTypeEvent,
  PopularBrandPrize,
  PopularBrandPrizeTotal,
  AuthorProfile,
  AuthorReport,
  // benefit
  Benefit,
  Attendance,
  FriendInvit,
  Magazine,
  MagazineDetail,
  TodayOfMission,
  Drawing,
  WinningList,
  WinningDetail,
  // mypage
  Mypage,
  InterestBrandPrize,
  PointHistory,
  MemberClass,
  Setting,
  Faq,
  Notice,
  Qna,
  QnaDetail,
  QnaWrite,
  Terms,
  TermsDetail,
  MyProfile,
  Account,
  AccountPhone,
  AccountWithdraw,
};
