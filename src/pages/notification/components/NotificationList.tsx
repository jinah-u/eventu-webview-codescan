import { Push } from 'types';
import { styled } from '@mui/material';
import DateTimeUtils from '../../../utils/dateTimeUtils';
import event from 'assets/images/pages/notification/event.png';
import benefit from 'assets/images/pages/notification/benefit.png';
import notify from 'assets/images/pages/notification/notice.png';
import dayjs from 'dayjs';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import EmptyContent from '../components/EmptyContent';
import {
  useNotificationInfiniteQuery,
  useReadNotificationMutation,
} from '../../../queries/useNotificationQuery';
import { notificationStore } from '../../../stores/notification.store';
import { InfiniteScroll } from '../../../components';
import { useEffect, useRef } from 'react';
import { PostMessageService } from '../../../services';
import NotificationSkeleton from '../../../components/skeletons/NotificationSkeleton';

interface NotificationListItemProps {
  updateReadDtm: (pageIdx: number, notification: Push.PushData) => void;
  notification: Push.PushData;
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
});
const ContentsTopBox = styled('div')({
  width: '100%',
  display: 'flex',
});
const LeftBox = styled('div')({
  width: '100%',
  display: 'flex',
  gap: 4,
});
const Keyword = styled('span')(({ theme }) => ({
  ...theme.typography.body3,
  color: theme.palette.black50.main,
  maxWidth: 120,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}));
const NotificationTypeWord = styled('span')<{
  notificationType: Push.NotificationType | undefined;
}>(({ theme, notificationType }) => ({
  ...theme.typography.body3,
  color:
    notificationType === 'new'
      ? theme.palette.blue.main
      : notificationType === 'winner'
        ? theme.palette.brand50.main
        : theme.palette.red.main,
}));
const DeliveredTime = styled('div')(({ theme }) => ({
  ...theme.typography.number4,
  color: theme.palette.black50.main,
  textAlign: 'right',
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
const transferNotiTypeToString = (notificationType: Push.NotificationType | undefined) => {
  switch (notificationType) {
    case 'new':
      return 'NEW';
    case 'endline':
      return '마감임박';
    case 'winner':
      return '당첨자 발표';
    case 'benefit':
      return '혜택';
    case 'notify':
      return '알림';
    case 'event':
      return '이벤트';
    default:
      return '';
  }
};
const NotificationListInterestItem = ({
  notification,
  updateReadDtm,
  pageIdx,
}: NotificationListItemProps) => {
  const { title, readDtm, notificationIconUrl, keyword, notificationType, deliveredDtm } =
    notification;
  const navigate = useCustomNavigate();
  const handleClick = (notification: Push.PushData) => {
    if (notification) {
      if (!notification.readDtm) updateReadDtm(pageIdx, notification);
      if (notification.pageMoveUrl) navigate(notification.pageMoveUrl ?? '/');
    }
  };
  return (
    <NotificationListItemBox isRead={!!readDtm} onClick={() => handleClick(notification)}>
      <ItemImgBox>
        <ItemImg src={notificationIconUrl ?? benefit} />
      </ItemImgBox>
      <ItemContentsBox>
        <ContentsTopBox>
          <LeftBox>
            <Keyword>{keyword}</Keyword>
            <NotificationTypeWord notificationType={notificationType}>
              {transferNotiTypeToString(notificationType)}
            </NotificationTypeWord>
          </LeftBox>
          <DeliveredTime>{DateTimeUtils.deliverTimeCalculate(deliveredDtm)}</DeliveredTime>
        </ContentsTopBox>
        <ContentsTitle>{title}</ContentsTitle>
      </ItemContentsBox>
    </NotificationListItemBox>
  );
};
const NotificationListNewsItem = ({
  notification,
  updateReadDtm,
  pageIdx,
}: NotificationListItemProps) => {
  const navigate = useCustomNavigate();
  const { title, readDtm, notificationType, deliveredDtm, notificationIconUrl } = notification;
  const handleClick = (notification: Push.PushData) => {
    if (notification) {
      if (!notification.readDtm) updateReadDtm(pageIdx, notification);
      if (notification.pageMoveUrl) navigate(notification.pageMoveUrl ?? '/');
    }
  };
  const imgProvider = (notificationType: Push.NotificationType | undefined) => {
    switch (notificationType) {
      case 'benefit':
        return benefit;
      case 'event':
        return event;
      default:
        return notify;
    }
  };
  return (
    <NotificationListItemBox isRead={!!readDtm} onClick={() => handleClick(notification)}>
      <ItemImgBox>
        <ItemImg src={notificationIconUrl ?? imgProvider(notificationType)} />
      </ItemImgBox>
      <ItemContentsBox>
        <ContentsTopBox>
          <LeftBox>
            <Keyword>{transferNotiTypeToString(notificationType)}</Keyword>
          </LeftBox>
          <DeliveredTime>{DateTimeUtils.deliverTimeCalculate(deliveredDtm)}</DeliveredTime>
        </ContentsTopBox>
        <ContentsTitle>{title}</ContentsTitle>
      </ItemContentsBox>
    </NotificationListItemBox>
  );
};
const NotificationList = () => {
  const {
    notifications: infiniteData,
    setNotifications,
    notificationClassification: activeTab,
  } = notificationStore(state => state);
  const result = useNotificationInfiniteQuery(activeTab);
  const { data, isLoading, isSuccess } = result;
  const divRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const post = new PostMessageService();
    post.postMessage({ type: 'notification', payload: {} });
    if (isSuccess && data) {
      setNotifications({ ...data });
    } else {
      setNotifications({ pages: [], pageParams: [] });
    }
  }, [isSuccess, data]);

  useEffect(() => {
    if (divRef.current) divRef.current.scrollIntoView();
  }, [activeTab]);

  const { mutateAsync } = useReadNotificationMutation();
  const updateReadDtm = async (pageIdx: number, notification: Push.PushData) => {
    let update = { ...infiniteData };
    let targetPageList = update.pages[pageIdx].list;
    let targetIdx = targetPageList.findIndex(push => push.pushId === notification.pushId);
    if (targetIdx !== -1) {
      if (!targetPageList[targetIdx].readDtm) {
        targetPageList[targetIdx].readDtm = dayjs().toISOString();
      }
      setNotifications(update);
      await mutateAsync({ pushIds: [notification.pushId] });
    }
  };

  return (
    <>
      <div style={{ height: 1, background: 'none' }} ref={divRef}></div>
      {isLoading ? (
        <NotificationSkeleton />
      ) : (
        <InfiniteScroll useInfiniteQueryResult={result}>
          {data && data.pages[0].pagination.total > 0 ? (
            <NotificationListContainer>
              {data.pages.map((page, pageIdx) =>
                page.list.map((notification, notificationIdx) =>
                  activeTab === 'interest' ? (
                    <NotificationListInterestItem
                      key={`${activeTab}-${pageIdx}-${notificationIdx}`}
                      updateReadDtm={updateReadDtm}
                      notification={notification}
                      pageIdx={pageIdx}
                      notificationIdx={notificationIdx}
                    />
                  ) : (
                    <NotificationListNewsItem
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
            <EmptyContent activeTab={activeTab} />
          )}
        </InfiniteScroll>
      )}
    </>
  );
};
export default NotificationList;
