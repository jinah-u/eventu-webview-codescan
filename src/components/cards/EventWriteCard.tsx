import { Collapse, styled } from '@mui/material';
import { ReactComponent as ArrowDownIcon } from 'assets/icons/select_ico_under_arrow.svg';
import Rotate from 'components/rotate/Rotate';
import { PropsWithChildren } from 'react';

const S = {
  Card: styled('div')(({ theme }) => ({
    padding: '10px 20px',
    backgroundColor: theme.palette.white.main,
    boxShadow: `0 0 4px 0 rgba(0,0,0,0.1)`,
    borderRadius: 20,
    marginBottom: 12,
  })),
  CardHeader: styled('div')(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...theme.typography.body2M,
  })),
  CardHeaderTitleWrapper: styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  })),
  CardHeaderTitleIndexWrapper: styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    height: 20,
    width: 20,
    backgroundColor: theme.palette.brand50.main,
    color: theme.palette.white.main,
    borderRadius: 64,
    fontSize: 12,
  })),
  CardHeaderTitleIndex: styled('div')(({ theme }) => ({
    width: '100%',
    textAlign: 'center',
  })),
  CardHeaderTitleContent: styled('span')(({ theme }) => ({})),
  CardContent: styled('div')(({ theme }) => ({
    borderTop: `1px solid ${theme.palette.black6.main}`,
    marginTop: 12,
    padding: '20px 0',
    '& > *': {
      marginBottom: 4,
    },
  })),
};

interface EventWriteCardProps extends PropsWithChildren {
  isExpanded?: boolean;
  onClickHeader?: (cardIndex: number) => any;
  cardIndex: number;
  title: string;
}

const EventWriteCard = (props: EventWriteCardProps) => {
  const handleClickHeader = (e: any) => props.onClickHeader && props.onClickHeader(props.cardIndex);

  return (
    <S.Card>
      <S.CardHeader onClick={handleClickHeader}>
        <S.CardHeaderTitleWrapper>
          <S.CardHeaderTitleIndexWrapper>
            <S.CardHeaderTitleIndex>{props.cardIndex}</S.CardHeaderTitleIndex>
          </S.CardHeaderTitleIndexWrapper>
          <S.CardHeaderTitleContent>{props.title}</S.CardHeaderTitleContent>
        </S.CardHeaderTitleWrapper>
        <Rotate isRotate={props.isExpanded} millis={300}>
          <ArrowDownIcon />
        </Rotate>
      </S.CardHeader>
      <Collapse in={props.isExpanded}>
        <S.CardContent>{props.children}</S.CardContent>
      </Collapse>
    </S.Card>
  );
};

export default EventWriteCard;
