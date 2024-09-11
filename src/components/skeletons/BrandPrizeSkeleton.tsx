import { ImgSkeleton, SkeletonContainer } from './skeletons.style';

const BrandPrizeSkeleton = () => {
  return (
    <SkeletonContainer
      style={{
        padding: '0 20px',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 10,
      }}>
      {Array.from(new Array(24)).map(() => (
        <ImgSkeleton
          variant={'rectangular'}
          style={{ width: '100%', height: '100%', aspectRatio: 1 }}
        />
      ))}
    </SkeletonContainer>
  );
};
export default BrandPrizeSkeleton;
