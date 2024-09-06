import { styled } from '@mui/material';
import BrandPrizeItem from '../../../components/lists/brandPrizeList/BrandPrizeItem';
import ListContainer from '../../../components/lists/ListContainer';
import EventUTypography from 'components/typography/EventUTypography';
import useSearchQuery from 'queries/useSearchQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { HomeRoundedButton } from './button/HomeRoundedButton';
import { ReactComponent as FireIcon } from 'assets/icons/ico_fire.svg';

const HomeEventPrizeListContainer = styled('div')({
  display: 'grid',
  gap: 20,
});
const ListContents = styled('div')({
  position: 'relative',
  top: '-2px',
  display: 'flex',
  gap: 10,
  overflow: 'scroll',
  padding: '2px 20px 0',
  scrollbarWidth: 'none',
  webkitScrollbar: 'none',
});

const HomePopularEventPrizeList = () => {
  const { data } = useSearchQuery.useGetPopularKeywords();
  const navigate = useCustomNavigate();

  return (
    <>
      {!!data && data.length > 0 && (
        <ListContainer title="요즘 인기있는 이벤트 경품" titleIcon={<FireIcon />}>
          <HomeEventPrizeListContainer>
            <ListContents>
              {data.slice(0, 7).map((item, index) => (
                <BrandPrizeItem
                  key={item.keywordId}
                  title={item.keywordNm}
                  image={item.thumbnailImgUrl}
                  onClick={() => navigate(`/event/popular?keywordId=${item.keywordId}`)}
                  rank={index + 1}
                  textAlign={'left'}
                  isRank
                  categoryId={item.keywordCategoryId}
                />
              ))}
              <HomeRoundedButton iconType="arrowRight" onClick={() => navigate(`/event/popular`)}>
                더보기
              </HomeRoundedButton>
            </ListContents>
          </HomeEventPrizeListContainer>
        </ListContainer>
      )}
    </>
  );
};
export default HomePopularEventPrizeList;
