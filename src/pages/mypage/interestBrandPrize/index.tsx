import { useEffect, useState } from 'react';
import * as Container from './component/Container';
import BrandPrizeNameTag from 'components/nameTag/BrandPrizeNameTag';
import NaviNameTag from 'components/nameTag/NaviNameTag';
import useKeywordQuery from 'queries/useKeywordQuery';
import { eventStore } from 'stores';
import { useRoute } from 'hooks';

interface InterestBrandPrize extends Keyword.Keyword {
  subscribed: boolean;
}

const InterestBrandPrizePage = () => {
  const [interestBrandPrizeList, setInterestBrandPrizeList] = useState<InterestBrandPrize[]>([]);

  const interestList = useKeywordQuery.useGetInterestKeywordsQuery();
  const { mutate } = useKeywordQuery.useSetInterestQuery();
  const { keywordCategories, fetchCodes } = eventStore();

  const navigate = useRoute();

  useEffect(() => {
    if (keywordCategories.length === 0) {
      fetchCodes();
    }
  });

  useEffect(() => {
    interestList.refetch();
  }, []);

  useEffect(() => {
    if (interestList.data) {
      const newList = interestList.data.map(k => {
        const foundItem = keywordCategories.find(c => c.keywordCategoryId === k.keywordCategoryId);

        return {
          ...k,
          keywordCategoryNm: foundItem?.keywordCategoryNm || '-',
          subscribed: true,
        };
      });

      setInterestBrandPrizeList(newList);
    }
  }, [interestList.data, keywordCategories]);

  const handleClickSubscribeButton = async (el: InterestBrandPrize) => {
    mutate({ keywordId: el.keywordId, isInterest: !el.subscribed });

    const newList = interestBrandPrizeList.map(i =>
      i.keywordCategoryId === el.keywordCategoryId && i.keywordNm === el.keywordNm
        ? { ...i, subscribed: !i.subscribed }
        : i,
    );
    setInterestBrandPrizeList(newList);
  };

  const handleClickNaviButton = () => {
    alert('brandPrize 페이지로 이동');
    // todo: navigate();
  };

  return (
    <Container.Page>
      <Container.Title>
        관심 브랜드/경품은 이벤트가 등록되면
        <br />
        알림을 받아볼 수 있어요!
      </Container.Title>
      {!interestList.isLoading && (
        <Container.List>
          {interestBrandPrizeList.map(el => (
            <BrandPrizeNameTag
              key={el.keywordCategoryId + el.keywordNm}
              imageUrl={el.thumbnailImageUrl}
              subTitle={el.keywordCategoryNm}
              title={el.keywordNm}
              subscribed={el.subscribed}
              onClickButton={() => handleClickSubscribeButton(el)}
            />
          ))}
          {interestBrandPrizeList.length < 5 && (
            <NaviNameTag onClickButton={handleClickNaviButton} />
          )}
        </Container.List>
      )}
    </Container.Page>
  );
};

export default InterestBrandPrizePage;
