import { useEffect, useState } from 'react';
import useKeywordQuery from 'queries/useKeywordQuery';
import * as S from './InterestBrandPrize.style';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { InterestBrandPrizeBanner } from './component/InterestBrandPrizeBanner';
import { InterestBrandPrizeItem } from './component/InterestBrandPrizeItem';
import { useThrottle } from 'hooks/useThrottle';
import { snackbarStore } from 'stores';
import { Keyword } from 'types';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';

const InterestBrandPrizePage = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const navigate = useCustomNavigate();
  const throttle = useThrottle();
  const { openToSnackbar } = snackbarStore();

  const serverInterestList = useKeywordQuery.useGetInterestKeywordsQuery();
  const [interestList, setInterestList] = useState<Keyword.InterestKeyword[]>();
  const { mutateAsync: setInterest } = useKeywordQuery.useSetInterestQuery();

  //firebase analytics관심 브랜드/경품 페이지 도달 시
  useEffect(() => {
    logAnalyticsEvent({ eventName: 'interestGift_view_list' });
  }, []);

  useEffect(() => {
    if (serverInterestList.data) {
      const newList: Keyword.InterestKeyword[] = serverInterestList.data.map(interest => ({
        ...interest,
        interestYn: 'Y',
      }));
      setInterestList(newList);
    }
  }, [serverInterestList.data]);

  const handleSubscription = throttle((old: Keyword.InterestKeyword) => {
    const newIsInterest = !(old.interestYn === 'Y');

    setInterest({ keywordId: old.keywordId!, isInterest: newIsInterest }).then(() => {
      const newList: Keyword.InterestKeyword[] = interestList!.map(interest =>
        interest.keywordId === old.keywordId!
          ? { ...interest, interestYn: newIsInterest ? 'Y' : 'N' }
          : interest,
      );
      setInterestList(newList);
      openToSnackbar(
        newIsInterest
          ? `${old.keywordNm} 알림 설정이 완료되었어요`
          : `${old.keywordNm} 알림 설정이 취소되었어요`,
      );
    });
  }, 500);

  const goBrandPrizeDetail = (keywordId: number) => {
    //firebase analytics 관심 브랜드/경품에서 관심경품 클릭 시
    logAnalyticsEvent({ eventName: 'interestGift_click_select' });
    navigate(`/event/brand-prize/${keywordId}`);
  };
  const goBrandPrize = () => {
    //firebase analytics 관심 브랜드/경품에서 [관심경품 등록]버튼 클릭시
    logAnalyticsEvent({ eventName: 'interestGift_click_register_giftbtn' });
    navigate(`/event/brand-prize`);
  };

  return (
    <S.PageContainer>
      <InterestBrandPrizeBanner onClickButton={goBrandPrize} />
      {interestList && interestList.length > 0 ? (
        interestList.map(item => (
          <InterestBrandPrizeItem
            key={item.keywordId}
            item={item}
            onClickItem={() => goBrandPrizeDetail(item.keywordId!)}
            onClickButton={() => handleSubscription(item)}
          />
        ))
      ) : (
        <S.EmptyContentContainer minusHeight={163}>
          <S.NoResultIcon />
          관심 브랜드/경품이 없어요.
        </S.EmptyContentContainer>
      )}
    </S.PageContainer>
  );
};

export default InterestBrandPrizePage;
