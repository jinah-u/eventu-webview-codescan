import { MenuItem, Select, SelectProps, styled } from '@mui/material';

const S = {
  EventUHtmlSelect: styled(Select)`
    font-size: 16px;
    font-weight: 400;
    font-family: 'Noto Sans KR';
    width: 100%;
    background-color: ${({ theme }) => theme.palette.white.main};
    border: 1px solid
      ${({ theme, error }) => (error ? theme.palette.error.main : theme.palette.black20.main)};
    border-radius: 12px;
    outline: none;
    padding: 0px 16px;
  `,
};

interface EventUHtmlSelectProps {
  options?: { label: string; value: string }[];
}
const EventUHtmlSelect = ({ options, value, ...props }: EventUHtmlSelectProps & SelectProps) => {
  return (
    <S.EventUHtmlSelect value={value || ''} {...props}>
      {options?.map(o => (
        <MenuItem key={o.value} value={o.value}>
          {o.label}
        </MenuItem>
      ))}
    </S.EventUHtmlSelect>
  );
};

export default EventUHtmlSelect;
