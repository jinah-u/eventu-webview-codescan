import { useEffect, useState } from 'react';
import BrandPrizeNameTag from 'components/nameTag/BrandPrizeNameTag';
import NaviNameTag from 'components/nameTag/NaviNameTag';
import useKeywordQuery from 'queries/useKeywordQuery';
import { eventStore } from 'stores';
import { useRoute } from 'hooks';
import * as S from './InterestBrandPrize.style';

interface InterestKeyword extends Keyword.Keyword {
  isInterest: boolean;
}
const InterestBrandPrizePage = () => {
  const serverInterestList = useKeywordQuery.useGetInterestKeywordsQuery();
  const [clientInterestList, setClientInterestList] = useState<InterestKeyword[]>();

  const { keywordCategories } = eventStore();
  const { mutateAsync: setInterest } = useKeywordQuery.useSetInterestQuery();

  const navigate = useRoute();

  // 페이지 진입 최초에만 리스트를 가져옴
  useEffect(() => {
    serverInterestList.refetch();
  }, []);

  // 서버 데이터를 클라이언트 데이터로 변환
  useEffect(() => {
    if (serverInterestList.data) {
      const convertedList: InterestKeyword[] = serverInterestList.data.map(interest => ({
        ...interest,
        keywordCategoryNm:
          keywordCategories.find(
            category => category.keywordCategoryId === interest.keywordCategoryId,
          )?.keywordCategoryNm || '-',
        isInterest: true,
      }));

      setClientInterestList(convertedList);
    }
  }, [serverInterestList.data, keywordCategories]);

  const handleClickSubscribeButton = async (clickedItem: InterestKeyword) => {
    await setInterest({ keywordId: clickedItem.keywordId, isInterest: !clickedItem.isInterest });

    const newList = clientInterestList!.map(interest => {
      if (clickedItem.keywordId !== interest.keywordId) {
        return interest;
      } else {
        return { ...interest, isInterest: !clickedItem.isInterest };
      }
    });

    setClientInterestList(newList);
  };

  // todo: useRoute 페이지 추가 후 올바른 경로로 navigate
  const goBrandPrizePage = () => alert('brandPrize 페이지로 이동');
  const goBrandDetailPage = () => alert('brandDetail 페이지로 이동');

  return (
    <S.PageContainer>
      <S.TitleWrapper>
        관심 브랜드/경품은 이벤트가 등록되면
        <br />
        알림을 받아볼 수 있어요!
      </S.TitleWrapper>
      {!!clientInterestList && (
        <S.ListContainer>
          {clientInterestList.map(item => (
            <BrandPrizeNameTag
              key={item.keywordId}
              imageUrl={item.thumbnailImageUrl}
              subTitle={item.keywordCategoryNm}
              title={item.keywordNm}
              subscribed={item.isInterest}
              onClickButton={() => handleClickSubscribeButton(item)}
            />
          ))}
          {clientInterestList.length < 5 && <NaviNameTag onClickButton={goBrandPrizePage} />}
        </S.ListContainer>
      )}
    </S.PageContainer>
  );
};

export default InterestBrandPrizePage;
