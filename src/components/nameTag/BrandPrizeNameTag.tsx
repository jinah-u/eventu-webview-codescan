import { styled } from '@mui/material';
import AlertIcon from 'assets/icons/AlertIcon';
import EventUBtn from 'components/buttons/BasicBtn';
import { BaseNameTag, BaseNameTagProps } from './BaseNameTag';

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
    maxWidth: 200,
  })),
  SubscriptionButton: styled(EventUBtn)`
    width: 122px;
    gap: 8px;
    padding: 0px;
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

const BrandPrizeNameTag = ({
  imageUrl,
  subTitle,
  title,
  subscribed,
  onClickImage,
  onClickTitle,
  onClickSubTitle,
  onClickButton,
}: BrandPrizeNameTagProps) => (
  <BaseNameTag imageUrl={imageUrl} onClickImage={onClickImage}>
    <S.SubTitle onClick={onClickTitle}>{subTitle}</S.SubTitle>
    <S.Title onClick={onClickSubTitle}>{title}</S.Title>
    {subscribed ? (
      <S.SubscriptionButton buttontype="secondaryOutlineBlack90" onClick={onClickButton}>
        알림 설정중
        <AlertIcon />
      </S.SubscriptionButton>
    ) : (
      <S.SubscriptionButton buttontype="secondaryOutlineBlack30" onClick={onClickButton}>
        알림 설정
        <AlertIcon off />
      </S.SubscriptionButton>
    )}
  </BaseNameTag>
);

export default BrandPrizeNameTag;
