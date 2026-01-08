import EventUTypography from '../../../../components/typography/EventUTypography';
import { EventUBtn } from '../../../../components';
import { parserUtils } from '../../../../utils';
import { Keyword } from '../../../../types';
import { eventStore } from '../../../../stores';
import { Box, CircularProgress } from '@mui/material';
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';
import useEventQuery from '../../../../queries/useEventQuery';
import { useState, useRef, useEffect, useCallback } from 'react';
import {
  ChipTextWrap,
  FooterContainer,
  Host,
  LoadingContainer,
  PageContainer,
  TitleContainer,
} from '../event.write.style';
import EventUChip from '../../../../components/chips/EventUChip';
import img3DHand from 'assets/images/pages/event/img_3d_hand.png';
import { eventUColor } from 'constants/colors';

const HostEventItem = ({
  eventId,
  eventTitle,
  eventApplyTypeId,
  keywordList,
  eventApplyIconUrl,
}: {
  eventId: number;
  eventTitle: string;
  eventApplyTypeId: number;
  keywordList: Keyword.Keyword[];
  eventApplyIconUrl: string;
}) => {
  const navigate = useCustomNavigate();
  const { applyTypes } = eventStore();

  const chipList = [
    // 이벤트 경품
    ...keywordList.slice(0, 2).map(k => k.keywordNm),
    // 참여 유형
    applyTypes.find(t => t.value === eventApplyTypeId)?.label,
  ].filter(e => !!e);

  return (
    <Host.EventBoxWrapper onClick={() => navigate(`/event/${eventId}`)}>
      <Box>
        <EventUTypography
          typographyKey="body1M"
          style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {eventTitle}
        </EventUTypography>
      </Box>

      <Host.EventChipsList sx={{ padding: 0, marginTop: '8px' }}>
        <Host.HostChipWrapper>
          <img src={eventApplyIconUrl} alt="" />
        </Host.HostChipWrapper>
        {chipList.map((prize, idx) => (
          <EventUChip key={idx} label={prize} chiptype="filled" disablePressEffect />
        ))}
      </Host.EventChipsList>
    </Host.EventBoxWrapper>
  );
};

const SCROLL_POSITION_KEY = 'eventHostScrollPosition';

const EventWriteHost = () => {
  const navigate = useCustomNavigate();
  const { applyPlatforms } = eventStore();

  const inputRef = useRef<HTMLInputElement>();
  const searchResultContainerRef = useRef<HTMLDivElement>(null);

  const [searchText, setSearchText] = useState<string>('');
  const [eventHostInput, setEventHostInput] = useState<string>('');
  const [queryEnabled, setQueryEnabled] = useState<boolean>(false);
  const [searchPerformed, setSearchPerformed] = useState<boolean>(false);
  const [eventWriteData, setEventWriteData] = useState<any>({});
  const [selectedPlatform, setSelectedPlatform] = useState<any>({});

  const eventList = useEventQuery.useEventListByHostInfiniteQuery(searchText, queryEnabled);

  // 페이지가 보일 때마다 실행 (visibilitychange 이벤트 사용)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        const savedScrollPosition = sessionStorage.getItem(SCROLL_POSITION_KEY);

        if (savedScrollPosition && searchResultContainerRef.current) {
          const scrollTop = parseInt(savedScrollPosition);

          setTimeout(() => {
            if (searchResultContainerRef.current) {
              searchResultContainerRef.current.scrollTop = scrollTop;
            }
          }, 0);

          setTimeout(() => {
            if (searchResultContainerRef.current) {
              searchResultContainerRef.current.scrollTop = scrollTop;
            }
          }, 100);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // focus 이벤트로도 시도
  useEffect(() => {
    const handleFocus = () => {
      console.log('Window focused - restoring scroll');
      const savedScrollPosition = sessionStorage.getItem(SCROLL_POSITION_KEY);

      if (savedScrollPosition && searchResultContainerRef.current) {
        const scrollTop = parseInt(savedScrollPosition);

        setTimeout(() => {
          if (searchResultContainerRef.current) {
            searchResultContainerRef.current.scrollTop = scrollTop;
          }
        }, 0);

        setTimeout(() => {
          if (searchResultContainerRef.current) {
            searchResultContainerRef.current.scrollTop = scrollTop;
          }
        }, 100);
      }
    };

    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  // 초기 데이터 및 검색어 복원
  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem('event-write-data') || '{}');

    setEventWriteData(storedData);
    setSelectedPlatform(
      applyPlatforms.find(platform => platform.value === Number(storedData?.eventApplyPlatformId)),
    );

    // 초기 로드 시에도 스크롤 복원 시도
    const savedScrollPosition = sessionStorage.getItem(SCROLL_POSITION_KEY);
    if (savedScrollPosition) {
      setTimeout(() => {
        if (searchResultContainerRef.current) {
          searchResultContainerRef.current.scrollTop = parseInt(savedScrollPosition);
        }
      }, 300);
    }
  }, []);

  // 데이터 로드 후 스크롤 복원
  useEffect(() => {
    if (!eventList.data || eventList.isLoading) return;

    const savedScrollPosition = sessionStorage.getItem(SCROLL_POSITION_KEY);

    if (savedScrollPosition && searchResultContainerRef.current) {
      const scrollTop = parseInt(savedScrollPosition);

      setTimeout(() => {
        if (searchResultContainerRef.current) {
          searchResultContainerRef.current.scrollTop = scrollTop;
        }
      }, 100);

      setTimeout(() => {
        if (searchResultContainerRef.current) {
          searchResultContainerRef.current.scrollTop = scrollTop;
        }
      }, 300);
    }
  }, [eventList.data, eventList.isLoading]);

  useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }, []);

  // 스크롤 위치를 실시간으로 저장
  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = (e.target as HTMLDivElement).scrollTop;
    sessionStorage.setItem(SCROLL_POSITION_KEY, scrollTop.toString());
  }, []);

  const handleNextPage = useCallback(
    (e: React.MouseEvent) => {
      // 모든 기본 동작 차단
      e.preventDefault();
      e.stopPropagation();
      e.nativeEvent.stopImmediatePropagation();

      // 현재 활성화된 요소에서 포커스 제거
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }

      // 현재 스크롤 위치 저장
      if (searchResultContainerRef.current) {
        const scrollTop = searchResultContainerRef.current.scrollTop;
        sessionStorage.setItem(SCROLL_POSITION_KEY, scrollTop.toString());

        // 스크롤 위치 고정 시도
        const currentScroll = scrollTop;
        searchResultContainerRef.current.style.pointerEvents = 'none';

        // 스크롤이 변경되지 않도록 감시
        const preventScroll = () => {
          if (
            searchResultContainerRef.current &&
            searchResultContainerRef.current.scrollTop !== currentScroll
          ) {
            searchResultContainerRef.current.scrollTop = currentScroll;
          }
        };

        const intervalId = setInterval(preventScroll, 10);

        setTimeout(() => {
          clearInterval(intervalId);
        }, 500);
      }

      const newData = {
        ...eventWriteData,
        eventHost: searchText,
      };
      localStorage.setItem('event-write-data', JSON.stringify(newData));
      navigate(`/event/write/terms`);
    },
    [searchText, eventWriteData, navigate],
  );

  const handleEventSearchByHost = () => {
    const trimmedInput = eventHostInput.trim();
    if (trimmedInput.length < 2) {
      return;
    }

    sessionStorage.removeItem(SCROLL_POSITION_KEY);

    setSearchText(trimmedInput);
    setQueryEnabled(true);
    setSearchPerformed(true);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      inputRef.current?.blur();
      handleEventSearchByHost();
    }
  };

  const renderSearchResultText = () => {
    if (!eventList.isLoading && !eventList.isFetching && !hasData) {
      return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <EventUTypography typographyKey="body2B" colorKey="black60">
            [{searchText}]
          </EventUTypography>
          <EventUTypography typographyKey="body2" colorKey="black40">
            이벤트가 없어요
          </EventUTypography>
        </Box>
      );
    } else if (hasData) {
      return (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            flexWrap: 'wrap',
            lineHeight: '1.43',
          }}>
          <EventUTypography typographyKey="body2B" colorKey="black60">
            [{searchText}]
          </EventUTypography>
          <Box sx={{ display: 'flex', gap: '4px' }}>
            <EventUTypography typographyKey="body2" colorKey="black40">
              이벤트가
            </EventUTypography>
            <EventUTypography typographyKey="body2B" colorKey="black60">
              {eventList.data?.pages?.[0]?.pagination.total}건
            </EventUTypography>
            <EventUTypography typographyKey="body2" colorKey="black40">
              진행중이에요
            </EventUTypography>
          </Box>
        </Box>
      );
    }
    return null;
  };

  const hasData = eventList.data?.pages?.[0]?.list.length > 0;

  const isButtonDisabled = !searchPerformed || eventList.isLoading;

  const BottomContainer = ({
    children,
    hasData,
  }: {
    children: React.ReactNode;
    hasData: boolean;
  }) => <Box style={{ display: hasData ? 'block' : 'none' }}>{children}</Box>;

  return (
    <PageContainer
      style={{ minHeight: '100dvh', ...(hasData && { backgroundColor: eventUColor.brand5 }) }}>
      <TitleContainer style={{ backgroundColor: eventUColor.white }}>
        <ChipTextWrap>
          <img src={selectedPlatform?.colorIconUrl} alt="" style={{ width: '24px' }} />
          <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
            {selectedPlatform?.label}
          </EventUTypography>
        </ChipTextWrap>
        <EventUTypography typographyKey="subHeadingB">이벤트를 진행하는</EventUTypography>
        <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
          주최사
          <EventUTypography typographyKey="subHeadingB" inline>
            를 입력해 주세요
          </EventUTypography>
        </EventUTypography>
        <Host.HandImage src={img3DHand} alt="" />
      </TitleContainer>

      <Host.HostSearchContainer>
        <Host.HostInput
          value={eventHostInput}
          ref={inputRef}
          onChange={ev => {
            const value = parserUtils.trimSpecialChars(ev.target.value);
            setEventHostInput(value);
          }}
          maxLength={15}
          onKeyDown={handleKeyDown}
        />
        <EventUBtn
          buttontype="primaryFilledBlack"
          disabled={eventHostInput.trim().length < 2}
          onClick={handleEventSearchByHost}>
          검색
        </EventUBtn>
      </Host.HostSearchContainer>

      {eventList.isFetching && !eventList.isFetchingNextPage && (
        <LoadingContainer>
          <CircularProgress size={30} />
        </LoadingContainer>
      )}
      {!eventList.isFetching && searchText && (
        <Host.SearchResultTextContainer hasData={hasData}>
          {renderSearchResultText()}
        </Host.SearchResultTextContainer>
      )}

      <BottomContainer hasData={hasData}>
        <Host.SearchResultContainer ref={searchResultContainerRef} onScroll={handleScroll}>
          <Host.SearchTitleContainer>
            <EventUTypography typographyKey="body1B" colorKey="brand70">
              아래 이벤트를 확인해 주세요
            </EventUTypography>
            <EventUTypography typographyKey="body3" colorKey="brand50" style={{ opacity: '0.5' }}>
              이미 등록된 이벤트는 포인트 적립이 불가해요!
            </EventUTypography>
          </Host.SearchTitleContainer>

          <Host.StyledInfinityScroll useInfiniteQueryResult={eventList} padding="0 20px 100px 20px">
            {eventList.data?.pages.map((page: any) =>
              page.list.map((event: any) => (
                <HostEventItem
                  key={event.idx}
                  eventId={event.eventId}
                  eventTitle={event.eventNm}
                  eventApplyTypeId={event.eventApplyTypeId}
                  eventApplyIconUrl={
                    applyPlatforms.find(
                      platform => platform.value === Number(event.eventApplyPlatformId),
                    )?.iconUrl || ''
                  }
                  keywordList={event.keywordList || []}
                />
              )),
            )}
          </Host.StyledInfinityScroll>
        </Host.SearchResultContainer>
      </BottomContainer>

      <FooterContainer>
        <EventUBtn
          buttontype="primaryFilled"
          onClick={handleNextPage}
          onTouchStart={e => {
            e.preventDefault();
          }}
          fullWidth
          disabled={isButtonDisabled}>
          {searchText && !eventList.isLoading
            ? '‘' +
              (searchText.length > 10 ? searchText.slice(0, 10) + '...' : searchText) +
              '’ 이벤트 등록하기'
            : '이벤트 등록하기'}
        </EventUBtn>
      </FooterContainer>
    </PageContainer>
  );
};

export default EventWriteHost;
