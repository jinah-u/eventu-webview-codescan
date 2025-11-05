// import { Push } from 'types';
import { styled } from '@mui/material';
import DateTimeUtils from '../../../utils/dateTimeUtils';
import benefit from 'assets/images/pages/notification/benefit.png';
import notify from 'assets/images/pages/notification/noti.png';
import pointExpiration from 'assets/images/pages/notification/point_expiration.png';
import qna from 'assets/images/pages/notification/qna.png';
import notice from 'assets/images/pages/notification/notice.png';
import trending from 'assets/images/pages/notification/trending.png';
import monthlyEvent from 'assets/images/pages/notification/monthly_event.png';
import dayjs from 'dayjs';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import EmptyContent from './EmptyContent';
import {
  useNotificationInfiniteQuery,
  useReadNotificationMutation,
} from '../../../queries/useNotificationQuery';
import { notificationStore } from '../../../stores/notification.store';
import { InfiniteScroll } from '../../../components';
import { useEffect } from 'react';
import { PostMessageService } from '../../../services';
import NotificationSkeleton from '../../../components/skeletons/NotificationSkeleton';
import Push from 'types/push';

interface NotificationListItemProps {
  updateReadDtm: (pageIdx: number, notification: Push.PushSendData) => void;
  notification: Push.PushSendData;
  pageIdx: number;
  notificationIdx: number;
}
const NotificationListContainer = styled('div')(() => ({
  display: 'grid',
}));
const NotificationListItemBox = styled('div')<{ isRead: boolean }>(({ theme, isRead = false }) => ({
  maxWidth: '100vw',
  background: isRead ? theme.palette.black4.main : theme.palette.common.white,
  padding: '20px',
  display: 'flex',
  gap: 20,
}));
const ItemImgBox = styled('div')({
  width: 72,
  height: 72,
  borderRadius: 20,
  boxShadow: '0px 0px 4px 0px rgba(0,0,0,0.10)',
});
const ItemImg = styled('img')({
  width: 72,
  height: 72,
  borderRadius: 20,
});
const ItemContentsBox = styled('div')({
  width: '100%',
  display: 'flex',
  flexDirection: 'column', // 세로 정렬
  justifyContent: 'flex-start',
  height: '100%', // 아래로 밀릴 수 있도록 높이 확보
});
const ContentsBottomBox = styled('div')({
  width: '100%',
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  marginTop: 'auto', // 맨 아래로 밀기
  paddingTop: 8, // 위와 최소 간격 확보
});
const DeliveredTime = styled('div')(({ theme }) => ({
  ...theme.typography.number4,
  color: theme.palette.black50.main,
  textAlign: 'left',
  width: 68,
}));
const ContentsTitle = styled('div')(({ theme }) => ({
  ...theme.typography.body2B,
  maxWidth: 'calc(100vw - 130px)',
  color: theme.palette.black90.main,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  display: '-webkit-box',
  wordBreak: 'normal',
  overflowWrap: 'break-word',
  '-webkit-line-clamp': '2',
  '-webkit-box-orient': 'vertical',
}));
const ContentsBody = styled('div')(({ theme }) => ({
  ...theme.typography.body3M,
  maxWidth: 'calc(100vw - 130px)',
  color: theme.palette.black90.main,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  display: '-webkit-box',
  wordBreak: 'normal',
  overflowWrap: 'break-word',
  '-webkit-line-clamp': '2',
  '-webkit-box-orient': 'vertical',
}));

const NotificationListAllItem = ({
  notification,
  updateReadDtm,
  pageIdx,
}: NotificationListItemProps) => {
  const navigate = useCustomNavigate();
  const {
    title,
    body,
    readDtm,
    notificationIconUrl,
    notificationBannerImgUrl,
    registerDtm,
    category,
  } = notification;
  const handleClick = (notification: Push.PushSendData) => {
    if (notification) {
      if (!notification.readDtm) updateReadDtm(pageIdx, notification);
      if (notification.pageMoveUrl) navigate(notification.pageMoveUrl ?? '/');
    }
  };
  const imgProvider = (category: Push.Category | undefined, title: string) => {
    switch (category) {
      case 'interest':
        return notificationIconUrl ?? benefit;
      case 'benefit':
        return benefit;
      case 'event':
        if (title.includes('경품 이벤트 당첨자')) {
          return monthlyEvent;
        }
        if (title.includes('인기 급상승')) {
          return trending;
        }
        return monthlyEvent;
      default:
        if (title.includes('포인트 소멸')) {
          return pointExpiration;
        }
        if (title.includes('1:1 문의')) {
          return qna;
        }
        if (title.includes('공지사항')) {
          return notice;
        }
        return notify;
    }
  };
  return (
    <NotificationListItemBox isRead={!!readDtm} onClick={() => handleClick(notification)}>
      <ItemContentsBox>
        <ContentsTitle>{title}</ContentsTitle>
        <ContentsBody>{body}</ContentsBody>
        <ContentsBottomBox>
          <DeliveredTime>{DateTimeUtils.deliverTimeCalculate(registerDtm)}</DeliveredTime>
        </ContentsBottomBox>
      </ItemContentsBox>
      <ItemImgBox>
        <ItemImg
          src={notificationIconUrl ?? notificationBannerImgUrl ?? imgProvider(category, title)}
        />
      </ItemImgBox>
    </NotificationListItemBox>
  );
};

const NotificationListCategoryItem = ({
  notification,
  updateReadDtm,
  pageIdx,
}: NotificationListItemProps) => {
  const navigate = useCustomNavigate();
  const {
    title,
    body,
    readDtm,
    notificationIconUrl,
    notificationBannerImgUrl,
    registerDtm,
    category,
  } = notification;
  const handleClick = (notification: Push.PushSendData) => {
    if (notification) {
      if (!notification.readDtm) updateReadDtm(pageIdx, notification);
      if (notification.pageMoveUrl) navigate(notification.pageMoveUrl ?? '/');
    }
  };
  const imgProvider = (category: Push.Category | undefined, title: string) => {
    switch (category) {
      case 'interest':
        return notificationIconUrl ?? benefit;
      case 'benefit':
        return benefit;
      case 'event':
        if (title.includes('경품 이벤트 당첨자')) {
          return monthlyEvent;
        }
        if (title.includes('인기 급상승')) {
          return trending;
        }
        return monthlyEvent;
      default:
        if (title.includes('포인트 소멸')) {
          return pointExpiration;
        }
        if (title.includes('1:1 문의')) {
          return qna;
        }
        if (title.includes('공지사항')) {
          return notice;
        }
        return notify;
    }
  };
  return (
    <NotificationListItemBox isRead={!!readDtm} onClick={() => handleClick(notification)}>
      <ItemContentsBox>
        <ContentsTitle>{title}</ContentsTitle>
        <ContentsBody>{body}</ContentsBody>
        <ContentsBottomBox>
          <DeliveredTime>{DateTimeUtils.deliverTimeCalculate(registerDtm)}</DeliveredTime>
        </ContentsBottomBox>
      </ItemContentsBox>
      <ItemImgBox>
        <ItemImg
          src={notificationIconUrl ?? notificationBannerImgUrl ?? imgProvider(category, title)}
        />
      </ItemImgBox>
    </NotificationListItemBox>
  );
};

const NotificationList = () => {
  const {
    notifications: infiniteData,
    setNotifications,
    notificationCategory: activeTab,
  } = notificationStore(state => state);
  const result = useNotificationInfiniteQuery(activeTab);
  const { data, isLoading, isSuccess } = result;

  useEffect(() => {
    console.log('NotificationList useEffect fired');
    const post = new PostMessageService();
    post.postMessage({ type: 'notification', payload: {} });
    if (isSuccess && data) {
      setNotifications({ ...data });
    } else {
      setNotifications({ pages: [], pageParams: [] });
    }
  }, []);

  const { mutateAsync } = useReadNotificationMutation();
  const updateReadDtm = async (pageIdx: number, notification: Push.PushSendData) => {
    let update = { ...infiniteData };
    let targetPageList = update.pages[pageIdx].list;
    let targetIdx = targetPageList.findIndex(push =>
      push.sendId ? push.sendId === notification.sendId : push.taskId === notification.taskId,
    );
    if (targetIdx !== -1) {
      if (!targetPageList[targetIdx].readDtm) {
        targetPageList[targetIdx].readDtm = dayjs().toISOString();
      }
      setNotifications(update);
      await mutateAsync({ sendIds: [notification.sendId], taskIds: [notification.taskId] });
    }
  };

  return (
    <>
      {isLoading ? (
        <NotificationSkeleton />
      ) : (
        <InfiniteScroll useInfiniteQueryResult={result}>
          {data && data.pages[0].pagination.total > 0 ? (
            <NotificationListContainer>
              {data.pages.map((page, pageIdx) =>
                page.list.map((notification: Push.PushSendData, notificationIdx: number) =>
                  activeTab === 'all' ? (
                    <NotificationListAllItem
                      key={`${activeTab}-${pageIdx}-${notificationIdx}`}
                      updateReadDtm={updateReadDtm}
                      notification={notification}
                      pageIdx={pageIdx}
                      notificationIdx={notificationIdx}
                    />
                  ) : (
                    <NotificationListCategoryItem
                      key={`${activeTab}-${pageIdx}-${notificationIdx}`}
                      updateReadDtm={updateReadDtm}
                      notification={notification}
                      pageIdx={pageIdx}
                      notificationIdx={notificationIdx}
                    />
                  ),
                ),
              )}
            </NotificationListContainer>
          ) : (
            <EmptyContent />
          )}
        </InfiniteScroll>
      )}
    </>
  );
};
export default NotificationList;
