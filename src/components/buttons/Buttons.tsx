import {
  Button,
  IconButton,
  Typography,
  styled,
  // eslint-disable-next-line import/named
  ButtonProps,
  // eslint-disable-next-line import/named
  IconButtonProps,
} from '@mui/material';
import { PropsWithChildren } from 'react';
import { default as emotion } from '@emotion/styled';
import { ReactComponent as RightArrow } from '../../assets/icons/primary_outline2_right_arrow.svg';
import { ReactComponent as BotArrow } from '../../assets/icons/secondary_outline_black_bot_arrow.svg';
import { ReactComponent as Share } from '../../assets/icons/secondary_ico_share.svg';
import { ReactComponent as Back } from '../../assets/icons/secondary_ico_left_arrow.svg';
import { ReactComponent as More } from '../../assets/icons/secondary_ico_more.svg';
import { ReactComponent as Close } from '../../assets/icons/secondary_ico_close.svg';
import { ReactComponent as Write } from '../../assets/icons/secondary_ico_write.svg';

const PrimaryBtn = styled(Button)(() => ({
  width: '320px',
  height: '56px',
  borderRadius: '12px',
  fontWeight: 700,
  fontSize: '16px',
  fontFamily: 'Noto Sans KR',
  gap: '4px',
  padding: '0',
}));
const Outline2Btn = styled(PrimaryBtn)(() => ({
  height: '80px',
  gap: '12px',
  justifyContent: 'space-between',
  padding: '16px 20px',
}));
export const PrimaryFilledBtn = ({ children, ...buttonProps }: PropsWithChildren<ButtonProps>) => (
  <PrimaryBtn variant={'contained'} color={'brand50'} {...buttonProps}>
    {children}
  </PrimaryBtn>
);
export const PrimaryOutlinedBtn = ({
  children,
  ...buttonProps
}: PropsWithChildren<ButtonProps>) => (
  <PrimaryBtn variant={'outlined'} color={'brand50'} {...buttonProps}>
    {children}
  </PrimaryBtn>
);
interface PrimaryOutline2BtnProps extends PropsWithChildren<ButtonProps> {
  mainText: string;
  subText: string;
}
const TextBox = emotion.div({
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'left',
});
export const PrimaryOutline2Btn = ({
  mainText,
  subText,
  ...buttonProps
}: PrimaryOutline2BtnProps) => (
  <Outline2Btn variant={'outlined'} color={'brand50'} {...buttonProps}>
    <TextBox>
      <Typography variant={'body1M'} color={'#333'}>
        {mainText}{' '}
      </Typography>
      <Typography variant={'body2'} color={'#757578'}>
        {subText}
      </Typography>
    </TextBox>
    <RightArrow />
  </Outline2Btn>
);
const SecondaryBtn = styled(Button)(() => ({
  fontFamily: 'Noto Sans Kr',
  fontSize: '12px',
  fontWeight: 400,
  height: '30px',
  borderRadius: '40px',
  padding: '0 12px',
}));
const SecondaryBlackBtn = styled(SecondaryBtn)({
  height: '38px',
  fontSize: '14px',
  fontWeight: 500,
  padding: '0 16px',
  gap: '6px',
});
export const SecondaryOutlineColorBtn = ({
  children,
  ...buttonProps
}: PropsWithChildren<ButtonProps>) => (
  <SecondaryBtn variant={'outlined'} color={'brand50'} {...buttonProps}>
    {children}
  </SecondaryBtn>
);
export const SecondaryOutlineBlackBtn = ({
  children,
  ...buttonProps
}: PropsWithChildren<ButtonProps>) => (
  <SecondaryBlackBtn variant={'outlined'} color={'black90'} {...buttonProps}>
    {children}
    <BotArrow />
  </SecondaryBlackBtn>
);
export const SecondaryOutlineGrayBtn = ({
  children,
  ...buttonProps
}: PropsWithChildren<ButtonProps>) => (
  <SecondaryBtn variant={'outlined'} color={'black90'} {...buttonProps}>
    {children}
  </SecondaryBtn>
);
const SecondarySubBtn = styled(Button)(() => ({
  height: '30px',
  borderRadius: '10px',
  padding: '0 8px',
  color: '#7910E1',
  boxShadow: 'none',
  fontFamily: 'Noto Sans Kr',
  fontSize: '12px',
  fontWeight: 400,
}));
export const SecondarySubFilledBtn = ({
  children,
  ...buttonProps
}: PropsWithChildren<ButtonProps>) => (
  <SecondarySubBtn variant={'contained'} color={'brand5'} {...buttonProps}>
    {children}
  </SecondarySubBtn>
);
const BaseIconBtn = styled(IconButton)({
  minWidth: 'none',
  padding: 0,
  width: '48px',
  height: '48px',
});
const SecondaryShareBtn = styled(BaseIconBtn)(({ theme }) => ({
  borderRadius: '10px',
  border: `1px solid ${theme.palette.black6.main}`,
}));
export const ShareBtn = (props: IconButtonProps) => (
  <SecondaryShareBtn {...props}>
    <Share />
  </SecondaryShareBtn>
);
export const BackBtn = (props: IconButtonProps) => (
  <BaseIconBtn {...props}>
    <Back />
  </BaseIconBtn>
);
export const MoreBtn = (props: IconButtonProps) => (
  <BaseIconBtn {...props}>
    <More />
  </BaseIconBtn>
);
export const WriteBtn = (props: IconButtonProps) => (
  <BaseIconBtn {...props}>
    <Write />
  </BaseIconBtn>
);
const SecondaryCloseBtn = styled(BaseIconBtn)(() => ({
  width: '18px',
  height: '18px',
}));
export const CloseBtn = (props: IconButtonProps) => (
  <SecondaryCloseBtn {...props}>
    <Close />
  </SecondaryCloseBtn>
);
