import { styled } from '@mui/material';
import { UseInfiniteQueryResult } from '@tanstack/react-query';
import useIntersectionObserver from 'hooks/useIntersectionObserver.hook';
import { CSSProperties, PropsWithChildren } from 'react';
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
const InfinityScroll = ({
  children,
  useInfiniteQueryResult,
  ...props
}: PropsWithChildren<InfinityScrollProps>) => {
  const { hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteQueryResult;
  const { setTarget } = useIntersectionObserver({ hasNextPage, fetchNextPage, isFetchingNextPage });
  return (
    <InfinityScrollDiv {...props}>
      {children}
      <div ref={setTarget} />
      {hasNextPage && isFetchingNextPage && (
        <SpinnerBox>
          <LoadingSpinner />
        </SpinnerBox>
      )}
    </InfinityScrollDiv>
  );
};
export default InfinityScroll;
