/**
 * import { TextareaAutosize } from '@mui/material';
 * https://github.com/mui/base-ui/issues/167
 */
import { styled } from '@mui/material';
import { EventUComponentStyleProps, EventUTextareaProps } from './fromType';
import TextareaAutosize from 'react-textarea-autosize';
import { forwardRef } from 'react';

const S = {
  Wrapper: styled('div')<EventUComponentStyleProps>(({ theme, error }) => ({
    '& > textarea': {
      ...theme.typography.body1,
      ...theme.palette.black40,
      display: 'block',
      border: !error
        ? `1px solid ${theme.palette.black20.main}`
        : `1px solid ${theme.palette.red.main}`,
      borderRadius: 12,
      padding: 16,
      lineHeight: '24px',
      resize: 'none',
      outline: 'none',
      '::placeholder': {
        color: theme.palette.black40.main,
      },
      ':focus': {
        border: `1px solid ${theme.palette.brand50.main}`,
      },
      ':disabled': {
        color: theme.palette.black90.main,
        backgroundColor: theme.palette.black2.main,
      },
    },
  })),
};

const EventUTextarea = forwardRef<HTMLTextAreaElement, EventUTextareaProps>(
  ({ correct, error, ...props }, ref) => (
    <S.Wrapper correct={correct} error={error}>
      <TextareaAutosize style={{ width: '100%' }} {...props} ref={ref} />
    </S.Wrapper>
  ),
);

export default EventUTextarea;
