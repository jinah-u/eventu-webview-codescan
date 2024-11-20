import { styled } from '@mui/material';
import { EventUChip } from 'components';
import { eventUColor } from 'constants/colors';

export const Container = styled('div')`
  height: 100%;
  min-height: 100dvh;
  background-color: ${({ theme }) => theme.palette.black2.main};
`;

export const ProfileContainer = styled('div')`
  display: flex;
  gap: 20px;
  flex-direction: column;
  padding: 20px 20px 0;
`;

export const ProfileImg = styled('img')`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 1px solid ${eventUColor.black10};
  text-align: center;
`;

export const ProfileCard = styled('div')`
  width: 100%;
  display: flex;
  flex-flow: column;
  gap: 20px;
  padding: 20px;
  border-radius: 16px;
  background-color: ${({ theme }) => theme.palette.white.main};
  box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
`;

export const ProfileRow = styled('div')`
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: space-between;
`;

export const ProfileName = styled('span')`
  font-weight: 700;
  font-size: 16px;
  width: 100%;
`;

export const ProfileBtn = styled(EventUChip)`
  background-color: ${eventUColor.black4};
  color: ${eventUColor.black50};
  border: 0;
`;

export const ProfilePointWrapper = styled('div')`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
`;

export const ProfilePoint = styled('div')(({ theme }) => ({
  position: 'relative',
  width: '100%',
  maxWidth: '120px',
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'space-between',
  gap: 4,
  '&:nth-child(1)': {
    '&::after': {
      content: '""',
      position: 'absolute',
      top: '50%',
      right: '-20px',
      transform: 'translate(0, -50%)',
      width: '1px',
      height: '30px',
      backgroundColor: '#e6e6e6',
    },
  },
}));

export const ProfilePointLabel = styled('div')`
  font-family: 'Noto Sans KR';
  color: ${eventUColor.black60};
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  padding-bottom: 4px;
`;

export const ProfilePointNumber = styled('span')`
  color: ${eventUColor.black100};
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 32px;
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const FavoriteBrandsCard = styled('div')(({ theme }) => ({
  ...theme.typography.body1M,
  width: '100%',
  display: 'flex',
  flexFlow: 'row nowrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '20px',
  borderRadius: '16px',
  backgroundColor: theme.palette.white.main,
  boxShadow: '0 0 4px 0 rgba(0, 0, 0, 0.1)',
}));

export const KeywordBtn = styled(EventUChip)`
  font-weight: 500;
`;
