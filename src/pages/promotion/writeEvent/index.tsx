import useServerSentEvent from 'hooks/useServerSentEvent';
import usePromotionQuery from 'queries/usePromotionQuery';
import PromotionService from 'services/promotionService';
import { InventoryResponse } from 'types/marketingPromotion';
import * as S from './index.style';
import { Divider } from '@mui/material';
import { EventUBtn } from 'components';

const WriteEventPromotionPage = () => {
  const promotionId = 1;
  const promotionService = new PromotionService();

  const { useGetPromotionInfo, useGetTicketList, useGetWinningList, useApplyPromotion } =
    usePromotionQuery(promotionId);

  const promotion = useGetPromotionInfo();
  const allTicket = useGetTicketList({ containUsedTicket: true });
  const usableTicket = useGetTicketList({ containUsedTicket: false });
  const winning = useGetWinningList();
  const { mutateAsync: applyPromotion } = useApplyPromotion();

  const { message: inventory } = useServerSentEvent<InventoryResponse>({
    endpoint: `${promotionService.getBaseUrl()}/${promotionId}/subscribe`,
  });

  const allTicketTotal = allTicket.data?.pagination.total;
  const usableTicketTotal = usableTicket.data?.pagination.total;
  const winningTotal = winning.data?.pagination.total;

  const handleClickApply = () => {
    applyPromotion()
      .then(() => {
        alert('성공!');
      })
      .catch(error => alert(error));
  };

  return (
    <S.Container>
      <S.Header>{promotion.data?.nm}</S.Header>
      <S.Content>
        <S.Content>내가 만든 커피: {winningTotal}</S.Content>
        <S.Content>작성한 이벤트 게시글: {allTicketTotal}</S.Content>
        <Divider />
        이벤트 작성 완료하고 커피를 제작해보세요.
        <S.Content>제작 가능한 커피: {inventory?.quantity}</S.Content>
        <S.Content>
          커피 제작까지 {5 - (usableTicketTotal % promotion.data?.ticketConsumesPerApplication)}건
          남았어요.
        </S.Content>
        <EventUBtn buttontype="primaryFilled" onClick={handleClickApply}>
          응모하기
        </EventUBtn>
      </S.Content>
    </S.Container>
  );
};

export default WriteEventPromotionPage;
