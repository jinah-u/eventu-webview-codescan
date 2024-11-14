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
  borderRadius: '50%',
  border: `1px solid ${eventUColor.black10}`,
  textAlign: 'center',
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
  flexDirection: 'row',
  justifyContent: 'space-between',
  gap: 4,
  background: theme.palette.black2.main,
  borderRadius: 16,
  padding: '12px 16px',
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

export const KeywordBtn = styled(EventUChip)`
  background-color: ${eventUColor.black2};
  color: ${eventUColor.black60};
  border: none;
  height: 56px;
  padding: 16px 16px 16px 5px;
  border-radius: 16px;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  flex-direction: row-reverse;
  justify-content: space-between;
  :hover {
    background-color: ${eventUColor.black2};
  }
  :focus {
    background-color: ${eventUColor.black2};
  }
`;
