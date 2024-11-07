import { styled } from '@mui/material';
import { UseInfiniteQueryResult } from '@tanstack/react-query';
import useIntersectionObserver from 'hooks/useIntersectionObserver.hook';
import { CSSProperties, PropsWithChildren, useMemo } from 'react';
import LoadingSpinner from '../../assets/lotties/LoadingSpinner';

type InfinityScrollStyleProps = Pick<
  CSSProperties,
  'display' | 'gap' | 'flexDirection' | 'margin' | 'padding'
>;
interface InfinityScrollProps extends InfinityScrollStyleProps {
  useInfiniteQueryResult: UseInfiniteQueryResult<any>;
}
const InfinityScrollDiv = styled('div')<InfinityScrollStyleProps>(
  ({ display = 'flex', flexDirection = 'column', gap = 0, margin = 0, padding = 0 }) => ({
    display,
    flexDirection,
    gap,
    margin,
    padding,
  }),
);
const SpinnerBox = styled('div')({
  width: '100%',
  height: 40,
  display: 'flex',
  justifyContent: 'center',
  margin: '8px 0',
});
const TargetDiv = styled('div')({
  width: '100%',
  height: 10,
  backgroundColor: 'yellow',
});
const InfinityScroll = ({
  children,
  useInfiniteQueryResult,
  ...props
}: PropsWithChildren<InfinityScrollProps>) => {
  const { hasNextPage, fetchNextPage, isLoading, isFetchingNextPage } = useInfiniteQueryResult;
  const isFetch = useMemo(
    () => !isLoading && !isFetchingNextPage && hasNextPage,
    [hasNextPage, isLoading, isFetchingNextPage],
  );
  const { setTarget } = useIntersectionObserver({ fetchNextPage, isFetch, threshold: 0.2 });
  return (
    <InfinityScrollDiv {...props}>
      {children}
      <TargetDiv ref={setTarget} />
      {hasNextPage && isFetchingNextPage && (
        <SpinnerBox>
          <LoadingSpinner />
        </SpinnerBox>
      )}
    </InfinityScrollDiv>
  );
};
export default InfinityScroll;
