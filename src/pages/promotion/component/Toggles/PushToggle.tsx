import { styled } from '@mui/material';
import alertSrc from 'assets/images/pages/promotion/memberInvite/ic_alert.png';
import { EventUSwitch } from 'components';
import React, { PropsWithChildren } from 'react';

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

interface Props extends PropsWithChildren {
  onClick: (event: React.ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  turnedOn?: boolean;
}

const PushToggle = ({ children, turnedOn, onClick }: Props) => {
  return (
    <YellowCard>
      <div style={{ display: 'flex', gap: 6 }}>
        <AlertImage src={alertSrc} />
        <Description>{children}</Description>
      </div>
      <EventUSwitch onChange={onClick} checked={turnedOn} />
    </YellowCard>
  );
};

export default PushToggle;
