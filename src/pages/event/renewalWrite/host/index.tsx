import EventUTypography from '../../../../components/typography/EventUTypography';
import styled from '@emotion/styled';
import { EventUBtn } from '../../../../components';
import EventUInput from '../../../../components/forms/EventUInput';
import { parserUtils } from '../../../../utils';
import { Keyword } from '../../../../types';
import { eventStore } from '../../../../stores';
import { useParams } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';
import useEventQuery from '../../../../queries/useEventQuery';
import { useState, useRef, useEffect } from 'react';
import {
  ChipTextWrap,
  FooterContainer,
  LoadingContainer,
  PageContainer,
  TitleContainer,
} from '../event.write.style';
import EventUChip from '../../../../components/chips/EventUChip';
import { eventUColor } from '../../../../constants/colors';
import InfinityScroll from '../../../../components/lists/InfinityScroll';
import img3DHand from 'assets/images/pages/event/img_3d_hand.png';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';

const StyledInfinityScroll = styled(InfinityScroll)({
  // height: '100%',
});

const EventChipsList = styled(Box)({
  display: 'flex',
  gap: '8px',
  overflowX: 'scroll',
  scrollbarWidth: 'none',
  webkitScrollbar: 'none',
});

// const PageDivider = styled(Divider)({
//   borderWidth: '8px',
//   margin: '44px 0 0 0',
// });

const EventBoxWrapper = styled(Box)({
  boxShadow: 'rgba(0, 0, 0, 0.1)',
  border: '1px solid #eee',
  borderRadius: '20px',
  padding: '20px',
  marginBottom: '10px',
  backgroundColor: eventUColor.white,
});

// const SvgIcon = styled('div')(
//   ({ svgUrl, backgroundColor }: { svgUrl: string; backgroundColor: string }) => ({
//     width: 20,
//     height: 20,
//     backgroundColor: backgroundColor,
//     maskImage: `url(${svgUrl})`,
//     WebkitMaskImage: `url(${svgUrl})`,
//     maskSize: 'contain',
//     WebkitMaskSize: 'contain',
//     maskRepeat: 'no-repeat',
//     WebkitMaskRepeat: 'no-repeat',
//     maskPosition: 'center',
//     WebkitMaskPosition: 'center',
//   }),
// );

const SearchResultContainer = styled(Box)({
  backgroundColor: eventUColor.brand5,
  width: '100%',
  height: 'calc(100% - 300px)',
  flexGrow: 1,
  overflowY: 'auto',
  zIndex: 1,
  position: 'absolute',
  top: '230px',
});

const HostSearchContainer = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '10px',
  margin: '0 20px',
});

const HostInput = styled(EventUInput)({
  width: '100%',
});

const SearchTitleContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  padding: '33px 20px 20px',
});

const SearchResultTextContainer = styled(Box)<{ hasData?: boolean }>(props => ({
  padding: '10px 36px 30px',
  ...(props.hasData && {
    borderBottomRightRadius: '20px',
    borderBottomLeftRadius: '20px',
    boxShadow: '0px 3px 8px 0px rgba(0, 0, 0, 0.10)',
    zIndex: 2,
    backgroundColor: eventUColor.white,
  }),
}));

const HostChipWrapper = styled(Box)(props => ({
  backgroundColor: (props.theme as any).palette.black2.main,
  borderRadius: '100px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '4px',
}));

const HandImage = styled('img')({
  position: 'absolute',
  right: 0,
  width: '87px',
});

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
    <EventBoxWrapper onClick={() => navigate(`/event/${eventId}`)}>
      <Box>
        <EventUTypography
          typographyKey="body1M"
          style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {eventTitle}
        </EventUTypography>
      </Box>

      <EventChipsList sx={{ padding: 0, marginTop: '8px' }}>
        <HostChipWrapper>
          <img src={eventApplyIconUrl} alt="" />
          {/*<SvgIcon svgUrl={eventApplyIconUrl} backgroundColor={eventUColor.black40} />*/}
        </HostChipWrapper>
        {chipList.map((prize, idx) => (
          <EventUChip key={idx} label={prize} chiptype="filled" disablePressEffect />
        ))}
      </EventChipsList>
    </EventBoxWrapper>
  );
};

const EventWriteHost = () => {
  const msgService = new PostMessageService();
  const navigate = useCustomNavigate();
  const pathParams = useParams();
  const { applyPlatforms } = eventStore();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const inputRef = useRef<HTMLInputElement>(null);

  const [searchText, setSearchText] = useState<string>('');
  const [eventHostInput, setEventHostInput] = useState<string>('');
  const [queryEnabled, setQueryEnabled] = useState<boolean>(false);
  const [searchPerformed, setSearchPerformed] = useState<boolean>(false);

  const eventList = useEventQuery.useEventListByHostInfiniteQuery(searchText, queryEnabled);

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'event_view_write_organizer' });
  }, []);

  // useEffect(() => {
  //   setTimeout(() => {
  //     inputRef.current?.focus();
  //     inputRef.current.click();
  //   }, 100);
  // }, []);

  useEffect(() => {
    // if (inputRef.current && msgService.platform.os === 'android') {
    //   try {
    //     msgService.postMessage({
    //       type: 'keyboard-visible',
    //       payload: { type: 'show' },
    //     });
    //   } catch (e: any) {
    //     console.error('Error getting event list', e);
    //   } finally {
    //     inputRef.current.focus();
    //     inputRef.current.click();
    //   }
    // } else {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
    // }
  }, []);

  const selectedPlatform = applyPlatforms.find(
    platform => platform.value === Number(pathParams.platformId),
  );

  const handleNextPage = () => {
    const initValues = {
      eventApplyPlatformId: pathParams.platformId,
      eventHost: searchText,
    };
    navigate(`/event/write/terms?initValues=${parserUtils.encode(initValues)}`, {
      state: { eventApplyPlatformId: pathParams.platformId, eventHost: searchText },
    });
  };

  const handleEventSearchByHost = () => {
    const trimmedInput = eventHostInput.trim();
    if (trimmedInput.length < 2) {
      return;
    }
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
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <EventUTypography typographyKey="body2B" colorKey="black60">
            [{searchText}]
          </EventUTypography>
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
      );
    }
    return null;
  };

  const hasData = eventList.data?.pages?.[0]?.list.length > 0;

  const isButtonDisabled = !searchPerformed || eventList.isLoading;

  return (
    <PageContainer style={{ minHeight: '100dvh' }}>
      <TitleContainer>
        <ChipTextWrap>
          <img src={selectedPlatform.colorIconUrl} alt="" style={{ width: '24px' }} />
          <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
            {selectedPlatform.label}
          </EventUTypography>
        </ChipTextWrap>
        <EventUTypography typographyKey="subHeadingB">이벤트를 진행하는</EventUTypography>
        <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
          주최사
          <EventUTypography typographyKey="subHeadingB" inline>
            를 입력해 주세요
          </EventUTypography>
        </EventUTypography>
        <HandImage src={img3DHand} alt="" />
      </TitleContainer>

      <HostSearchContainer>
        <HostInput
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
      </HostSearchContainer>

      {eventList.isFetching && !eventList.isFetchingNextPage && (
        <LoadingContainer>
          <CircularProgress size={30} />
        </LoadingContainer>
      )}
      {!eventList.isFetching && searchText && (
        <SearchResultTextContainer hasData={hasData}>
          {renderSearchResultText()}
        </SearchResultTextContainer>
      )}
      {hasData && (
        <SearchResultContainer>
          <SearchTitleContainer>
            <EventUTypography typographyKey="body1B" colorKey="brand70">
              아래 이벤트를 확인해 주세요
            </EventUTypography>
            <EventUTypography typographyKey="body3" colorKey="brand50" style={{ opacity: '0.5' }}>
              이미 등록된 이벤트는 포인트 적립이 불가해요!
            </EventUTypography>
          </SearchTitleContainer>

          <StyledInfinityScroll useInfiniteQueryResult={eventList} padding="0 20px 100px 20px">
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
          </StyledInfinityScroll>
        </SearchResultContainer>
      )}

      <FooterContainer>
        <EventUBtn
          buttontype="primaryFilled"
          onClick={() => {
            handleNextPage();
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
