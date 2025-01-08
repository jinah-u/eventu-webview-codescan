/**
 * import { TextareaAutosize } from '@mui/material';
 * https://github.com/mui/base-ui/issues/167
 */
import { styled } from '@mui/material';
import { EventUComponentStyleProps, EventUTextareaProps } from './fromType';
import TextareaAutosize, { TextareaHeightChangeMeta } from 'react-textarea-autosize';
import { forwardRef, useEffect, useRef } from 'react';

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
    const isInitialized = useRef<boolean>(false);
    const prevHeight = useRef<number>(0);
    const rootEl = useRef<HTMLDivElement>(null);

    useEffect(() => {
      rootEl.current = document.getElementById('root') as HTMLDivElement;
    }, []);

    /**
     * AOS 조합 키 발생 시, input의 maxLength보다 길게 입력되는 것처럼 보이는 현상 해결
     */
    const handleChange = (ev: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (typeof props.maxLength === 'number' && ev.target.value) {
        ev.target.value = ev.target.value.slice(0, props.maxLength);
      }

      onChange(ev);
    };

    /**
     * 줄바꿈 시 TextArea 높이를 따라가지 않는 현상 해결
     */
    const handleHeightChange = (height: number, { rowHeight }: TextareaHeightChangeMeta) => {
      if (isInitialized.current) {
        const scrollOffset = prevHeight.current < height ? rowHeight * 3 : -rowHeight * 3;
        rootEl.current.scrollBy({ top: scrollOffset });
      } else {
        isInitialized.current = true;
      }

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
