import { ImgSkeleton, SkeletonContainer, SkeletonItemBox, TextSkeleton } from './skeletons.style';
import { Box } from '@mui/material';

interface SearchBrandSkeletonProps {
  listSize?: number;
}
const SearchBrandSkeleton = ({ listSize = 3 }: SearchBrandSkeletonProps) => {
  return (
    <SkeletonContainer style={{ display: 'grid', gap: 0 }}>
      {Array.from(new Array(listSize)).map(() => (
        <SkeletonItemBox
          style={{
            display: 'grid',
            gridTemplateColumns: '56px auto',
            gap: 10,
            padding: '20px 0',
          }}>
          <ImgSkeleton
            variant={'rectangular'}
            style={{ width: 56, height: 56, aspectRatio: 1, borderRadius: 16 }}
          />
          <Box
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
            }}>
            <TextSkeleton width={'70%'} />
            <TextSkeleton width={'100%'} />
          </Box>
        </SkeletonItemBox>
      ))}
    </SkeletonContainer>
  );
};
export default SearchBrandSkeleton;
