import { styled } from '@mui/material';

export const PageContainer = styled('div')`
  padding: 20px;
`;

export const TitleWrapper = styled('div')(({ theme }) => ({
  ...theme.typography.body2,
  lineHeight: '24px',
  textAlign: 'center',
  marginBottom: 32,
}));

export const ListContainer = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
