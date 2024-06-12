import { styled } from '@mui/material';
import EventUInput from 'components/forms/EventUInput';
import { ComponentProps, forwardRef, useState } from 'react';

const InputStyle = styled(EventUInput)`
  text-align: center;
  width: 96px;
  height: 56px;
`;

const KeywordInputActivated = forwardRef<HTMLInputElement, ComponentProps<'input'>>(
  ({ onChange, onKeyDown, ...props }, ref) => {
    const [isComposing, setIsComposing] = useState(false);

    return (
      <InputStyle
        onChange={e => {
          if (isComposing) onChange && onChange(e);
        }}
        onCompositionStart={() => setIsComposing(true)}
        onCompositionEnd={() => setIsComposing(false)}
        onKeyDown={e => {
          setIsComposing(true);
          onKeyDown && onKeyDown(e);
        }}
        ref={ref}
        {...props}
      />
    );
  },
);

export default KeywordInputActivated;
