import EventUTypography from '../../../../components/typography/EventUTypography';
import BrandPrizeItem from '../../../../components/lists/brandPrizeList/BrandPrizeItem';
import { ChipTextWrap, Platform, TitleContainer } from '../event.write.style';
import iconMagnifire from 'assets/icons/ico_magnifier_24.png';
import { usePlatform } from '../hook/useEventWrite';

const EventWritePlatform = () => {
  const { applyPlatforms, handleClickItem } = usePlatform();

  return (
    <Platform.PageContainer>
      <TitleContainer>
        <ChipTextWrap>
          <img src={iconMagnifire} alt="" />
          <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
            어디서
          </EventUTypography>
        </ChipTextWrap>
        <EventUTypography typographyKey="subHeadingB">진행되고 있는 이벤트인가요?</EventUTypography>
      </TitleContainer>
      <Platform.ItemContainer>
        {applyPlatforms.map(item => {
          return (
            <BrandPrizeItem
              key={item.value}
              title={item.label}
              image={item.imgUrl}
              onClick={() => handleClickItem(item.value)}
            />
          );
        })}
      </Platform.ItemContainer>
    </Platform.PageContainer>
  );
};
export default EventWritePlatform;
