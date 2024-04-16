import { styled } from '@mui/material';
import { UseInfiniteQueryResult } from '@tanstack/react-query';
import useIntersectionObserver from 'hooks/useIntersectionObserver.hook';
import { CSSProperties, PropsWithChildren } from 'react';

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
const InfinityScroll = ({
  children,
  useInfiniteQueryResult,
  ...props
}: PropsWithChildren<InfinityScrollProps>) => {
  const { hasNextPage, fetchNextPage } = useInfiniteQueryResult;
  const { setTarget } = useIntersectionObserver({ hasNextPage, fetchNextPage });
  return (
    <InfinityScrollDiv {...props}>
      {children}
      <div ref={setTarget} />
    </InfinityScrollDiv>
  );
};
export default InfinityScroll;
