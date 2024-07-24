import { usePostMessage } from 'hooks';
import { useNavigate } from 'react-router-dom';
import { PostMessageService } from 'services';
import useRouteInterceptor from './useRouteInterceptor';

const useRoute = () => {
  const service = new PostMessageService();
  const { route } = usePostMessage(service);
  const { interceptAsync } = useRouteInterceptor();

  const to = useNavigate();
  const navigate = ({ pathname, option }: Route.NavigateProps) => {
    let returnData: Message.RouteEvent;
    switch (pathname) {
      case 'back':
        returnData = {
          path: '/',
          eventType: 'pop',
          direction: 'right',
          isHeader: true,
        };
        break;
      case 'mypage':
        returnData = {
          path: '/mypage',
          title: '마이페이지',
          eventType: 'push',
          direction: 'left',
          isBottomTab: true,
          isHeader: true,
          leftBtn: { type: 'back' },
          rightBtn: { type: 'setting' },
        };
        break;
      case 'event':
        returnData = {
          path: '/event',
          title: '이벤트',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'notification' },
          rightBtn: { type: 'search' },
          isHeader: true,
          isBottomTab: true,
        };
        break;
      case 'eventDetail':
        returnData = {
          path: '/event/:eventId',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: false,
          isBottomTab: false,
        };
        break;
      case 'eventRegister':
        returnData = {
          path: '/event/0/register',
          title: '이벤트 글쓰기',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'eventRegisterDetail':
        returnData = {
          path: '/event/0/register/detail',
          title: '이벤트 글쓰기',
          eventType: 'replace',
          direction: 'left',
          leftBtn: { type: 'back' },
          rightBtn: { type: 'temp-save', title: '임시 저장' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'eventModify':
        returnData = {
          path: '/event/:eventId/modify',
          title: '이벤트 글쓰기',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'eventReport':
        returnData = {
          path: '/event/:eventId/report',
          title: ' ',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'eventAuthorProfile':
        returnData = {
          path: '/event/author/:memberId',
          eventType: 'push',
          direction: 'left',
          title: ' ',
          leftBtn: { type: 'back' },
          rightBtn: { type: 'more' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'eventAuthorReport':
        returnData = {
          path: '/event/author/:memberId/report',
          eventType: 'push',
          direction: 'left',
          title: ' ',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'interestBrandPrize':
        returnData = {
          path: '/mypage/interest-brand-prize',
          title: '관심 브랜드/경품',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'attendance':
        returnData = {
          path: '/benefit/attendance',
          title: '출석체크',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'todayOfMission':
        returnData = {
          path: '/benefit/today-of-mission',
          title: '오늘의 미션',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'friendInvite':
        returnData = {
          path: '/benefit/invite',
          title: '친구 초대',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'magazine':
        returnData = {
          path: '/benefit/magazine',
          title: '매거진',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'magazineDetail':
        returnData = {
          path: '/benefit/magazine/:magazineId',
          title: '매거진',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'luckyPrize':
        returnData = {
          path: '/benefit/drawing',
          title: '행운경품',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          rightBtn: { type: 'winning-history' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'luckyPrizeWinning':
        returnData = {
          path: '/benefit/drawing/winning',
          title: '당첨내역',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          rightBtn: { type: 'home' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'luckyPrizeWinningDetail':
        returnData = {
          path: '/benefit/drawing/winning/:winningId',
          title: ' ',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'brandPrize':
        returnData = {
          path: '/event/brand-prize',
          title: '브랜드/경품',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          rightBtn: { type: 'home' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'brandPrizeDetail':
        returnData = {
          path: '/event/brand-prize/:keywordId',
          title: '브랜드/경품',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          rightBtn: { type: 'home' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'endline':
        returnData = {
          path: '/event/endline',
          title: '마감임박 이벤트',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'applyType':
        returnData = {
          path: '/event/apply-type',
          title: '참여별 이벤트',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          rightBtn: { type: 'search' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'popular':
        returnData = {
          path: '/event/popular/:keywordId',
          title: '인기 브랜드/경품',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'popularTotal':
        returnData = {
          path: '/event/popular/total',
          title: '참여별 이벤트',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          rightBtn: { type: 'search' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'monthlyEvent':
        returnData = {
          path: '/monthly-event/:status/:eventId',
          title: '경품이벤트',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'setting':
        returnData = {
          path: '/mypage/setting',
          title: '설정',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'settingAccount':
        returnData = {
          path: '/mypage/setting/account',
          title: '계정관리',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'settingAccountPhone':
        returnData = {
          path: '/mypage/setting/phone',
          title: '휴대폰 번호',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'withdrawAccount':
        returnData = {
          path: '/mypage/setting/withdraw',
          title: '회원탈퇴',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'notice':
        returnData = {
          path: '/mypage/setting/notice',
          title: '공지사항',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'terms':
        returnData = {
          path: '/mypage/setting/terms',
          title: '약관 및 정책',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'termsDetail':
        returnData = {
          path: '/mypage/setting/terms/:termsCd',
          title: '약관 및 정책',
          eventType: 'push',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'faq':
        returnData = {
          path: '/mypage/setting/faq',
          eventType: 'push',
          title: '고객센터',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'qna':
        returnData = {
          path: '/mypage/setting/qna',
          eventType: 'push',
          title: '1:1 문의',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'qnaDetail':
        returnData = {
          path: '/mypage/setting/qna/:qnaId',
          eventType: 'push',
          title: '1:1 문의',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'qnaWrite':
        returnData = {
          path: '/mypage/setting/qna/0',
          eventType: 'push',
          title: '1:1 문의',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'userProfileEdit':
        returnData = {
          path: '/mypage/profile',
          eventType: 'push',
          title: '프로필 관리',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'pointHistory':
        returnData = {
          path: '/mypage/point-history',
          eventType: 'push',
          title: '포인트',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      case 'userClass':
        returnData = {
          path: '/mypage/member-class',
          eventType: 'push',
          title: '회원등급',
          direction: 'left',
          leftBtn: { type: 'back' },
          isHeader: true,
          isBottomTab: false,
        };
        break;
      default:
        returnData = {
          path: '/',
          eventType: 'push',
          direction: 'left',
          isBottomTab: true,
          isHeader: true,
          leftBtn: { type: 'notification' },
          rightBtn: { type: 'search' },
        };
    }

    if (option) {
      if (option.overrides) {
        returnData = Object.assign(returnData, option.overrides);
      }

      if (option.pathParams) {
        /**
         * convert /:key to /value
         */
        for (let key in option.pathParams) {
          returnData.path = returnData.path.replaceAll(
            new RegExp(`\\/:${key}`, 'g'),
            `/${option.pathParams[key]}`,
          );
        }
      }

      if (option.queryParams) {
        const keys = Object.keys(option.queryParams);
        returnData.path += '?' + keys.map(key => key + '=' + option.queryParams![key]).join('&');
      }
    }

    interceptAsync(returnData).then(routeData => {
      if (!!routeData) {
        const { eventType, path } = routeData;
        route(routeData);
        eventType === 'pop'
          ? to(-1)
          : to(path, {
              state: option?.state,
              replace: eventType === 'replace',
            });
      }
    });
  };
  return navigate;
};
export default useRoute;
