import { InfiniteQueryObserverResult } from '@tanstack/react-query';
import { useCallback, useEffect, useState } from 'react';
import dayjs from 'dayjs';

interface IuseIntersectionObserverProps {
  fetchNextPage: () => Promise<InfiniteQueryObserverResult>;
  isFetch?: boolean;
  threshold?: number;
}

const useIntersectionObserver = ({
  isFetch = false,
  fetchNextPage,
  threshold = 1,
}: IuseIntersectionObserverProps) => {
  // 관찰할 요소입니다. 스크롤 최하단 div요소에 setTarget을 ref로 넣어 사용할 것입니다.
  const [target, setTarget] = useState<HTMLDivElement | null | undefined>(null);

  const observerCallback: IntersectionObserverCallback = useCallback(
    entries => {
      entries.forEach(entry => {
        // target이 화면에 관찰되고, 다음페이지가 있다면 다음페이지를 호출, 다음페이지를 가져오는 중이 아닐 때
        if (entry.isIntersecting) {
          console.log('isIntersecting');
          if (isFetch) {
            fetchNextPage().then(() =>
              console.log(`fetchNextPage ${dayjs().format('YYYYMMDD HH:mm:ss')}`),
            );
          }
        }
      });
    },
    [fetchNextPage, isFetch],
  );

  useEffect(() => {
    if (!target) return;

    // ointersection observer 인스턴스 생성
    const observer = new IntersectionObserver(observerCallback, {
      threshold,
    });

    // 타겟 관찰 시작
    observer.observe(target);

    // 관찰 멈춤
    // eslint-disable-next-line consistent-return
    return () => observer.unobserve(target);
  }, [observerCallback, threshold, target]);

  return { setTarget };
};
export default useIntersectionObserver;
