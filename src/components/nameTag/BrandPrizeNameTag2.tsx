import { styled } from '@mui/material';
import AlertIcon from 'assets/icons/AlertIcon';
import EventUBtn from 'components/buttons/BasicBtn';
import { BaseNameTag2, BaseNameTagProps } from './BaseNameTag';

const S = {
  SubTitle: styled('span')(({ theme }) => ({
    ...theme.typography.body2,
    ...theme.palette.black50,
  })),
  Title: styled('span')(({ theme }) => ({
    ...theme.typography.body1B,
    ...theme.palette.black90,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: 'calc(100vw - 104px)',
  })),
  Container: styled('div')`
    gap: 16px;
    display: flex;
    flex-direction: column;
  `,
  SubscriptionButton: styled(EventUBtn)`
    width: 100%;
    gap: 8px;
    padding: 0px;
  `,

  SubscriptionActiveButton: styled(EventUBtn)`
    border-radius: 10px;
    height: 38px;
    width: 100%;
    gap: 8px;
    padding: 0px;
    font-family: 'Noto Sans KR';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
  `,
};

interface BrandPrizeNameTagProps extends Omit<BaseNameTagProps, 'children'> {
  subTitle: string;
  title: string;
  subscribed?: boolean;
  onClickImage?: () => unknown;
  onClickTitle?: () => unknown;
  onClickSubTitle?: () => unknown;
  onClickButton?: () => unknown;
}

const BrandPrizeNameTag2 = ({
  imageUrl,
  subTitle,
  title,
  subscribed,
  onClickImage,
  onClickTitle,
  onClickSubTitle,
  onClickButton,
}: BrandPrizeNameTagProps) => (
  <S.Container>
    <BaseNameTag2 imageUrl={imageUrl} onClickImage={onClickImage}>
      <S.SubTitle onClick={onClickTitle}>{subTitle}</S.SubTitle>
      <S.Title onClick={onClickSubTitle}>{title}</S.Title>
    </BaseNameTag2>
    {subscribed ? (
      <S.SubscriptionButton buttontype="secondaryOutlineBlack30" onClick={onClickButton}>
        알림 설정 중
        <AlertIcon />
      </S.SubscriptionButton>
    ) : (
      <S.SubscriptionActiveButton buttontype="primaryFilled" onClick={onClickButton}>
        알림 받기
        <AlertIcon />
      </S.SubscriptionActiveButton>
    )}
  </S.Container>
);

export default BrandPrizeNameTag2;
