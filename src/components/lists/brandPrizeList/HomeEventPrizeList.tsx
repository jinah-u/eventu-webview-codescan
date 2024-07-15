import { styled } from '@mui/material';
import { BrandPrizeListProps } from './BrandPrizeList';
import BrandPrizeItem from './BrandPrizeItem';
import EventUBtn from 'components/buttons/BasicBtn';
import { useRoute } from '../../../hooks';

const HomeEventPrizeListContainer = styled('div')({
  display: 'grid',
  gap: 20,
});
const ListTitle = styled('div')(({ theme }) => ({
  ...theme.typography.body1B,
  color: theme.palette.black90.main,
  paddingLeft: 20,
}));
const ImpactWord = styled('span')(({ theme }) => ({
  color: theme.palette.brand50.main,
}));
const ListContents = styled('div')({
  display: 'flex',
  gap: 10,
  overflow: 'scroll',
  padding: '0 20px',
  scrollbarWidth: 'none',
  webkitScrollbar: 'none',
});
const BtnContainer = styled('div')({ textAlign: 'center' });
const HomeEventPrizeList = ({ items = [] }: BrandPrizeListProps) => {
  const navigate = useRoute();

  return (
    <HomeEventPrizeListContainer>
      <ListTitle>
        요즘 인기있는 <ImpactWord>이벤트 경품</ImpactWord>
      </ListTitle>
      <ListContents>
        {items.map((item, index) => (
          <BrandPrizeItem key={index} rank={index + 1} textAlign={'left'} {...item} isRank />
        ))}
      </ListContents>
      <BtnContainer>
        <EventUBtn
          buttontype="secondaryOutlineBrand50"
          color="brand50"
          onClick={() =>
            navigate({ pathname: 'popular', option: { pathParams: { keywordId: 0 } } })
          }>
          인기경품 순위 보러가기
        </EventUBtn>
      </BtnContainer>
    </HomeEventPrizeListContainer>
  );
};
export default HomeEventPrizeList;
