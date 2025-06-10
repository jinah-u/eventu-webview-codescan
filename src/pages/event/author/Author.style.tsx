import { styled } from '@mui/material';
import { EventUChip } from 'components';
import { eventUColor } from 'constants/colors';

export const Container = styled('div')`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: ${eventUColor.black2};
  padding: 20px;
  gap: 32px;
`;

export const ProfileContainer = styled('div')`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-radius: 16px;
  box-shadow: 0 0 4px 0px rgba(0, 0, 0, 0.1);
  background-color: ${eventUColor.white};
`;

export const ProfileImg = styled('img')({
  width: '50px',
  height: '50px',
  borderRadius: '100px',
  textAlign: 'center',
  boxShadow: '0px 0px 4px 0px rgba(0, 0, 0, 0.10)',
});

export const ProfileRow = styled('div')`
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: space-between;
  overflow: hidden;
`;

export const ProfileName = styled('p')`
  font-weight: 700;
  font-size: 16px;
  width: 100%;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 0;
  padding: 0;
`;

export const ProfileBtn = styled(EventUChip)`
  border-color: ${eventUColor.black70};
  color: ${eventUColor.black70};
`;

export const ProfilePointWrapper = styled('div')`
  display: flex;
  align-items: center;
  justify-content: space-around;
`;

export const ProfilePoint = styled('div')`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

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

export const SubTitle = styled('div')`
  color: ${eventUColor.black100};
  background-color: ${eventUColor.black2};
  font-family: 'Noto Sans KR';
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 32px; /* 177.778% */
  margin-bottom: 12px;
`;

export const ProfileRowItem = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`;

export const ProfileRowItemTitle = styled('span')`
  color: ${eventUColor.black60};
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
`;

export const ProfileRowItemValue = styled('span')`
  color: ${eventUColor.black100};
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 32px;
`;

export const Separator = styled('div')`
  width: 1px;
  height: 30px;
  margin: 0 20px;
  background-color: ${eventUColor.black20};
`;
