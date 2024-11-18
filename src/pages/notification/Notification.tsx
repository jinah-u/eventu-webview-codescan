import { useEffect } from 'react';
import * as S from './components/notification.styled';
import { Divider } from '@mui/material';
import NotificationList from './components/NotificationList';
import { useMyNotifications } from '../../queries/useNotificationQuery';
import { notificationStore } from '../../stores/notification.store';
import NotificationSkeleton from '../../components/skeletons/NotificationSkeleton';
import { PostMessageService } from 'services';

const Notification = () => {
  const {
    notifications,
    setNotifications,
    notificationClassification: activeTab,
    setNotificationClassification: setActiveTab,
  } = notificationStore(state => state);

  const { data, isLoading, isSuccess } = useMyNotifications();
  const handleTabClick = (tab: 'interest' | 'news') => {
    setActiveTab(tab);
  };

  useEffect(() => {
    const post = new PostMessageService();
    post.postMessage({ type: 'notification', payload: {} });
    if (data && data.result) {
      if (notifications.length === 0) {
        setNotifications(data.result);
        return;
      }
      const oldFirstIdx = data.result.map(d => d.pushId).indexOf(notifications[0].pushId);
      if (oldFirstIdx === -1) {
        setNotifications(data.result);
      } else if (oldFirstIdx > 0) {
        setNotifications(data.result.slice(0, oldFirstIdx).concat(notifications).slice(0, 100));
      }
    }
  }, [isSuccess]);

  return (
    <S.NotificationListContainer>
      <S.ListTabBox>
        <S.TabBtn active={activeTab === 'interest'} onClick={() => handleTabClick('interest')}>
          관심
        </S.TabBtn>
        <Divider orientation="vertical" style={{ height: 20, margin: 0 }} />
        <S.TabBtn active={activeTab === 'news'} onClick={() => handleTabClick('news')}>
          소식
        </S.TabBtn>
      </S.ListTabBox>
      <S.ContentContainer>
        {isLoading ? (
          <NotificationSkeleton />
        ) : (
          <NotificationList
            activeTab={activeTab}
            notifications={notifications}
            setNotifications={setNotifications}
          />
        )}
      </S.ContentContainer>
    </S.NotificationListContainer>
  );
};
export default Notification;
