import { Chip, styled } from '@mui/material';
import { EventUChip } from 'components';
import { eventUColor } from 'constants/colors';

export const Container = styled('div')`
  min-height: 101dvh;
  background-color: ${({ theme }) => theme.palette.black2.main};
  display: flex;
  flex-flow: column;
  //gap: 20px;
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
  border-radius: 16px;
  background-color: ${({ theme }) => theme.palette.white.main};
  box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
  overflow: hidden;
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

export const ProfileBtn = styled(Chip)`
  background-color: ${eventUColor.black4};
  color: ${eventUColor.black50};
  border: 0;
`;

export const ProfilePointWrapper = styled('div')`
  display: grid;
  grid-template-columns: 120px auto 120px;
  align-items: center;
  justify-content: space-between;
`;

export const ProfilePoint = styled('div')(({ theme }) => ({
  position: 'relative',
  width: '100%',
  maxWidth: '120px',
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'space-between',
  gap: 4,
}));
export const ProfileDivider = styled('div')(({ theme }) => ({
  width: '1px',
  height: '30px',
  backgroundColor: '#e6e6e6',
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

export const FavoriteBrandsSection = styled('div')(({ theme }) => ({
  ...theme.typography.body1M,
  width: '100%',
  display: 'flex',
  flexFlow: 'row nowrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderTop: '1px solid #E6E6E6',
  padding: '16px 20px 20px',
  backgroundColor: theme.palette.white.main,
}));

export const KeywordBtn = styled(EventUChip)`
  font-weight: 500;
`;

export const ProfileSection = styled('div')`
  padding: 20px 20px 16px;
  gap: 16px;
  display: flex;
  flex-flow: column;
`;

export const EventHubCard = styled('div')(({ theme }) => ({
  ...theme.typography.body2B,
  width: '100%',
  display: 'flex',
  flexFlow: 'row nowrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 16px',
  borderRadius: '16px',
  backgroundColor: '#C8E8FF',
}));

export const EventHubTitle = styled('div')(({ theme }) => ({
  ...theme.typography.body2B,
  color: `#096080`,
}));

export const EventHubDescription = styled('div')(({ theme }) => ({
  ...theme.typography.body3,
  color: `${eventUColor.black60}`,
}));
