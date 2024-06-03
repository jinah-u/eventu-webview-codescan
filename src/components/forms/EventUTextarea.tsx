/**
 * import { TextareaAutosize } from '@mui/material';
 * https://github.com/mui/base-ui/issues/167
 */
import { styled } from '@mui/material';
import { EventUComponentStyleProps, EventUTextareaProps } from './fromType';
import TextareaAutosize from 'react-textarea-autosize';
import { forwardRef } from 'react';

const S = {
  Wrapper: styled('div')<EventUComponentStyleProps>`
    & > textarea {
      color: ${({ theme }) => theme.palette.black100.main};
      border: 1px solid ${({ theme }) => theme.palette.black20.main};
      ${props => props.error && `border: 1px solid ${props.theme.palette.red.main};`}
      border-radius: 12px;
      padding: 16px;
      line-height: 24px;
      resize: none;
      outline: none;
      font-family: inherit;

      ::placeholder {
        color: ${({ theme }) => theme.palette.black40.main};
      }
      :focus {
        border: 1px solid ${({ theme }) => theme.palette.brand50.main};
      }
      :disabled {
        color: ${({ theme }) => theme.palette.black90.main};
        background-color: ${({ theme }) => theme.palette.black2.main};
      }
    }
  `,
};

const EventUTextarea = forwardRef<HTMLTextAreaElement, EventUTextareaProps>(
  ({ correct, error, ...props }, ref) => (
    <S.Wrapper correct={correct} error={error}>
      <TextareaAutosize style={{ width: '100%' }} {...props} ref={ref} />
    </S.Wrapper>
  ),
);

export default EventUTextarea;
