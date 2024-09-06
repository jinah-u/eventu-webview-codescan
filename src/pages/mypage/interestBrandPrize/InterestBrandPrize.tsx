import { useEffect, useState } from 'react';
import useKeywordQuery from 'queries/useKeywordQuery';
import * as S from './InterestBrandPrize.style';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { InterestBrandPrizeBanner } from './component/InterestBrandPrizeBanner';
import { InterestBrandPrizeItem } from './component/InterestBrandPrizeItem';

const InterestBrandPrizePage = () => {
  const navigate = useCustomNavigate();

  const serverInterestList = useKeywordQuery.useGetInterestKeywordsQuery();
  const [interestList, setInterestList] = useState<Keyword.InterestKeyword[]>();
  const { mutateAsync: setInterest } = useKeywordQuery.useSetInterestQuery();

  useEffect(() => {
    if (serverInterestList.data) {
      const newList: Keyword.InterestKeyword[] = serverInterestList.data.map(interest => ({
        ...interest,
        interestYn: 'Y',
      }));
      setInterestList(newList);
    }
  }, [serverInterestList.data]);

  const handleSubscription = ({ keywordId, interestYn }: Keyword.InterestKeyword) => {
    const willIsInterest = !(interestYn === 'Y');

    setInterest({ keywordId: keywordId!, isInterest: willIsInterest })
      .then(() => {
        const newList: Keyword.InterestKeyword[] = interestList!.map(item =>
          item.keywordId === keywordId!
            ? { ...item, interestYn: willIsInterest ? 'Y' : 'N' }
            : item,
        );
        setInterestList(newList);
      })
      .catch(ex => {});
  };

  const goBrandPrizeDetail = (keywordId: number) => {
    navigate(`/event/brand-prize/${keywordId}`);
  };
  const goBrandPrize = () => {
    navigate(`/event/brand-prize`);
  };

  return (
    <S.PageContainer>
      <InterestBrandPrizeBanner onClickButton={goBrandPrize} />
      {interestList &&
        interestList.map(item => (
          <InterestBrandPrizeItem
            key={item.keywordId}
            item={item}
            onClickItem={() => goBrandPrizeDetail(item.keywordId!)}
            onClickButton={() => handleSubscription(item)}
          />
        ))}
    </S.PageContainer>
  );
};

export default InterestBrandPrizePage;
