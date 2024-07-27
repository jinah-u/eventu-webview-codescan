import { TabInfoItem } from 'Search';
import { EventCard, EventUTypography } from 'components';
import ListTabs from 'components/lists/ListTabs';
import dayjs from 'dayjs';
import useEventQuery from 'queries/useEventQuery';
import { useEffect, useState } from 'react';
import * as S from './MyEventTabs.style';
import { useRoute } from 'hooks';
import { snackbarStore } from 'stores';
import { Event } from 'types/event';
import { useCustomNavigate } from '../../../../../hooks/useCustomNavigate';

const MyEventTabs = () => {
  const tabInfo: TabInfoItem[] = [
    { text: '관심', value: 0 },
    { text: '참여', value: 1 },
    { text: '작성', value: 2 },
  ];
  const [activeTab, setActiveTab] = useState<number>(0);

  const queryResult = useEventQuery.useMyEventListInfiniteQuery(activeTab);
  const total = queryResult.data?.pages.at(-1)?.pagination.total || 0;

  //const navigate = useRoute();
  const navigate = useCustomNavigate();
  const { openToSnackbar } = snackbarStore();

  useEffect(() => {
    const storedValue = sessionStorage.getItem(`my-event-activetab`);
    storedValue && setActiveTab(Number(storedValue));
  }, []);

  // 스크롤 제어 [start]
  useEffect(() => {
    const handleScroll = () =>
      sessionStorage.setItem(`my-event-scroll-${activeTab}`, window.scrollY.toString());

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeTab]);

  useEffect(() => {
    const yPosition = sessionStorage.getItem(`my-event-scroll-${activeTab}`);
    if (!!yPosition)
      setTimeout(() => window.scrollTo({ left: 0, top: Number(yPosition), behavior: 'smooth' }), 0);
  }, [activeTab]);
  // 스크롤 제어 [end]

  const handleClickCard = (item: Event.Response.List) => {
    if (!!item && item.deleteYn === 'N' && item.blockYn === 'N') {
      navigate(`/event/${item.eventId}`);
    } else {
      openToSnackbar('삭제된 이벤트는 열람할 수 없어요.');
    }
  };

  const handleClickTab = (clickedTab: unknown) => {
    if (typeof clickedTab === 'number') {
      sessionStorage.setItem(`my-event-activetab`, clickedTab.toString());
      setActiveTab(clickedTab);
    }
  };

  return (
    <>
      <S.TabsHeader>
        <S.TabsHeaderDesc>
          <S.TabsHeaderTitle>마이이벤트</S.TabsHeaderTitle>
          <S.TabsHeaderTotal>전체 {total}개</S.TabsHeaderTotal>
        </S.TabsHeaderDesc>
        <ListTabs activeTab={activeTab} setActiveTab={handleClickTab} tabInfo={tabInfo} />
      </S.TabsHeader>
      <S.TabContentContainer>
        {!!total ? (
          <S.TabContentInfiniteScroll useInfiniteQueryResult={queryResult}>
            {!!queryResult.data &&
              queryResult.data?.pages.map(page =>
                page.list.map(item => (
                  <EventCard
                    key={item.eventId}
                    eventNm={item.eventNm}
                    participants={item.eventApplicants}
                    eventEndDt={!!item.eventEndDt ? dayjs.unix(item.eventEndDt) : dayjs()}
                    eventApplyType={item.eventApplyTypeId}
                    eventApplyPlatform={item.eventApplyPlatformId}
                    prizeList={item.keywordList.map(keyword => keyword.keywordNm)}
                    image={item.eventThumbnailImageUrl}
                    onClick={() => handleClickCard(item)}
                    style={{ marginBottom: 16 }}
                  />
                )),
              )}
          </S.TabContentInfiniteScroll>
        ) : (
          <S.NoResultContainer>
            <S.NoResultContentContainer>
              {activeTab === 0 && (
                <>
                  <S.NoResultInterestIcon />
                  <EventUTypography typographyKey="body2" colorKey="black50">
                    관심 이벤트가 없어요.
                    <br />
                    이벤트를 찾아보세요.
                  </EventUTypography>
                </>
              )}
              {activeTab === 1 && (
                <>
                  <S.NoResultApplyIcon />
                  <EventUTypography typographyKey="body2" colorKey="black50">
                    참여한 이벤트가 없어요.
                    <br />
                    마감되기 전에 빨리 참여하세요.
                  </EventUTypography>
                </>
              )}
              {activeTab === 2 && (
                <>
                  <S.NoResultWriteIcon />
                  <EventUTypography typographyKey="body2" colorKey="black50">
                    작성 이벤트가 없어요.
                    <br />
                    이벤트 공유하고 포인트도 적립해보세요.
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
