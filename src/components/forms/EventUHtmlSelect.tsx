import { styled } from '@mui/material';
import { forwardRef } from 'react';
import { EventUComponentStyleProps, EventUHtmlSelectProps } from './fromType';

const S = {
  EventUHtmlSelect: styled('select')<EventUComponentStyleProps>`
    font-size: 16px;
    font-weight: 400;
    font-family: 'Noto Sans KR';
    width: 100%;
    height: 56px;
    background-color: ${({ theme }) => theme.palette.white.main};
    border: 1px solid
      ${({ theme, error }) => (error ? theme.palette.error.main : theme.palette.black20.main)};
    border-radius: 12px;
    outline: none;
    padding: 0px 16px;

    &:focus {
      border: 1px solid ${({ theme }) => theme.palette.brand50.main};
    }
  `,
};

const EventUHtmlSelect = forwardRef<HTMLSelectElement, EventUHtmlSelectProps>(
  ({ value, options, ...props }, ref) => (
    <S.EventUHtmlSelect value={String(value) || ''} {...props} ref={ref}>
      <option value="0">선택</option>
      {options?.map(o => (
        <option key={o.value} value={String(o.value)}>
          {o.label}
        </option>
      ))}
    </S.EventUHtmlSelect>
  ),
);

export default EventUHtmlSelect;
