import { CountdownContainer, OneClickEventCardStyle } from 'components/cards/MonthlyEventCard';
import { ImgSkeleton, SkeletonItemBox, TextSkeleton } from './skeletons.style';

export const MonthlyEventSkeleton = () => {
  return (
    <SkeletonItemBox>
      <OneClickEventCardStyle>
        <CountdownContainer style={{ gap: 6 }}>
          {Array.from(new Array(4)).map((_, idx) => (
            <TextSkeleton key={idx} variant="rounded" style={{ height: 66, borderRadius: 12 }} />
          ))}
        </CountdownContainer>
        <ImgSkeleton
          variant="rectangular"
          style={{ width: '100%', height: 'auto', aspectRatio: 1, borderRadius: 0 }}
        />
      </OneClickEventCardStyle>
    </SkeletonItemBox>
  );
};
