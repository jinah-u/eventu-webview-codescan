import { styled } from '@mui/material';
import { useEffect, useState } from 'react';
import fallbackSrc from 'assets/images/card/fallback_event_card.png';
import { PurpleChip, TransparentChip } from '../Chips/PromotionChips';

const Container = styled('div')(({ theme }) => ({
  position: 'relative',
  height: 'auto',
  borderRadius: 16,
  backgroundColor: theme.palette.black4.main,
}));

const Image = styled('img')(() => ({
  width: '100%',
  height: 'auto',
  maxHeight: 300,
  objectFit: 'contain',
  display: 'block',
}));

interface Props {
  imageSrc?: string;
  leftBottom?: React.ReactNode;
  rightTop?: React.ReactNode;
}

const GiftCard = ({ imageSrc: sourceSrc, leftBottom, rightTop }: Props) => {
  const [imageSrc, setImageSrc] = useState<string>(sourceSrc || fallbackSrc);

  useEffect(() => {
    setImageSrc(sourceSrc || fallbackSrc);
  }, [sourceSrc]);

  return (
    <Container>
      <Image
        src={imageSrc}
        onError={() => {
          if (imageSrc !== fallbackSrc) setImageSrc(fallbackSrc);
        }}
      />
      {leftBottom && <TransparentChip>{leftBottom}</TransparentChip>}
      {rightTop && <PurpleChip>{rightTop}</PurpleChip>}
    </Container>
  );
};

export default GiftCard;
