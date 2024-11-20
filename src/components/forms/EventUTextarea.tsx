/**
 * import { TextareaAutosize } from '@mui/material';
 * https://github.com/mui/base-ui/issues/167
 */
import { styled } from '@mui/material';
import { EventUComponentStyleProps, EventUTextareaProps } from './fromType';
import TextareaAutosize, { TextareaHeightChangeMeta } from 'react-textarea-autosize';
import { forwardRef, useRef } from 'react';

const S = {
  Wrapper: styled('div')<EventUComponentStyleProps>(({ theme, error }) => ({
    '& > textarea': {
      ...theme.typography.body1,
      ...theme.palette.black40,
      width: '100%',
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
        opacity: 1,
      },
    },
  })),
};

const EventUTextarea = forwardRef<HTMLTextAreaElement, EventUTextareaProps>(
  ({ correct, error, onChange, ...props }, ref) => {
    const prevHeight = useRef<number>(0);

    const handleChange = (ev: React.ChangeEvent<HTMLTextAreaElement>) => {
      // AOS 키보드에서 인풋이 maxLength를 넘어가는 현상 해결
      if (typeof props.maxLength === 'number' && ev.target.value) {
        ev.target.value = ev.target.value.slice(0, props.maxLength);
      }
      onChange(ev);
    };

    const handleHeightChange = (height: number, { rowHeight }: TextareaHeightChangeMeta) => {
      // textarea 높이 변경 시 root 스크롤 조정
      document
        .getElementById('root')
        .scrollBy({ top: prevHeight.current < height ? rowHeight : -rowHeight });

      prevHeight.current = height;
    };

    return (
      <S.Wrapper correct={correct} error={error}>
        <TextareaAutosize
          {...props}
          onChange={handleChange}
          onHeightChange={handleHeightChange}
          ref={ref}
        />
      </S.Wrapper>
    );
  },
);

export default EventUTextarea;
