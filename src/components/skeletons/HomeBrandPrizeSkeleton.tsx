import { ImgSkeleton, SkeletonContainer, SkeletonItemBox, TextSkeleton } from './skeletons.style';

interface HomeBrandPrizeSkeletonProps {
  listSize?: number;
}

export const HomeBrandPrizeListSkeleton = ({ listSize = 5 }: HomeBrandPrizeSkeletonProps) => {
  return (
    <SkeletonContainer
      style={{
        gridAutoFlow: 'column',
        overflowX: 'scroll',
        scrollbarWidth: 'none',
      }}>
      {Array.from(new Array(listSize)).map((_, idx) => (
        <HomeBrandPrizeSkeleton key={idx} />
      ))}
    </SkeletonContainer>
  );
};

export const HomeBrandPrizeSkeleton = () => {
  return (
    <SkeletonItemBox display="flex" flexDirection="column" gap="8px" width={100}>
      <ImgSkeleton variant="rounded" height={100} />
      <TextSkeleton variant="rounded" style={{ height: 16, borderRadius: 6 }} />
    </SkeletonItemBox>
  );
};
