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

  const goBrandPrizeDetail = (keywordId: number) => {
    navigate({ pathname: 'brandPrizeDetail', option: { pathParams: { keywordId } } });
  };
  const goBrandPrize = () => {
    navigate({ pathname: 'brandPrize' });
  };
  const handleClickSubscribeButton = async (clickedItem: InterestKeyword) => {
    await setInterest({ keywordId: clickedItem.keywordId!, isInterest: !clickedItem.isInterest });

    const newList = clientInterestList!.map(interest => {
      if (clickedItem.keywordId !== interest.keywordId) {
        return interest;
      } else {
        return { ...interest, isInterest: !clickedItem.isInterest };
      }
    });

    setClientInterestList(newList);
  };

  return (
    <S.PageContainer>
      {!!clientInterestList && (
        <>
          <S.TitleWrapper>
            관심 브랜드/경품은 이벤트가 등록되면
            <br />
            알림을 받아볼 수 있어요!
          </S.TitleWrapper>
          <S.ListContainer>
            {clientInterestList.map(item => (
              <BrandPrizeNameTag
                key={item.keywordId}
                imageUrl={item.thumbnailImageUrl}
                subTitle={item.keywordCategoryNm!}
                title={item.keywordNm}
                subscribed={item.isInterest}
                onClickImage={() => goBrandPrizeDetail(item.keywordId!)}
                onClickTitle={() => goBrandPrizeDetail(item.keywordId!)}
                onClickSubTitle={() => goBrandPrizeDetail(item.keywordId!)}
                onClickButton={() => handleClickSubscribeButton(item)}
              />
            ))}
            {clientInterestList.length < 5 && <NaviNameTag onClickButton={goBrandPrize} />}
          </S.ListContainer>
        </>
      )}
    </S.PageContainer>
  );
};

export default InterestBrandPrizePage;
