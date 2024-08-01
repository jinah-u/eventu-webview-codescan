import { styled } from '@mui/material';

export const Container = styled('div')`
  white-space: nowrap;
  overflow-x: scroll;
  &::-webkit-scrollbar {
    display: none;
  }
  &:focus {
    border: none;
  }
`;

export const KeywordListContainer = styled('div')`
  display: flex;
  gap: 12px;
  white-space: nowrap;
  overflow-x: scroll;
  &::-webkit-scrollbar {
    display: none;
  }
`;
