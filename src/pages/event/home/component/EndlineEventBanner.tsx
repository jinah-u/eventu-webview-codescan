import { styled } from '@mui/material';
import { SearchOptions } from 'Search';
import clockImg from 'assets/images/pages/event/endline_banner_clock.png';
import { EventUChip } from 'components';
import useSearchQuery from 'queries/useSearchQuery';
import { useEffect } from 'react';
import { ReactComponent as FireIcon } from 'assets/icons/ico_fire.svg';

const S = {
  Container: styled('div')`
    position: relative;
    height: 154px;
    border-radius: 20px;
    background-color: ${({ theme }) => theme.palette.brand50.main};
  `,
  ClockImageWrapper: styled('div')`
    height: 100%;
    text-align: right;
  `,
  ClockImage: styled('img')`
    height: 100%;
  `,
  DescContainer: styled('div')`
    position: absolute;
    top: 20px;
    left: 20px;
    display: grid;
    gap: 6px;
  `,
  DescLine1: styled('div')(({ theme }) => ({
    ...theme.typography.body1M,
    color: theme.palette.brand20.main,
    lineHeight: '16px',
  })),
  DescLine2: styled('div')(({ theme }) => ({
    ...theme.typography.display2,
    color: theme.palette.white.main,
    lineHeight: '32px',
    display: 'flex',
    gap: 4,
  })),
  IconWrapper: styled('div')`
    display: relative;
  `,
  ButtonContainer: styled('div')`
    position: absolute;
    bottom: 20px;
    left: 20px;
  `,
  ChipButton: styled(EventUChip)`
    box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.15);
    border: 0;
    background-color: ${({ theme }) => theme.palette.white.main};
    color: ${({ theme }) => theme.palette.brand50.main};
    :hover {
      background-color: ${({ theme }) => theme.palette.brand20.main};
    }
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
    resultColumn: ['event_id'],
  };
  const total = search.data?.result ? Number(search.data.result.hits.total.value) : 0;

  useEffect(() => {
    search.mutate(searchOptions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <S.Container>
      <S.ClockImageWrapper>
        <S.ClockImage src={clockImg} alt="시계 이미지" />
      </S.ClockImageWrapper>
      <S.DescContainer>
        <S.DescLine1>마감임박 이벤트</S.DescLine1>
        <S.DescLine2>
          {Math.min(total, 9999)}건
          <S.IconWrapper>
            <FireIcon style={{ position: 'absolute', width: 32, height: 32, bottom: -2 }} />
          </S.IconWrapper>
        </S.DescLine2>
      </S.DescContainer>
      <S.ButtonContainer>
        <S.ChipButton chiptype="filled" label="지금 참여하기" onClick={onClickButton} />
      </S.ButtonContainer>
    </S.Container>
  );
};

export default EndlineEventBanner;
