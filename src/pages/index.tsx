import Home from './home/Home';
import FallbackError from './FallbackError';
// import { lazy } from 'react';
import Search from './search/Search';
import Notification from './notification/Notification';
// const Search = lazy(() => import('pages/search/Search'));
// const Notification = lazy(() => import('pages/notification/Notification'));

// event
import Event from 'pages/event/home/Event';
import EventDetail from 'pages/event/detail';
import EventWriteApplyUrl from 'pages/event/write/ApplyUrl';
import EventWriteDetail from 'pages/event/write/Detail';
import EventReport from 'pages/event/report';
import EndlineEvent from 'pages/event/EndlineEvent';
import BrandPrize from 'pages/event/BrandPrize';
import BrandPrizeDetail from 'pages/event/BrandPrizeDetail';
import ApplyTypeEvent from 'pages/event/ApplyTypeEvent';
import PopularBrandPrize from 'pages/event/PopularBrandPrize';
import PopularBrandPrizeTotal from 'pages/event/PopularBrandPrizeTotal';
import AuthorProfile from 'pages/event/author/Author';
import AuthorReport from 'pages/event/author/report/Report';
import MonthlyEvent from 'pages/monthlyEvent';
import MonthlyEventAddress from 'pages/monthlyEvent/address';
// const Event = lazy(() => import('pages/event/home/Event'));
// const EventDetail = lazy(() => import('pages/event/detail'));
// const EventWriteApplyUrl = lazy(() => import('pages/event/write/ApplyUrl'));
// const EventWriteDetail = lazy(() => import('pages/event/write/Detail'));
// const EventReport = lazy(() => import('pages/event/report'));
// const EndlineEvent = lazy(() => import('pages/event/EndlineEvent'));
// const BrandPrize = lazy(() => import('pages/event/BrandPrize'));
// const BrandPrizeDetail = lazy(() => import('pages/event/BrandPrizeDetail'));
// const ApplyTypeEvent = lazy(() => import('pages/event/ApplyTypeEvent'));
// const PopularBrandPrize = lazy(() => import('pages/event/PopularBrandPrize'));
// const PopularBrandPrizeTotal = lazy(() => import('pages/event/PopularBrandPrizeTotal'));
// const AuthorProfile = lazy(() => import('pages/event/author/Author'));
// const AuthorReport = lazy(() => import('pages/event/author/report/Report'));
// const MonthlyEvent = lazy(() => import('pages/monthlyEvent'));
// const MonthlyEventAddress = lazy(() => import('pages/monthlyEvent/address'));

// benefit
import Benefit from 'pages/benefit/home/Benefit';
import Attendance from 'pages/benefit/attendance/Attendance';
import FriendInvit from 'pages/benefit/friendInvit/FriendInvit';
import Magazine from 'pages/benefit/magazine/Magazine';
import MagazineDetail from 'pages/benefit/magazine/MagazineDetail';
import TodayOfMission from 'pages/benefit/todayOfMission/TodayOfMission';
import Drawing from 'pages/benefit/drawing/Drawing';
import WinningList from 'pages/benefit/drawing/winning/WinningList';
import WinningDetail from 'pages/benefit/drawing/winning/WinningDetail';
// const Benefit = lazy(() => import('pages/benefit/home/Benefit'));
// const Attendance = lazy(() => import('pages/benefit/attendance/Attendance'));
// const FriendInvit = lazy(() => import('pages/benefit/friendInvit/FriendInvit'));
// const Magazine = lazy(() => import('pages/benefit/magazine/Magazine'));
// const MagazineDetail = lazy(() => import('pages/benefit/magazine/MagazineDetail'));
// const TodayOfMission = lazy(() => import('pages/benefit/todayOfMission/TodayOfMission'));
// const Drawing = lazy(() => import('pages/benefit/drawing/Drawing'));
// const WinningList = lazy(() => import('pages/benefit/drawing/winning/WinningList'));
// const WinningDetail = lazy(() => import('pages/benefit/drawing/winning/WinningDetail'));
// mypage
import Mypage from 'pages/mypage/mypage/Mypage';
import InterestBrandPrize from 'pages/mypage/interestBrandPrize/InterestBrandPrize';
import PointHistory from 'pages/mypage/pointHistory/PointHistory';
import MemberClass from 'pages/mypage/memberClass/MemberClass';
import Setting from 'pages/mypage/setting/setting/Setting';
import Faq from 'pages/mypage/setting/faq/Faq';
import Notice from 'pages/mypage/setting/notice/Notice';
import Qna from 'pages/mypage/setting/qna/Qna';
import QnaDetail from 'pages/mypage/setting/qnaDetail/QnaDetail';
import QnaWrite from 'pages/mypage/setting/qnaWrite/QnaWrite';
import Terms from 'pages/mypage/setting/terms/Terms';
import TermsDetail from 'pages/mypage/setting/termsDetail/TermsDetail';
import MyProfile from 'pages/mypage/mypage/myProfile';
import Account from 'pages/mypage/setting/account/Account';
import AccountPhone from 'pages/mypage/setting/account/phone/Phone';
import AccountWithdraw from 'pages/mypage/setting/account/withdraw/Withdraw';

// const Mypage = lazy(() => import('pages/mypage/mypage/Mypage'));
// const InterestBrandPrize = lazy(() => import('pages/mypage/interestBrandPrize/InterestBrandPrize'));
// const PointHistory = lazy(() => import('pages/mypage/pointHistory/PointHistory'));
// const MemberClass = lazy(() => import('pages/mypage/memberClass/MemberClass'));
// const Setting = lazy(() => import('pages/mypage/setting/setting/Setting'));
// const Faq = lazy(() => import('pages/mypage/setting/faq/Faq'));
// const Notice = lazy(() => import('pages/mypage/setting/notice/Notice'));
// const Qna = lazy(() => import('pages/mypage/setting/qna/Qna'));
// const QnaDetail = lazy(() => import('pages/mypage/setting/qnaDetail/QnaDetail'));
// const QnaWrite = lazy(() => import('pages/mypage/setting/qnaWrite/QnaWrite'));
// const Terms = lazy(() => import('pages/mypage/setting/terms/Terms'));
// const TermsDetail = lazy(() => import('pages/mypage/setting/termsDetail/TermsDetail'));
// const MyProfile = lazy(() => import('pages/mypage/mypage/myProfile'));
// const Account = lazy(() => import('pages/mypage/setting/account/Account'));
// const AccountPhone = lazy(() => import('pages/mypage/setting/account/phone/Phone'));
// const AccountWithdraw = lazy(() => import('pages/mypage/setting/account/withdraw/Withdraw'));

import EventHub from './eventHub/EventHub';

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
  EventHub,
};
