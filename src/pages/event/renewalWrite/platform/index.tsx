import EventUTypography from '../../../../components/typography/EventUTypography';
import BrandPrizeItem from '../../../../components/lists/brandPrizeList/BrandPrizeItem';
import { eventStore } from '../../../../stores';
import styled from '@emotion/styled';
import { Container } from '@mui/material';
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';
import EventUChip from '../../../../components/chips/EventUChip';
import { ChipTextWrap, TitleContainer } from '../event.write.style';

const PageContainer = styled(Container)`
  display: flex;
  flex-direction: column;
  align-items: center;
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
  const { applyPlatforms } = eventStore();
  const navigate = useCustomNavigate();

  const handleClickItem = (platformId: number) => {
    navigate(`/event/write/host/${platformId}`);
  };
  return (
    <PageContainer>
      <TitleContainer>
        <ChipTextWrap>
          <EventUChip label="어디서" chiptype="filled4" />
          <EventUTypography typographyKey="subHeadingB">진행되고 있는</EventUTypography>
        </ChipTextWrap>
        <EventUTypography typographyKey="subHeadingB">이벤트인가요?</EventUTypography>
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
