import { styled } from '@mui/material';
import { SearchOptions } from 'Search';
import EventClockLottie from 'assets/lotties/EventClockLottie';
import { EventUBtn, EventUTypography } from 'components';
import useSearchQuery from 'queries/useSearchQuery';
import { useEffect } from 'react';

const S = {
  Container: styled('div')`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 8px;
    padding: 16px;
    background-color: ${({ theme }) => theme.palette.brand5.main};
    border-radius: 20px;
  `,
  ImageWrapper: styled('div')`
    width: 60px;
    height: 60px;
  `,
  DescriptionWrapper: styled('div')`
    & > * {
      display: inline;
    }
  `,
  EventUBtn: styled(EventUBtn)`
    background-color: ${({ theme }) => theme.palette.white.main};
  `,
};

interface EndlineEventBannerProps {
  onClickButton?: () => any;
}

const EndlineEventBanner = ({ onClickButton }: EndlineEventBannerProps) => {
  const search = useSearchQuery.useGetSearchResultQuery();
  const searchOptions: SearchOptions = {
    index: 'event',
    queryType: 'endlineEvent',
    resultColumn: [],
    start: 0,
    size: 9999,
  };
  const endlineEventTotal =
    search.data && search.data.result ? Number(search.data.result.hits.total.value) : 0;

  useEffect(() => {
    search.mutate(searchOptions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <S.Container>
      <S.ImageWrapper>
        <EventClockLottie />
      </S.ImageWrapper>
      <S.DescriptionWrapper>
        <EventUTypography typographyKey="subHeadingB" colorKey="black100">
          곧 종료되는 이벤트{' '}
        </EventUTypography>
        <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
          {endlineEventTotal.toLocaleString()}건
        </EventUTypography>
      </S.DescriptionWrapper>
      <S.EventUBtn buttontype="secondaryOutlineBrand50" onClick={onClickButton}>
        지금 참여하기
      </S.EventUBtn>
    </S.Container>
  );
};

export default EndlineEventBanner;
