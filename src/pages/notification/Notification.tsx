import { useEffect, useState } from 'react';
import * as S from './components/notification.styled';
import { Divider } from '@mui/material';
import { useAppStorage } from 'hooks';
import { EventUNotification, NotificationClassification } from '../../types/push';
import NotificationList from './components/NotificationList';

const Notification = () => {
  const [activeTab, setActiveTab] = useState<NotificationClassification>('interest');
  const [notifications, setNotifications] = useState<EventUNotification[]>([]);

  const { getItem, setItem } = useAppStorage();
  const handleTabClick = (tab: 'interest' | 'news') => {
    getNotification().then(data => {
      setNotifications(data);
    });
    setActiveTab(tab);
  };
  const getNotification = async () => {
    const str = (await getItem('notification')) as string;
    return str ? (JSON.parse(str) as EventUNotification[]) : [];
  };
  useEffect(() => {
    getNotification().then(data => {
      console.log('set noti', data);
      setNotifications(data);
    });
  }, []);
  const updateReadDtm = async (notifications: EventUNotification[]) => {
    await setItem('notification', JSON.stringify(notifications));
  };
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
        <NotificationList
          activeTab={activeTab}
          notifications={notifications}
          setNotifications={setNotifications}
          updateStorage={updateReadDtm}
        />
      </S.ContentContainer>
    </S.NotificationListContainer>
  );
};
export default Notification;
