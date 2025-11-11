import { styled } from '@mui/material';
import DateTimeUtils from '../../../utils/dateTimeUtils';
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
  gap: '8px',
  padding: '8px 20px',
}));
const NotificationListItemBox = styled('div')<{ isRead: boolean }>(({ theme, isRead = false }) => ({
  maxWidth: '100vw',
  background: theme.palette.common.white,
  opacity: isRead ? 0.6 : 1,
  padding: '16px 20px',
  display: 'flex',
  gap: 20,
  borderRadius: 12,
}));
const ItemContentsBox = styled('div')({
  width: '100%',
  display: 'flex',
  flexDirection: 'column', // 세로 정렬
  justifyContent: 'flex-start',
  height: '100%', // 아래로 밀릴 수 있도록 높이 확보
});
const ContentsTopBox = styled('div')({
  width: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 6,
  paddingBottom: 8,
});
const ContentsCategoryBox = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  padding: '4px 8px',
  borderRadius: 6,
  ...theme.typography.number5B,
}));
const DeliveredTime = styled('div')(({ theme }) => ({
  ...theme.typography.number5,
  color: theme.palette.black50.main,
  textAlign: 'right',
}));
const ContentsTitle = styled('div')(({ theme }) => ({
  ...theme.typography.body1B,
  color: theme.palette.black90.main,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  display: '-webkit-box',
  wordBreak: 'normal',
  overflowWrap: 'break-word',
  '-webkit-line-clamp': '1',
  '-webkit-box-orient': 'vertical',
}));
const ContentsBody = styled('div')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black90.main,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  display: '-webkit-box',
  wordBreak: 'normal',
  overflowWrap: 'break-word',
  '-webkit-line-clamp': '1',
  '-webkit-box-orient': 'vertical',
  paddingTop: 4,
}));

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
    // notificationIconUrl,
    // notificationBannerImgUrl,
    registerDtm,
    category,
  } = notification;
  const handleClick = (notification: Push.PushSendData) => {
    if (notification) {
      if (!notification.readDtm) updateReadDtm(pageIdx, notification);
      if (notification.pageMoveUrl) navigate(notification.pageMoveUrl ?? '/');
    }
  };
  const getCategoryInfo = (category: string | undefined) => {
    switch (category) {
      case 'interest':
        return { label: '관심경품', bg: '#FFEEC6', color: '#FC6F0B' };
      case 'event':
        return { label: '이벤트', bg: '#F8F3FD', color: '#7910E1' };
      case 'benefit':
        return { label: '혜택', bg: '#E5F6FF', color: '#0082CC' };
      case 'news':
        return { label: '소식', bg: '#E3F6E4', color: '#008B07' };
      default:
        return { label: '기타', bg: '#F5F5F5', color: '#757575' };
    }
  };

  const categoryInfo = getCategoryInfo(category);
  return (
    <NotificationListItemBox isRead={!!readDtm} onClick={() => handleClick(notification)}>
      <ItemContentsBox>
        <ContentsTopBox>
          <ContentsCategoryBox
            style={{ backgroundColor: categoryInfo.bg, color: categoryInfo.color }}>
            {categoryInfo.label}
          </ContentsCategoryBox>
          <DeliveredTime>{DateTimeUtils.deliverTimeCalculate(registerDtm)}</DeliveredTime>
        </ContentsTopBox>
        <ContentsTitle>{title}</ContentsTitle>
        <ContentsBody>{body}</ContentsBody>
      </ItemContentsBox>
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

  useEffect(() => {
    console.log('NotificationList useEffect isSuccess/data fired');
    if (isSuccess && data) {
      setNotifications({ ...data });
    } else {
      setNotifications({ pages: [], pageParams: [] });
    }
  }, [data, isSuccess]);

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
                page.list.map((notification: Push.PushSendData, notificationIdx: number) => (
                  <NotificationListCategoryItem
                    key={`${activeTab}-${pageIdx}-${notificationIdx}`}
                    updateReadDtm={updateReadDtm}
                    notification={notification}
                    pageIdx={pageIdx}
                    notificationIdx={notificationIdx}
                  />
                )),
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
