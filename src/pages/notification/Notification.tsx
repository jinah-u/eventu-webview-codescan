import * as S from './components/notification.styled';
import { Divider } from '@mui/material';
import NotificationList from './components/NotificationList';
import { notificationStore } from '../../stores/notification.store';
import { useEffect, useRef, useState } from 'react';
import AdBanner from 'components/ads/banner';
import interestIcon from 'assets/images/pages/notification/interest_icon.png';
import eventIcon from 'assets/images/pages/notification/event_icon.png';
import benefitIcon from 'assets/images/pages/notification/benefit_icon.png';
import newsIcon from 'assets/images/pages/notification/news_icon.png';

const Notification = () => {
  const { notificationCategory: activeTab, setNotificationCategory: setActiveTab } =
    notificationStore(state => state);

  const handleTabClick = (tab: 'all' | 'interest' | 'event' | 'benefit' | 'news') => {
    setActiveTab(tab);
  };

  const divRef = useRef<HTMLDivElement>(null);
  const tabBoxRef = useRef<HTMLDivElement>(null);
  const [paddingStyle, setPaddingStyle] = useState('12px 7px 12px 20px');

  useEffect(() => {
    if (divRef.current) divRef.current.scrollIntoView();
  }, [activeTab]);

  useEffect(() => {
    const box = tabBoxRef.current;
    if (!box) return;

    const handleScroll = () => {
      const { scrollLeft, scrollWidth, clientWidth } = box;
      const isAtStrart = scrollLeft === 0;
      const isAtEnd = scrollLeft + clientWidth >= scrollWidth - 1;

      if (isAtStrart) {
        setPaddingStyle('12px 7px 12px 20px');
      } else if (isAtEnd) {
        setPaddingStyle('12px 20px 12px 7px');
      } else {
        setPaddingStyle('12px 7px');
      }
    };

    box.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      box.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <S.NotificationListContainer>
      <div style={{ height: 1, background: 'none' }} ref={divRef}></div>
      <AdBanner
        placementCd="201026"
        style={{
          display: 'flex',
          width: '100%',
          minWidth: 320,
          maxWidth: 960,
          height: 'auto',
          overflow: 'hidden',
          zIndex: 10,
          position: 'sticky',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      />
      <S.ListTabBox ref={tabBoxRef} style={{ padding: paddingStyle }}>
        <S.TabBtn active={activeTab === 'all'} onClick={() => handleTabClick('all')}>
          전체
        </S.TabBtn>
        <Divider orientation="vertical" style={{ height: 20, margin: 0 }} />
        <S.TabBtn active={activeTab === 'interest'} onClick={() => handleTabClick('interest')}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 16,
              height: 16,
              borderRadius: '4.667px',
              backgroundColor: '#FFDF96',
              padding: 3.5,
            }}>
            <img src={interestIcon} alt="interest icon" style={{ width: 9, height: 9 }} />
          </div>
          관심경품
        </S.TabBtn>
        <Divider orientation="vertical" style={{ height: 20, margin: 0 }} />
        <S.TabBtn active={activeTab === 'event'} onClick={() => handleTabClick('event')}>
          <img src={eventIcon} alt="event icon" />
          이벤트
        </S.TabBtn>
        <Divider orientation="vertical" style={{ height: 20, margin: 0 }} />
        <S.TabBtn active={activeTab === 'benefit'} onClick={() => handleTabClick('benefit')}>
          <img src={benefitIcon} alt="benefit icon" />
          혜택
        </S.TabBtn>
        <Divider orientation="vertical" style={{ height: 20, margin: 0 }} />
        <S.TabBtn active={activeTab === 'news'} onClick={() => handleTabClick('news')}>
          <img src={newsIcon} alt="news icon" />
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
