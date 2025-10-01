import { Skeleton as MuiSkeleton, styled } from '@mui/material';
import EventUTypography from 'components/typography/EventUTypography';
import { eventUColor } from 'constants/colors';
import { AdpopcornEvent } from 'types/adpopcorn';

export const Skeleton = styled(MuiSkeleton)<{ height: number }>(({ height }) => ({
  width: '100%',
  height,
}));

/**
 * Ssp Variants
 */
const Symbol = styled('span')(({ theme }) => ({
  display: 'inline-block',
  position: 'absolute',
  right: 12,
  top: 16,
  padding: '2px 8px',
  borderRadius: 100,
  ...theme.typography.description,
  color: theme.palette.white.main,
  backgroundColor: theme.palette.black100.main,
  opacity: 0.6,
}));

const Gradient = styled('div')(() => ({
  position: 'absolute',
  bottom: 0,
  left: 0,
  width: '100%',
  height: '50%',
  background: 'linear-gradient(0deg, #000000ff, #00000000)',
  opacity: 0.8,
}));

type CommonProps = AdpopcornEvent['adData'] & { onClick: () => void } & {
  style?: React.CSSProperties;
};

export const NameTag = ({ onClick, iconImageURL, title, desc, style }: CommonProps) => {
  return (
    <div
      onClick={onClick}
      style={{
        position: 'relative',
        display: 'flex',
        padding: '16px 54px 16px 12px',
        backgroundColor: eventUColor.white,
        boxShadow: '0 0 4px 0 rgba(0, 0, 0, 0.1)',
        gap: 10,
        ...style,
      }}>
      <img src={iconImageURL} alt="icon" style={{ height: 58, width: 58, borderRadius: 10 }} />
      <div style={{ marginTop: 4 }}>
        <EventUTypography
          typographyKey="body2B"
          colorKey="black70"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
          {title}
        </EventUTypography>
        <EventUTypography
          typographyKey="body3"
          colorKey="black40"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
          {desc}
        </EventUTypography>
      </div>
      <Symbol>AD</Symbol>
    </div>
  );
};

export const Banner = ({ mainImageURL, title, desc, style }: CommonProps) => {
  return (
    <div style={{ position: 'relative', ...style }}>
      <img
        src={mainImageURL}
        alt={title}
        style={{
          width: '100%',
          height: 'auto',
          maxHeight: 230,
          display: 'block',
          objectFit: 'cover',
          objectPosition: 'top',
        }}
      />
      <Gradient />
      <EventUTypography
        typographyKey="body2"
        colorKey="white"
        style={{
          position: 'absolute',
          left: 20,
          bottom: 13,
          maxWidth: 280,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>
        {desc}
      </EventUTypography>

      <Symbol>AD</Symbol>
    </div>
  );
};
