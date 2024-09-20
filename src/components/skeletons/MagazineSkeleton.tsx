import { ImgSkeleton, SkeletonContainer, SkeletonItemBox, TextSkeleton } from './skeletons.style';

interface MagazineListSkeletonProps {
  listSize?: number;
}

export const MagazineListSkeleton = ({ listSize = 3 }: MagazineListSkeletonProps) => {
  return (
    <SkeletonContainer>
      {Array.from(new Array(listSize)).map((_, idx) => (
        <MagazineSkeleton key={idx} />
      ))}
    </SkeletonContainer>
  );
};

export const MagazineSkeleton = () => {
  return (
    <SkeletonItemBox>
      <TextSkeleton variant="rounded" style={{ height: 32, borderRadius: 12, marginBottom: 20 }} />
      <ImgSkeleton
        variant="rectangular"
        style={{
          width: '100%',
          height: 'auto',
          borderRadius: 10,
          marginBottom: 10,
          aspectRatio: 1,
        }}
      />
      <SkeletonContainer
        style={{
          gridTemplateColumns: 'repeat(3, 1fr)',
          justifyContent: 'space-between',
          gap: 10,
        }}>
        {Array.from(new Array(3)).map((_, idx) => (
          <SkeletonItemBox key={idx} display="flex" flexDirection="column" gap="8px">
            <ImgSkeleton
              variant="rounded"
              style={{ width: '100%', height: 'auto', aspectRatio: 1 }}
            />
            <TextSkeleton variant="rounded" />
          </SkeletonItemBox>
        ))}
      </SkeletonContainer>
    </SkeletonItemBox>
  );
};
