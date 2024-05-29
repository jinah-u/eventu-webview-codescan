import { useEffect, useState } from 'react';
import EmptyContent from './components/EmptyContent';
import * as S from './components/notification.styled';
import { Divider } from '@mui/material';
import { useAppStorage } from 'hooks';
import { StorageNotification } from 'types/notification.type';

const Notification = () => {
  const [activeTab, setActiveTab] = useState<'interest' | 'news'>('interest');
  const [notificaitons, setNotifications] = useState<StorageNotification[]>([]);
  const { getItem } = useAppStorage();
  const handleTabClick = (tab: 'interest' | 'news') => setActiveTab(tab);
  const getNotification = async () => {
    const notification = await getItem('notification');
    console.log(notification);
  };
  useEffect(() => {
    getNotification();
  }, []);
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
        <EmptyContent />
      </S.ContentContainer>
    </S.NotificationListContainer>
  );
};
export default Notification;
