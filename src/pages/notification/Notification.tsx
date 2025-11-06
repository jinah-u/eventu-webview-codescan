import * as S from './components/notification.styled';
import { Divider } from '@mui/material';
import NotificationList from './components/NotificationList';
import { notificationStore } from '../../stores/notification.store';
import { useEffect, useRef } from 'react';
import AdBanner from 'components/ads/banner';

const Notification = () => {
  const { notificationCategory: activeTab, setNotificationCategory: setActiveTab } =
    notificationStore(state => state);

  const handleTabClick = (tab: 'all' | 'interest' | 'event' | 'benefit' | 'news') => {
    setActiveTab(tab);
  };

  const divRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (divRef.current) divRef.current.scrollIntoView();
  }, [activeTab]);

  return (
    <S.NotificationListContainer>
      <div style={{ height: 1, background: 'none' }} ref={divRef}></div>
      <S.ListTabBox>
        <S.TabBtn active={activeTab === 'all'} onClick={() => handleTabClick('all')}>
          전체
        </S.TabBtn>
        <Divider orientation="vertical" style={{ height: 20, margin: 0 }} />
        <S.TabBtn active={activeTab === 'interest'} onClick={() => handleTabClick('interest')}>
          관심경품
        </S.TabBtn>
        <Divider orientation="vertical" style={{ height: 20, margin: 0 }} />
        <S.TabBtn active={activeTab === 'event'} onClick={() => handleTabClick('event')}>
          이벤트
        </S.TabBtn>
        <Divider orientation="vertical" style={{ height: 20, margin: 0 }} />
        <S.TabBtn active={activeTab === 'benefit'} onClick={() => handleTabClick('benefit')}>
          혜택
        </S.TabBtn>
        <Divider orientation="vertical" style={{ height: 20, margin: 0 }} />
        <S.TabBtn active={activeTab === 'news'} onClick={() => handleTabClick('news')}>
          소식
        </S.TabBtn>
      </S.ListTabBox>
      <div
        style={{
          padding: '0 20px 20px 20px',
          display: 'flex',
          gap: 10,
          top: 50,
          position: 'sticky',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#fff',
          zIndex: 10,
        }}>
        <AdBanner
          placementCd="201026"
          style={{
            display: 'flex',
            width: '100%',
            minWidth: 320,
            maxWidth: 960,
            height: 'auto',
            borderRadius: 20,
            overflow: 'hidden',
          }}
        />
      </div>
      <S.ContentContainer>
        <NotificationList />
      </S.ContentContainer>
    </S.NotificationListContainer>
  );
};
export default Notification;
