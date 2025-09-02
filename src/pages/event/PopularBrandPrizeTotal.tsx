import BrandPrizeItem from '../../components/lists/brandPrizeList/BrandPrizeItem';
import { styled } from '@mui/material';
import React, { useState } from 'react';
import useSearchQuery from '../../queries/useSearchQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import dayjs from 'dayjs';
import dateTimeUtils from '../../utils/dateTimeUtils';
import { eventStore } from 'stores';
import { useCheckSession } from 'queries/useMemberQuery';
import { useSearchParams } from 'react-router-dom';
import { useAppStorage } from '../../hooks';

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
  // 로그인 여부 확인
  useCheckSession(true);

  const navigate = useCustomNavigate();
  const { keywordCategories } = eventStore();
  const { setItem } = useAppStorage();
  const [searchParams] = useSearchParams();
  const isStack = !!Number(searchParams.get('isStack')) || false;

  const [isCanGoBack, setIsCanGoBack] = useState(true);

  const todayNineAm = dayjs().set('hour', 9).set('minute', 0).set('second', 0);
  const isBefore = dayjs().isBefore(todayNineAm);

  const popularKeywords = useSearchQuery.useGetPopularKeywords(
    dateTimeUtils.dashedYYYYMMDD(todayNineAm.add(isBefore ? -1 : 0, 'day')),
  );

  const handleClickBrandPrize = (keywordId: number) => {
    if (isStack) {
      isCanGoBack &&
        setItem('popularTotal', keywordId.toString()).then(() => {
          navigate(-1);
        });
      setIsCanGoBack(false);
    } else {
      navigate(`/event/popular?keywordId=${keywordId}`, { replace: true });
    }
  };

  return (
    <PopularBrandPrizeContainer>
      <ListContents>
        {popularKeywords.data
          ?.filter(popularKeyword => !!popularKeyword.keywordNm)
          .map((popularKeyword, index) => (
            <BrandPrizeItem
              key={popularKeyword.popularKeywordId}
              rank={index + 1}
              title={popularKeyword.keywordNm}
              image={
                popularKeyword.thumbnailImgUrl ||
                keywordCategories.find(
                  ({ keywordCategoryId }) => popularKeyword.keywordCategoryId === keywordCategoryId,
                )?.categoryImageUrl
              }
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
