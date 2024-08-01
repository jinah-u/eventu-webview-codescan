import BrandPrizeItem from '../../components/lists/brandPrizeList/BrandPrizeItem';
import { styled } from '@mui/material';
import React from 'react';
import useSearchQuery from '../../queries/useSearchQuery';
import { useRoute } from '../../hooks';

const PopularBrandPrizeContainer = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
  height: '100vh',
}));
const ListContents = styled('div')({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  justifyContent: 'space-between',
  padding: '20px',
  gap: 10,
});

const PopularBrandPrizeTotal = () => {
  const navigate = useRoute();

  const popularKeywords = useSearchQuery.useGetPopularKeywords();

  const handleClickBrandPrize = (keywordId: number) => {
    sessionStorage.setItem(`list-scroll-x`, `${(keywordId - 1) * 110}`);
    navigate({ pathname: 'popular', option: { pathParams: { keywordId: keywordId } } });
  };

  return (
    <PopularBrandPrizeContainer>
      <ListContents>
        {popularKeywords.data?.map((popularKeyword, index) => (
          <BrandPrizeItem
            key={popularKeyword.popularKeywordId}
            rank={index + 1}
            title={popularKeyword.keywordNm}
            image={popularKeyword.thumbnailImgUrl}
            textAlign={'left'}
            isRank
            onClick={() => handleClickBrandPrize(popularKeyword.keywordId)}
          />
        ))}
      </ListContents>
    </PopularBrandPrizeContainer>
  );
};

export default PopularBrandPrizeTotal;
