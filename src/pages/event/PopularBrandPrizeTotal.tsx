import BrandPrizeItem from '../../components/lists/brandPrizeList/BrandPrizeItem';
import { styled } from '@mui/material';
import React from 'react';
import useSearchQuery from '../../queries/useSearchQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';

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
  const navigate = useCustomNavigate();

  const popularKeywords = useSearchQuery.useGetPopularKeywords();

  const handleClickBrandPrize = (keywordId: number) => {
    sessionStorage.setItem(`list-scroll-x`, `${(keywordId - 2) * 110}`);
    navigate(`/event/popular?keywordId=${keywordId}`);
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
            categoryId={popularKeyword.keywordCategoryId}
          />
        ))}
      </ListContents>
    </PopularBrandPrizeContainer>
  );
};

export default PopularBrandPrizeTotal;
