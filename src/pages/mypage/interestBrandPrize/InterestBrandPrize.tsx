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
  const { setUserProperty, unsetUserProperties, logAnalyticsEvent } = usePostMessage(msgService);

  const navigate = useCustomNavigate();
  const throttle = useThrottle();
  const { openToSnackbar } = snackbarStore();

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

  useEffect(() => {
    unsetUserProperties({
      keys: ['wish_reward1', 'wish_reward2', 'wish_reward3', 'wish_reward4', 'wish_reward5'],
    });
    interestList
      ?.filter(item => item.interestYn === 'Y')
      .map((item, index) =>
        setUserProperty({ key: `wish_reward${index + 1}`, value: item.keywordNm }),
      );
  }, [interestList]);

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

  const goBrandPrizeDetail = (keywordId: number, keywordNm: string) => {
    logAnalyticsEvent({ eventName: 'click_reward', params: { reward_name: keywordNm } });
    navigate(`/event/brand-prize/${keywordId}`);
  };
  const goBrandPrize = () => {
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
            onClickItem={() => goBrandPrizeDetail(item.keywordId, item.keywordNm!)}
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
