import * as S from './components/notification.styled';
import { Divider } from '@mui/material';
import NotificationList from './components/NotificationList';
import { notificationStore } from '../../stores/notification.store';

const Notification = () => {
  const { notificationClassification: activeTab, setNotificationClassification: setActiveTab } =
    notificationStore(state => state);

  const handleTabClick = (tab: 'interest' | 'news') => {
    setActiveTab(tab);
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
        <NotificationList />
      </S.ContentContainer>
    </S.NotificationListContainer>
  );
};
export default Notification;
