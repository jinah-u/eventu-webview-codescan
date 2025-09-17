import { Search } from 'types';
import { EventCard, EventUTypography } from 'components';
import ListTabs from 'components/lists/ListTabs';
import dayjs from 'dayjs';
import useEventQuery from 'queries/useEventQuery';
import * as S from './MyEventTabs.style';
import { Event } from 'types';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import noResultInterestSrc from 'assets/images/pages/mypage/no_result_interest.png';
import noResultApplySrc from 'assets/images/pages/mypage/no_result_apply.png';
import noResultWriteSrc from 'assets/images/pages/mypage/no_result_write.png';
import { NoResultApplyIcon, NoResultInterestIcon, NoResultWriteIcon } from './MyEventTabs.style';
import { PostMessageService } from '../../../../../services';
import { usePostMessage } from '../../../../../hooks';
import React from 'react';
import AdBanner from 'components/ads/banner';

interface MyEventTabsProps {
  activeTab: number;
  setActiveTab: React.Dispatch<React.SetStateAction<number>>;
}

const MyEventTabs = ({ activeTab, setActiveTab }: MyEventTabsProps) => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const tabInfo: Search.TabInfoItem[] = [
    { text: '관심', value: 0 },
    { text: '참여', value: 1 },
    { text: '등록', value: 2 },
  ];

  const queryResult = useEventQuery.useMyEventListInfiniteQuery(activeTab);
  const total = queryResult.data?.pages.at(-1)?.pagination.total || 0;

  const navigate = useCustomNavigate();

  const handleClickCard = (item: Event.Response.List) => {
    logAnalyticsEvent({ eventName: 'click_event', params: { event_id: item.eventId } });
    navigate(`/event/${item.eventId}`);
  };

  const handleClickTab = (clickedTab: number) => {
    setActiveTab(clickedTab);
  };

  return (
    <>
      <S.TabsHeader>
        <S.TabsHeaderDesc>
          <S.TabsHeaderTitle>마이이벤트</S.TabsHeaderTitle>
          <S.TabsHeaderTotal>전체 {total}개</S.TabsHeaderTotal>
        </S.TabsHeaderDesc>
        <ListTabs activeTab={activeTab} onClick={handleClickTab} tabInfo={tabInfo} />
      </S.TabsHeader>
      <S.TabContentContainer>
        {!!total ? (
          <S.TabContentInfiniteScroll useInfiniteQueryResult={queryResult}>
            {!!queryResult.data &&
              queryResult.data?.pages.map(page =>
                page.list.map((item, idx) => (
                  <React.Fragment key={item.eventId}>
                    <EventCard
                      eventNm={item.eventNm}
                      participants={item.eventApplicants}
                      eventEndDt={!!item.eventEndDt ? dayjs.unix(item.eventEndDt) : dayjs()}
                      eventApplyType={item.eventApplyTypeId}
                      eventApplyPlatform={item.eventApplyPlatformId}
                      prizeList={item.keywordList.map(keyword => keyword.keywordNm)}
                      image={item.eventThumbnailImageUrl}
                      onClick={() => handleClickCard(item)}
                    />
                    {idx === 0 && (
                      <AdBanner
                        placementCd="201025"
                        sspVariant="nameTag"
                        style={{ borderRadius: 20, overflow: 'hidden' }}
                      />
                    )}
                  </React.Fragment>
                )),
              )}
          </S.TabContentInfiniteScroll>
        ) : (
          <S.NoResultContainer>
            <S.NoResultContentContainer>
              {activeTab === 0 && (
                <>
                  <NoResultInterestIcon>
                    <img src={noResultInterestSrc} alt="결과없음 아이콘" />
                  </NoResultInterestIcon>
                  <EventUTypography typographyKey="body2" colorKey="black50">
                    관심 이벤트가 없어요.
                    <br />
                    이벤트를 찾아보세요.
                  </EventUTypography>
                </>
              )}
              {activeTab === 1 && (
                <>
                  <NoResultApplyIcon>
                    <img src={noResultApplySrc} alt="결과없음 아이콘" />
                  </NoResultApplyIcon>
                  <EventUTypography typographyKey="body2" colorKey="black50">
                    참여한 이벤트가 없어요.
                    <br />
                    마감되기 전에 빨리 참여하세요.
                  </EventUTypography>
                </>
              )}
              {activeTab === 2 && (
                <>
                  <NoResultWriteIcon>
                    <img src={noResultWriteSrc} alt="결과없음 아이콘" />
                  </NoResultWriteIcon>
                  <EventUTypography typographyKey="body2" colorKey="black50">
                    등록한 이벤트가 없어요.
                    <br />
                    이벤트 등록하고 포인트도 적립해보세요.
                  </EventUTypography>
                </>
              )}
            </S.NoResultContentContainer>
          </S.NoResultContainer>
        )}
      </S.TabContentContainer>
    </>
  );
};

export default MyEventTabs;
