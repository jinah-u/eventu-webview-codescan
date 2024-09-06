import { useEffect, useState } from 'react';
import * as S from './components/notification.styled';
import { Divider } from '@mui/material';
import { NotificationClassification, PushData } from '../../types/push';
import NotificationList from './components/NotificationList';
import { useMyNotifications } from '../../queries/useNotificationQuery';

const Notification = () => {
  const [activeTab, setActiveTab] = useState<NotificationClassification>('interest');
  const [notifications, setNotifications] = useState<PushData[]>([]);
  const { data, isSuccess } = useMyNotifications();

  const handleTabClick = (tab: 'interest' | 'news') => {
    setActiveTab(tab);
  };
  useEffect(() => {
    if (data && data.result) setNotifications(data.result);
  }, [isSuccess, data]);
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
        />
      </S.ContentContainer>
    </S.NotificationListContainer>
  );
};
export default Notification;
