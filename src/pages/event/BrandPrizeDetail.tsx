import { styled } from '@mui/material';
import { EventCard, InfiniteScroll } from 'components';
import React, { useEffect, useRef, useState } from 'react';
import { Search } from 'types';
import useSearchQuery from 'queries/useSearchQuery';
import { SearchService } from 'services/searchService';
import { useInfiniteQuery } from '@tanstack/react-query';
import EventUTypography from 'components/typography/EventUTypography';
import ListTabs from 'components/lists/ListTabs';
import dayjs from 'dayjs';
import NoEventContainer from 'components/lists/NoEventContainer';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import BrandPrizeNameTag2 from 'components/nameTag/BrandPrizeNameTag2';
import useKeywordQuery from 'queries/useKeywordQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { eventStore, snackbarStore } from 'stores';
import EventCardListSkeleton from 'components/skeletons/EventCardListSkeleton';
import { PostMessageService } from 'services';
import { useModal, usePostMessage } from 'hooks';
import AdBanner from 'components/ads/banner';
import reactQueryUtil from 'utils/reactQueryUtil';
import { parserUtils } from 'utils';

const NameTagWrapper = styled('div')(({ theme }) => ({
  padding: '20px',
}));
const EventListContainer = styled('div')(({ theme }) => ({
  minHeight: 'calc(100vh - 140px)',
  backgroundColor: theme.palette.black2.main,
}));
const TitleWrapper = styled('div')({
  display: 'flex',
  alignItems: 'center',
  padding: '12px 20px 20px',
  height: '64px',
});
const TitleCount = styled('span')(({ theme }) => ({
  color: theme.palette.brand50.main,
}));
const EventListWrapper = styled('div')({
  padding: '0 20px 24px',
});
const EventItemsWrapper = styled('div')({
  display: 'grid',
  rowGap: '16px',
  marginBottom: '16px',
});

const BrandPrizeDetail = () => {
  const PAGE_SIZE = 5;
  const postMessageService = new PostMessageService();
  const { openExpiredContent } = useModal(postMessageService);
  const { logAnalyticsEvent } = usePostMessage(postMessageService);
  const params = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useCustomNavigate();
  const webNavigate = useNavigate();

  const keywordId = Number(params.keywordId);
  const applyTypeId = Number(searchParams.get('applyTypeId')) || 0;

  const [tabInfo, setTabInfo] = useState<Search.TabInfoItem[]>([{ text: '전체', value: 0 }]);
  const [timestamp] = useState<number>(Date.now());

  const { applyTypes, keywordCategories } = eventStore();
  const { openToSnackbar } = snackbarStore();

  const isInterestKeyword = useKeywordQuery.useGetIsInterestKeywordById(keywordId);
  const searchService = new SearchService();
  const keyword = useSearchQuery.useGetKeywordById(keywordId, isInterestKeyword.isSuccess);
  const keywordQuery = useKeywordQuery.useSetInterestQuery();
  const serverInterestList = useKeywordQuery.useGetInterestKeywordsQuery();
  const { setUserProperty, unsetUserProperties } = usePostMessage(postMessageService);

  const listRef = useRef<HTMLDivElement>(null);

  // 스크롤 초기화
  useEffect(() => {
    if (listRef.current) listRef.current.scrollIntoView();
  }, [applyTypeId, listRef]);

  // 탭바 제어
  useEffect(() => {
    const filteredApplyTypes = applyTypes.filter(el => el.displayYn === 'Y');
    const newTabInfoData = filteredApplyTypes.map(el => {
      return { text: el.label, value: el.value };
    });
    !!newTabInfoData && setTabInfo([{ text: '전체', value: 0 }, ...newTabInfoData]);
  }, [applyTypes]);

  // 키워드 데이터 없으면 go-back
  useEffect(() => {
    if (keyword.isError || keyword.data?.deleteYn === 'Y') {
      openExpiredContent().then(() => {
        navigate(-1);
      });
    }
  }, [keyword.isError, keyword.data]);

  useEffect(() => {
    unsetUserProperties({
      keys: ['wish_reward1', 'wish_reward2', 'wish_reward3', 'wish_reward4', 'wish_reward5'],
    });
    serverInterestList.data?.map((item, index) =>
      setUserProperty({ key: `wish_reward${index + 1}`, value: item.keywordNm }),
    );
  }, [serverInterestList]);

  useEffect(() => {
    return () => {
      reactQueryUtil.resetInfiniteQueryPagination([
        'brandPrizeEvents',
        keywordId,
        applyTypeId,
        timestamp,
      ]);
    };
  }, [keywordId, applyTypeId, timestamp]);

  const searchKindsOfEvents = async (pageParam: number) => {
    const searchOptions: Search.SearchOptions = {
      index: 'event',
      queryType: 'kindsOfEvent',
      resultColumn: [
        'event_id',
        'event_nm',
        'apply_type_id',
        'apply_type_nm',
        'apply_platform_id',
        'apply_platform_nm',
        'event_start_dt',
        'event_end_dt',
        'keyword_ids',
        'keyword_nms',
        'thumbnail_img_url',
        'total_apply_member_cnt',
      ],
      timestamp: timestamp,
      applyTypeId: applyTypeId,
      keywordId: keywordId,
    };
    const start = (pageParam - 1) * PAGE_SIZE;
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start,
      size: PAGE_SIZE,
    });
  };

  const brandPrizeEvents = useInfiniteQuery({
    queryKey: ['brandPrizeEvents', keywordId, applyTypeId, timestamp],
    queryFn: async ({ pageParam, queryKey }) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return searchKindsOfEvents(pageParam);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const totalCnt = lastPage.total.value;
      const totalPageLength = Math.ceil(totalCnt / PAGE_SIZE);
      if (totalPageLength > pages.length) {
        return pages.length + 1;
      } else {
        return undefined;
      }
    },
    staleTime: 1000 * 60 * 10,
  });
  const { isLoading } = brandPrizeEvents;

  const handleClickSubscribeButton = () => {
    keywordQuery
      .mutateAsync({
        keywordId: keywordId,
        isInterest: isInterestKeyword.data?.interestYn !== 'Y',
      })
      .then(response => {
        // if (response && response.code === '000000') isInterestKeyword.refetch();
        isInterestKeyword.refetch();
        serverInterestList.refetch();

        if (response && response.code === '300101') {
          postMessageService.postMessage({
            type: 'toast-link',
            payload: {
              text1: '알림은 최대5개까지 가능해요',
              text2: '관심 브랜드/경품 보기',
              url: '/mypage/interest-brand-prize',
            },
          });
        } else {
          openToSnackbar(
            isInterestKeyword.data?.interestYn !== 'Y'
              ? `${keyword.data.keywordNm} 알림 설정이 완료되었어요`
              : `${keyword.data.keywordNm} 알림 설정이 취소되었어요`,
          );

          if (isInterestKeyword.data?.interestYn !== 'Y') {
            postMessageService.postMessage({
              type: 'open-marketing-push',
              payload: {
                title: '관심 경품이 등록되면 알려드려요!',
                subTitle: '놓치면 아쉬운 신규 이벤트와 혜택을 푸시로 받아보세요',
              },
            });
          } else {
            logAnalyticsEvent({
              eventName: 'click_reward_notification',
              params: { reward_name: keyword.data.keywordNm },
            });
          }
        }
      });
  };

  const handleClickTab = (applyTypeId: number) => {
    webNavigate(`/event/brand-prize/${keywordId}?applyTypeId=${applyTypeId}`);
  };

  const goEventDetailPage = (eventId: number) => {
    logAnalyticsEvent({ eventName: 'click_event', params: { event_id: eventId } });
    navigate(`/event/${eventId}`);
  };

  return (
    !!keyword.data &&
    keyword.data?.deleteYn === 'N' && (
      <div ref={listRef}>
        <NameTagWrapper>
          <BrandPrizeNameTag2
            imageUrl={
              keyword.data?.thumbnailImageUrl ||
              keywordCategories.find(
                ({ keywordCategoryId }) => keyword.data?.keywordCategoryId === keywordCategoryId,
              )?.categoryImageUrl ||
              ''
            }
            subTitle={keyword.data?.keywordCategoryNm || ''}
            title={keyword.data?.keywordNm || ''}
            subscribed={isInterestKeyword.data?.interestYn === 'Y'}
            onClickButton={() => handleClickSubscribeButton()}
          />
        </NameTagWrapper>
        <EventListContainer>
          <ListTabs activeTab={applyTypeId} tabInfo={tabInfo} onClick={handleClickTab} />
          <TitleWrapper>
            <EventUTypography typographyKey="subHeadingB" colorKey="black90">
              <TitleCount>
                {parserUtils.toLimitedString(
                  brandPrizeEvents.data?.pages[0].total.value || 0,
                  9999,
                )}
                건
              </TitleCount>{' '}
              이벤트
            </EventUTypography>
          </TitleWrapper>
          {isLoading ? (
            <EventCardListSkeleton />
          ) : (
            <InfiniteScroll useInfiniteQueryResult={brandPrizeEvents}>
              {brandPrizeEvents.data?.pages[0].total.value > 0 ? (
                <EventListWrapper>
                  {brandPrizeEvents.data?.pages.map((group: any, index: number) => (
                    <EventItemsWrapper key={index}>
                      {group.hits.map((el: any, hitIndex: number) => {
                        const eventData = el._source;
                        return (
                          <React.Fragment key={eventData.event_id}>
                            <EventCard
                              image={eventData.thumbnail_img_url}
                              eventNm={eventData.event_nm}
                              participants={eventData.total_apply_member_cnt}
                              eventEndDt={dayjs.unix(eventData.event_end_dt || 0)}
                              prizeList={eventData.keyword_nms?.slice(1, -1).split('],[') || []}
                              eventApplyType={eventData.apply_type_id}
                              eventApplyPlatform={eventData.apply_platform_id}
                              onClick={() => goEventDetailPage(eventData.event_id)}
                            />
                            {hitIndex === 0 && (
                              <AdBanner
                                placementCd="201023"
                                sspVariant="nameTag"
                                style={{ borderRadius: 20, overflow: 'hidden' }}
                              />
                            )}
                          </React.Fragment>
                        );
                      })}
                    </EventItemsWrapper>
                  ))}
                </EventListWrapper>
              ) : (
                <NoEventContainer minusHeight={190} />
              )}
            </InfiniteScroll>
          )}
        </EventListContainer>
      </div>
    )
  );
};

export default BrandPrizeDetail;
