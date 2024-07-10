import { styled } from '@mui/material';
import EventUInput from 'components/forms/EventUInput';
import { ComponentProps, forwardRef, useState } from 'react';

const InputStyle = styled(EventUInput, { shouldForwardProp: propName => propName !== 'error' })`
  text-align: center;
  width: 96px;
  height: 56px;
`;

const KeywordInput = forwardRef<HTMLInputElement, ComponentProps<typeof EventUInput>>(
  ({ onChange, onKeyDown, error, ...props }, ref) => {
    const [isComposing, setIsComposing] = useState(false);

    return (
      <InputStyle
        onChange={ev => isComposing && onChange && onChange(ev)}
        onCompositionStart={() => setIsComposing(true)}
        onCompositionEnd={() => setIsComposing(false)}
        onKeyDown={ev => {
          setIsComposing(true);
          onKeyDown && onKeyDown(ev);
        }}
        error={error}
        ref={ref}
        {...props}
      />
    );
  },
);

export default KeywordInput;
