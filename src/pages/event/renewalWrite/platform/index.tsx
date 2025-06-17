import EventUTypography from '../../../../components/typography/EventUTypography';
import BrandPrizeItem from '../../../../components/lists/brandPrizeList/BrandPrizeItem';
import { eventStore } from '../../../../stores';
import styled from '@emotion/styled';
import { Container } from '@mui/material';
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';
import { ChipTextWrap, TitleContainer } from '../event.write.style';
import iconMagnifire from 'assets/icons/ico_magnifier_24.png';
import imgEventBg from 'assets/images/pages/event/img_event_bg.png';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import { useEffect } from 'react';

const PageContainer = styled(Container)`
  display: flex;
  flex-direction: column;
  align-items: center;
  background: url(${imgEventBg}) no-repeat bottom center;
  background-size: contain;
  min-height: 100vh;
`;

const ItemContainer = styled('div')`
  padding: 0 20px;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  align-items: center;
  justify-content: space-between;
`;

const EventWritePlatform = () => {
  const msgService = new PostMessageService();
  const { applyPlatforms } = eventStore();
  const navigate = useCustomNavigate();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'event_view_write_platform' });
  }, []);

  const handleClickItem = (platformId: number) => {
    const currentData = JSON.parse(localStorage.getItem('event-write-data') || '{}');
    const newData = {
      ...currentData,
      eventApplyPlatformId: platformId,
    };
    localStorage.setItem('event-write-data', JSON.stringify(newData));
    navigate(`/event/write/host/${platformId}`);
  };

  return (
    <PageContainer>
      <TitleContainer>
        <ChipTextWrap>
          <img src={iconMagnifire} alt="" />
          <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
            어디서
          </EventUTypography>
        </ChipTextWrap>
        <EventUTypography typographyKey="subHeadingB">진행되고 있는 이벤트인가요?</EventUTypography>
      </TitleContainer>
      <ItemContainer>
        {applyPlatforms.map(item => {
          return (
            <BrandPrizeItem
              // width="100"
              key={item.value}
              title={item.label}
              image={item.imgUrl}
              onClick={() => handleClickItem(item.value)}
            />
          );
        })}
      </ItemContainer>
    </PageContainer>
  );
};
export default EventWritePlatform;
