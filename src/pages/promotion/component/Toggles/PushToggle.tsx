import { styled } from '@mui/material';
import alertSrc from 'assets/images/pages/promotion/memberInvite/ic_alert.png';
import { EventUSwitch } from 'components';
import React from 'react';

const YellowCard = styled('div')(() => ({
  backgroundColor: '#F9F7B9',
  borderRadius: 20,
  padding: '20px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}));

const AlertImage = styled('img')(() => ({
  width: 40,
  height: 40,
}));

const Description = styled('p')(({ theme }) => ({
  fontSize: 13,
  fontWeight: 700,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.black90.main,
  margin: 0,
}));

interface Props {
  description: React.ReactNode;
  onClick: (event: React.ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  turnedOn?: boolean;
}

const PushToggle = ({ description, turnedOn, onClick }: Props) => {
  return (
    <YellowCard>
      <div style={{ display: 'flex', gap: 10 }}>
        <AlertImage src={alertSrc} />
        <Description>{description}</Description>
      </div>
      <EventUSwitch onChange={onClick} checked={turnedOn} />
    </YellowCard>
  );
};

export default PushToggle;
