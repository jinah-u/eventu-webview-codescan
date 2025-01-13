import { useMutation, useQuery } from '@tanstack/react-query';
import promotionQueryKeys from './queryKeys/promotionQueryKeys';
import PromotionService from 'services/promotionService';
import { PostMessageService } from 'services';
import { useModal } from 'hooks';
import eventUQueryClient from './eventUQueryClient';

const service = new PromotionService();
const postService = new PostMessageService();

const useCheckAppliedQuery = (promotionId: number) => {
  return useQuery({ ...promotionQueryKeys.checkApplied(promotionId) });
};

const useApplyQuery = (promotionId: number) => {
  const { openAlert } = useModal(postService);
  return useMutation({
    mutationFn: async () => await service.apply(promotionId),
    onSuccess: async () => {
      if (postService.isWebView) {
        await openAlert({
          title: [],
          description: [
            {
              content: '이벤트 응모가 완료되었어요.\n당첨자 발표까지 푸시를 꼭 유지해주세요.',
              fontSize: '18px',
              fontFamily: 'Noto Sans KR',
              fontWeight: '700',
            },
          ],
          btns: [{ title: '확인', btnType: 'primaryFilled' }],
        });
      } else {
        window.open('당첨자 안내를 위해\n푸시 설정이 필요해요.');
      }

      eventUQueryClient.invalidateQueries({
        queryKey: promotionQueryKeys.checkApplied(promotionId).queryKey,
      });
    },
    onError: async err => {
      if (err.message === '400003') {
        if (postService.isWebView) {
          await openAlert({
            title: [],
            description: [
              {
                content: '이미 응모한 이력이 있어요.',
                fontSize: '18px',
                fontFamily: 'Noto Sans KR',
                fontWeight: '700',
              },
            ],
            btns: [{ title: '확인', btnType: 'primaryFilled' }],
          });
        } else {
          window.open('이미 응모한 이력이 있어요.');
        }

        eventUQueryClient.invalidateQueries({
          queryKey: promotionQueryKeys.checkApplied(promotionId).queryKey,
        });
      }
    },
  });
};

const usePromotionQuery = {
  useCheckAppliedQuery,
  useApplyQuery,
};

export default usePromotionQuery;
