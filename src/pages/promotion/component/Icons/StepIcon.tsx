import { styled } from '@mui/material';
import iconDoneSrc from 'assets/images/pages/promotion/eventWrite/ic_check_done.png';

interface IconProps {
  active: boolean;
  description?: string;
  imgSrc: string;
}

const S = {
  Wrapper: styled('div')(() => ({
    position: 'relative',
  })),
  IconWrapper: styled('div')<{ active: boolean }>(({ theme, active }) => ({
    padding: 6,
    borderRadius: 100,
    overflow: 'hidden',
    opacity: 0.5,
    backgroundColor: theme.palette.white.main,
    border: `2px solid ${theme.palette.white.main}`,
    ...(active && {
      border: '2px solid #00FF6A',
      opacity: 1,
    }),
  })),
  Icon: styled('img')(() => ({
    display: 'block',
    width: 38,
    height: 38,
  })),
  DoneIcon: styled('img')(() => ({
    display: 'block',
    position: 'absolute',
    top: 0,
    right: 0,
    width: 16,
    height: 16,
  })),
  Description: styled('div')(({ theme }) => ({
    position: 'absolute',
    bottom: -14,
    left: 13,
    ...theme.typography.descriptionB,
    backgroundColor: theme.palette.black90.main,
    color: theme.palette.white.main,
    borderRadius: 20,
    padding: '2px 6px',
  })),
};

const StepIcon = ({ active, description, imgSrc }: IconProps) => {
  return (
    <S.Wrapper>
      <S.IconWrapper active={active}>
        <S.Icon src={imgSrc} />
      </S.IconWrapper>
      {active && <S.DoneIcon src={iconDoneSrc} />}
      {description && <S.Description>{description}</S.Description>}
    </S.Wrapper>
  );
};

export default StepIcon;
