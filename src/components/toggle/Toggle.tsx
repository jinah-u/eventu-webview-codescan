import React from 'react';
import { styled } from '@mui/material/styles'; // ✅ 올바른 import
import { eventUColor } from '../../constants/colors';

type Props = {
  onChange: (value: boolean) => void;
  value: boolean;
};

const ToggleContainer = styled('div')<{ active: boolean }>(({ active }) => ({
  width: 36,
  height: 22,
  borderRadius: 30,
  display: 'flex',
  alignItems: 'center',
  backgroundColor: active ? eventUColor.brand50 : eventUColor.black20,
  padding: 3,
  cursor: 'pointer',
  transition: 'background-color 0.2s ease-in-out',
}));

const ToggleWheel = styled('div')<{ active: boolean }>(({ active }) => ({
  width: 16,
  height: 16,
  backgroundColor: 'white',
  borderRadius: '50%',
  transform: `translateX(${active ? 14 : 0}px)`,
  transition: 'transform 0.2s ease-in-out',
}));

const Toggle: React.FC<Props> = ({ onChange, value }) => {
  const handleToggle = () => {
    onChange(!value);
  };

  return (
    <ToggleContainer onClick={handleToggle} active={value}>
      <ToggleWheel active={value} />
    </ToggleContainer>
  );
};

export default Toggle;
