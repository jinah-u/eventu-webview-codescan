import { styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import React from 'react';

interface Props {
  trackSize: number;
  currentCheckpoint: number;
  renderCheckpoint: (index: number) => React.ReactNode;
  trackActiveColor?: string;
  dotSize?: number;
  dotColor?: string;
}

const Track = styled('div')<Pick<Props, 'dotSize'>>(({ theme, dotSize }) => ({
  position: 'relative',
  borderRadius: '100px',
  height: dotSize + 4,
  backgroundColor: theme.palette.black10.main,
}));

const TrackActive = styled('div')<
  Pick<Props, 'trackSize' | 'dotSize' | 'currentCheckpoint' | 'trackActiveColor'>
>(({ trackSize, dotSize, currentCheckpoint, trackActiveColor }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  height: dotSize + 4,
  borderRadius: '100px',
  backgroundColor: trackActiveColor,
  width: `calc(${(currentCheckpoint / trackSize) * 100}% + ${(trackSize - currentCheckpoint) * (dotSize / (trackSize - 1))}px)`,
  maxWidth: '100%',
}));

const DotContainer = styled('div')<Pick<Props, 'dotSize'>>(({ dotSize }) => ({
  display: 'flex',
  height: dotSize + 4,
  justifyContent: 'space-between',
  alignItems: 'center',
  margin: '0 2px',
}));

const Dot = styled('div')<Pick<Props, 'dotSize' | 'dotColor'>>(({ dotSize, dotColor }) => ({
  width: dotSize,
  height: dotSize,
  dotColor: dotColor,
  borderRadius: 100,
  backgroundColor: '#fff',
}));

const CheckpointContainer = styled('div')(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}));

const DottedProgressBar = ({
  trackSize,
  currentCheckpoint,
  renderCheckpoint,
  trackActiveColor = eventUColor.red50,
  dotSize = 12,
  dotColor = eventUColor.white,
}: Props) => {
  return (
    <div>
      <Track dotSize={dotSize}>
        {currentCheckpoint > 0 && (
          <TrackActive
            currentCheckpoint={currentCheckpoint}
            trackActiveColor={trackActiveColor}
            trackSize={trackSize}
            dotSize={dotSize}
          />
        )}
        <DotContainer dotSize={dotSize}>
          {new Array(trackSize + 1).fill(0).map((_, index) => (
            <div style={{ position: 'relative' }} key={index}>
              <Dot dotSize={dotSize} dotColor={dotColor} />
            </div>
          ))}
        </DotContainer>
      </Track>
      <CheckpointContainer>
        {new Array(trackSize + 1).fill(0).map((_, index) => (
          <div key={index}>{renderCheckpoint(index)}</div>
        ))}
      </CheckpointContainer>
    </div>
  );
};

export default DottedProgressBar;
