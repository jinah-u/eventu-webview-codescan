import { styled } from '@mui/material';
import BrandPrizeItem from '../../../components/lists/brandPrizeList/BrandPrizeItem';
import { HomeList, HomeListHeader } from 'components/lists/homeList/HomeList';
import useKeywordQuery from 'queries/useKeywordQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { HomeRoundedButton } from './button/HomeRoundedButton';
import { ReactComponent as ThumbupIcon } from 'assets/icons/ico_thumbup_heart.svg';

const S = {
  Content: styled('div')(() => ({
    display: 'flex',
    gap: 10,
    overflow: 'scroll',
    padding: '2px 20px 0',
    scrollbarWidth: 'none',
    webkitScrollbar: 'none',
  })),
};

const HomeInterestPrizeList = () => {
  const navigate = useCustomNavigate();
  const { data } = useKeywordQuery.useGetInterestKeywordsQuery(true);

  return (
    <>
      {data && data.length > 0 && (
        <HomeList>
          <HomeListHeader title="내가 관심있는 브랜드/경품" titleIcon={<ThumbupIcon />} />
          <S.Content>
            {data.map(({ keywordNm, thumbnailImageUrl, keywordId }) => (
              <BrandPrizeItem
                title={keywordNm}
                image={thumbnailImageUrl}
                width="100px"
                onClick={() => navigate(`/event/brand-prize/${keywordId}`)}
              />
            ))}
            {data.length < 5 && (
              <HomeRoundedButton iconType="add" onClick={() => navigate('/event/brand-prize')}>
                관심경품 등록
              </HomeRoundedButton>
            )}
          </S.Content>
        </HomeList>
      )}
    </>
  );
};

export default HomeInterestPrizeList;
