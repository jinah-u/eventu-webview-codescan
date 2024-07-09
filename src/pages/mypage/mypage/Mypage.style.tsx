import { styled } from '@mui/material';
import { EventUChip } from 'components';
import { eventUColor } from 'constants/colors';

export const Container = styled('div')`
  min-height: 100dvh;
`;

export const ProfileContainer = styled('div')`
  padding: 20px;
  display: flex;
  gap: 14px;
  flex-direction: column;
`;

export const ProfileImg = styled('img')({
  width: '50px',
  height: '50px',
  borderRadius: '20px',
  textAlign: 'center',
  boxShadow: '0px 0px 4px 0px rgba(0, 0, 0, 0.10)',
});

export const ProfileRow = styled('div')`
  display: flex;
  align-items: center;
  gap: 20px;
  justify-content: space-between;
`;

export const ProfileName = styled('span')`
  font-weight: 700;
  font-size: 16px;
  width: 100%;
`;

export const ProfileBtn = styled(EventUChip)`
  border-color: ${eventUColor.black70};
  color: ${eventUColor.black70};
`;

export const ProfilePointWrapper = styled('div')`
  display: flex;
  align-items: center;
  justify-content: space-around;
  gap: 14px;
`;

export const ProfilePoint = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
  background: theme.palette.black2.main,
  borderRadius: 16,
  padding: '12px 20px',
}));

export const ProfilePointLabel = styled('span')`
  color: ${eventUColor.black60};
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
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

export const KeywordBtn = styled(EventUChip)`
  border-color: ${eventUColor.black80};
  color: ${eventUColor.black80};
  height: 48px;
  border-radius: 12px;
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
`;
