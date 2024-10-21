import { SkeletonContainer, TextSkeleton } from './skeletons.style';

export const HomeListHeaderSkeleton = () => {
  return (
    <SkeletonContainer style={{ marginBottom: 12 }}>
      <TextSkeleton variant="rounded" style={{ height: 32, borderRadius: 12 }} />
    </SkeletonContainer>
  );
};
