import { styled } from '@mui/material';
import iconDoneSrc from 'assets/images/pages/promotion/1/ic_check_done.png';

interface IconProps {
  active: boolean;
  description?: string;
  imgSrc: string;
}

const S = {
  Wrapper: styled('div')<{ active: boolean }>(({ theme, active }) => ({
    position: 'relative',
    display: 'block',
    ...(active && {
      ':after': {
        content: `""`,
        width: 16,
        height: 16,
        top: 0,
        right: 0,
        display: 'block',
        position: 'absolute',
        backgroundImage: `url(${iconDoneSrc})`,
      },
    }),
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
  Icon: styled('img')(({ theme }) => ({
    display: 'block',
    width: 38,
    height: 38,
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
    <S.Wrapper active={active}>
      <S.IconWrapper active={active}>
        <S.Icon src={imgSrc} />
      </S.IconWrapper>
      {description && <S.Description>{description}</S.Description>}
    </S.Wrapper>
  );
};

export default StepIcon;
