import { Notifee, NotificationClassification, NotificationType } from '../../../types/push';
import { styled } from '@mui/material';
import DateTimeUtils from '../../../utils/dateTimeUtils';
import event from 'assets/images/pages/notification/event.png';
import benefit from 'assets/images/pages/notification/benefit.png';
import notify from 'assets/images/pages/notification/notice.png';
import { Dispatch } from 'react';
import dayjs from 'dayjs';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import EmptyContent from '../components/EmptyContent';
interface NotificationListProps {
  activeTab: NotificationClassification;
  notifications: Notifee[];
  setNotifications: Dispatch<Notifee[]>;
  updateStorage: (notifications: Notifee[]) => Promise<void>;
}
interface NotificationListItemProps {
  updateReadDtm: (notification: Notifee) => void;
  notification: Notifee;
  index: number;
}
const NotificationListContainer = styled('div')(() => ({
  display: 'grid',
}));
const NotificationListItemBox = styled('div')<{ readDtm: string | undefined }>(
  ({ theme, readDtm }) => ({
    background: readDtm ? theme.palette.black4.main : theme.palette.common.white,
    padding: '12px 20px',
    display: 'flex',
    gap: 20,
  }),
);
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
  updateReadDtm,
}: NotificationListItemProps) => {
  const { title, data } = notification;
  const navigate = useCustomNavigate();
  const handleClick = (notification: Notifee) => {
    if (notification.data) {
      if (!notification.data.readDtm) updateReadDtm(notification);
      if (notification.data.pageMoveUrl) navigate(notification.data.pageMoveUrl ?? '/');
    }
  };
  return (
    <NotificationListItemBox readDtm={data?.readDtm} onClick={() => handleClick(notification)}>
      <ItemImgBox>
        <ItemImg src={data?.notificationIconUrl ?? benefit} />
      </ItemImgBox>
      <ItemContentsBox>
        <ContentsTopBox>
          <LeftBox>
            <Keyword>{data?.keyword}</Keyword>
            <NotificationTypeWord notificationType={data?.notificationType}>
              {transferNotiTypeToString(data?.notificationType)}
            </NotificationTypeWord>
          </LeftBox>
          <DeliveredTime>{DateTimeUtils.deliverTimeCalculate(data?.deliveredDtm)}</DeliveredTime>
        </ContentsTopBox>
        <ContentsTitle>{title}</ContentsTitle>
      </ItemContentsBox>
    </NotificationListItemBox>
  );
};
const NotificationListNewsItem = ({ notification, updateReadDtm }: NotificationListItemProps) => {
  const navigate = useCustomNavigate();
  const { title, data } = notification;
  const handleClick = (notification: Notifee) => {
    if (notification.data) {
      if (!notification.data.readDtm) updateReadDtm(notification);
      if (notification.data.pageMoveUrl) navigate(notification.data.pageMoveUrl ?? '/');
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
    <NotificationListItemBox readDtm={data?.readDtm} onClick={() => handleClick(notification)}>
      <ItemImgBox>
        <ItemImg src={imgProvider(data?.notificationType)} />
      </ItemImgBox>
      <ItemContentsBox>
        <ContentsTopBox>
          <LeftBox>
            <Keyword>{transferNotiTypeToString(data?.notificationType)}</Keyword>
          </LeftBox>
          <DeliveredTime>{DateTimeUtils.deliverTimeCalculate(data?.deliveredDtm)}</DeliveredTime>
        </ContentsTopBox>
        <ContentsTitle>{title}</ContentsTitle>
      </ItemContentsBox>
    </NotificationListItemBox>
  );
};
const NotificationList = ({
  activeTab,
  notifications,
  setNotifications,
  updateStorage,
}: NotificationListProps) => {
  const filteredNotifications = (type: NotificationClassification, notifications: Notifee[]) => {
    return notifications
      .filter(n => n.data?.notificationClassification === type)
      .sort((a, b) => dayjs(b.data?.deliveredDtm).diff(dayjs(a.data?.deliveredDtm)));
  };
  const updateReadDtm = async (notification: Notifee) => {
    let temp = notifications;
    const index = notifications.findIndex(n => n.data?.pushId === notification.data?.pushId);
    let updateData = temp[index].data;
    if (updateData) updateData.readDtm = dayjs().format('YYYY-MM-DD hh:mm:ss');
    temp[index] = {
      ...temp[index],
      data: updateData,
    };
    setNotifications(temp);
    await updateStorage(temp);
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
                updateReadDtm={updateReadDtm}
              />
            ) : (
              <NotificationListNewsItem
                key={`news-${index}`}
                notification={notification}
                index={index}
                updateReadDtm={updateReadDtm}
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
