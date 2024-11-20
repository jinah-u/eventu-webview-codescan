import { styled } from '@mui/material';
import { Search } from 'types';
import { EventUChip } from 'components';
import useSearchQuery from 'queries/useSearchQuery';
import { useEffect } from 'react';
import { ReactComponent as FireIcon } from 'assets/icons/ico_fire_hd.svg';
import { parserUtils } from 'utils';

const S = {
  Container: styled('div')`
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: space-between;
    position: relative;
    padding: 20px;
    border-radius: 20px;
    box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.1);
    background-color: ${({ theme }) => theme.palette.white.main};
  `,
  DescContainer: styled('div')`
    display: flex;
    flex-flow: column;
    gap: 6px;
  `,
  DescLine1: styled('div')(({ theme }) => ({
    ...theme.typography.body1M,
    color: theme.palette.brand50.main,
    lineHeight: '24px',
  })),
  DescLine2: styled('div')(({ theme }) => ({
    ...theme.typography.display2,
    color: theme.palette.brand70.main,
    lineHeight: '32px',
    display: 'flex',
    gap: 2,
  })),
  IconWrapper: styled('div')`
    position: relative;
  `,
  ButtonContainer: styled('div')``,
  Chip: styled(EventUChip)(({ theme }) => ({
    ':hover': {
      backgroundColor: theme.palette.white.main,
    },
  })),
};

interface EndlineEventBannerProps {
  onClickButton?: () => any;
}

const EndlineEventBanner = ({ onClickButton }: EndlineEventBannerProps) => {
  const search = useSearchQuery.useGetSearchResultQuery();
  const searchOptions: Search.SearchOptions = {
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
      <S.DescContainer>
        <S.DescLine1>마감임박 이벤트</S.DescLine1>
        <S.DescLine2>
          {parserUtils.toLimitedString(total, 9999)}건
          <S.IconWrapper>
            <FireIcon style={{ position: 'absolute', width: 32, height: 32, bottom: -2 }} />
          </S.IconWrapper>
        </S.DescLine2>
      </S.DescContainer>
      <S.ButtonContainer>
        <S.Chip chiptype="filled3" label="지금 참여하기" onClick={onClickButton} />
      </S.ButtonContainer>
    </S.Container>
  );
};

export default EndlineEventBanner;
