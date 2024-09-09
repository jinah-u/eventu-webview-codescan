import { NotificationClassification, NotificationType, PushData } from '../../../types/push';
import { styled } from '@mui/material';
import DateTimeUtils from '../../../utils/dateTimeUtils';
import event from 'assets/images/pages/notification/event.png';
import benefit from 'assets/images/pages/notification/benefit.png';
import notify from 'assets/images/pages/notification/notice.png';
import { Dispatch } from 'react';
import dayjs from 'dayjs';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import EmptyContent from '../components/EmptyContent';
import { useReadNotificationsHook } from '../../../hooks';
interface NotificationListProps {
  activeTab: NotificationClassification;
  notifications: PushData[];
  setNotifications: Dispatch<PushData[]>;
}
interface NotificationListItemProps {
  updateRead: (notification: PushData) => Promise<void>;
  notification: PushData;
  index: number;
  isRead: (pushId: number) => Promise<boolean>;
}
const NotificationListContainer = styled('div')(() => ({
  display: 'grid',
}));
const NotificationListItemBox = styled('div')<{ readDtm: boolean }>(({ theme, readDtm }) => ({
  background: readDtm ? theme.palette.black4.main : theme.palette.common.white,
  padding: '12px 20px',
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
}));
const NotificationTypeWord = styled('span')<{ notificationType: NotificationType | undefined }>(
  ({ theme, notificationType }) => ({
    ...theme.typography.body3,
    color:
      notificationType === 'new'
        ? theme.palette.blue.main
        : notificationType === 'winner'
          ? theme.palette.brand50.main
          : theme.palette.red.main,
  }),
);
const DeliveredTime = styled('div')(({ theme }) => ({
  ...theme.typography.number4,
  color: theme.palette.black50.main,
  textAlign: 'right',
  width: 120,
}));
const ContentsTitle = styled('span')(({ theme }) => ({
  ...theme.typography.body2B,
  color: theme.palette.black90.main,
  display: '-webkit-box',
  webkitLineClamp: 2,
  webkitBoxOrient: 'vertical',
}));
const transferNotiTypeToString = (notificationType: NotificationType | undefined) => {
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
  isRead,
  updateRead,
}: NotificationListItemProps) => {
  const { pushId, title, notificationIconUrl, keyword, notificationType, deliveredDtm } =
    notification;
  const readDtm = () => {
    isRead(pushId)
      .then(data => {
        return data;
      })
      .catch(e => console.error(e));
    return false;
  };

  const navigate = useCustomNavigate();
  const handleClick = async (notification: PushData) => {
    if (notification) {
      await updateRead(notification);
      if (notification.pageMoveUrl) await navigate(notification.pageMoveUrl ?? '/');
    }
  };
  return (
    <NotificationListItemBox readDtm={readDtm()} onClick={() => handleClick(notification)}>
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
  isRead,
  updateRead,
}: NotificationListItemProps) => {
  const navigate = useCustomNavigate();
  const { pushId, title, notificationType, deliveredDtm } = notification;
  const readDtm = () => {
    isRead(pushId)
      .then(data => {
        return data;
      })
      .catch(e => console.error(e));
    return false;
  };
  const handleClick = async (notification: PushData) => {
    if (notification) {
      await updateRead(notification);
      if (notification.pageMoveUrl) await navigate(notification.pageMoveUrl ?? '/');
    }
  };
  const imgProvider = (notificationType: NotificationType | undefined) => {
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
    <NotificationListItemBox readDtm={readDtm()} onClick={() => handleClick(notification)}>
      <ItemImgBox>
        <ItemImg src={imgProvider(notificationType)} />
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
const NotificationList = ({ activeTab, notifications }: NotificationListProps) => {
  const { isRead, updateRead } = useReadNotificationsHook();
  const filteredNotifications = (type: NotificationClassification, notifications: PushData[]) => {
    return notifications
      .filter(n => n.notificationClassification === type)
      .sort((a, b) => dayjs(b.deliveredDtm).diff(dayjs(a.deliveredDtm)));
  };
  const updateReadDtm = async (notification: PushData) => {
    await new Promise(resolve => {
      const index = notifications.indexOf(notification);
      if (index >= 0) {
        if (notification.pushId) updateRead(notification.pushId);
        resolve(false);
      }
    });
  };
  return (
    <>
      {filteredNotifications(activeTab, notifications).length > 0 ? (
        <NotificationListContainer>
          {filteredNotifications(activeTab, notifications).map((notification, index) =>
            activeTab === 'interest' ? (
              <NotificationListInterestItem
                key={`interest-${index}`}
                notification={notification}
                index={index}
                updateRead={updateReadDtm}
                isRead={isRead}
              />
            ) : (
              <NotificationListNewsItem
                key={`news-${index}`}
                notification={notification}
                index={index}
                updateRead={updateReadDtm}
                isRead={isRead}
              />
            ),
          )}
        </NotificationListContainer>
      ) : (
        <EmptyContent />
      )}
    </>
  );
};
export default NotificationList;
