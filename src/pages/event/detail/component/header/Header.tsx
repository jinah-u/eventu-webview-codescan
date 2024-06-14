import { Menu, MenuItem, styled } from '@mui/material';
import { UseQueryResult } from '@tanstack/react-query';
import { ReactComponent as ArrowLeftIcon } from 'assets/icons/secondary_ico_left_arrow.svg';
import { ReactComponent as MoreIcon } from 'assets/icons/secondary_ico_more.svg';
import dayjs from 'dayjs';
import { useRoute } from 'hooks';
import { useState } from 'react';
import { EventService } from 'services/eventService';
import { snackbarStore } from 'stores';
import { Event } from 'types/event';

const BackButton = styled(ArrowLeftIcon)``;

const MoreButton = styled(MoreIcon)``;

const Container = styled('div')`
  position: absolute;
  top: 0;
  left: 0;
  padding: 10px 20px;
  z-index: 1000;
  width: 100%;
  display: flex;
  justify-content: space-between;
`;

interface EventDetailHeaderProps {
  eventDetail: UseQueryResult<Event.Response.Detail | null>;
}
const EventDetailHeader = ({ eventDetail }: EventDetailHeaderProps) => {
  const eventService = new EventService();

  const navigate = useRoute();
  const { openToSnackbar } = snackbarStore();

  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

  const handleBack = () => {
    navigate({ pathname: 'back' });
  };
  const handleMore = (ev: React.MouseEvent<any, MouseEvent>) => {
    setMenuAnchor(ev.currentTarget);
  };

  const handleClickModify = () => {
    const detail = eventDetail.data;

    if (!detail) {
      return openToSnackbar('이벤트를 불러오는 중이에요');
    }
    if (detail.eventApplicants > 0) {
      return openToSnackbar('사람들이 참여한 이벤트는 수정이 불가능해요');
    }
    if (detail.verifyYn === 'Y') {
      return openToSnackbar('검수가 완료된 이벤트는 수정할 수 없어요');
    }
    if (dayjs().diff(dayjs.unix(detail.registerDtm), 's') >= 60 * 60) {
      return openToSnackbar('작성 후 1시간 이내로만 수정이 가능해요');
    }

    const detailFormValues = eventService.convertEventDetailToFormValues(detail);
    navigate({
      pathname: 'eventModify',
      option: { pathParams: { eventId: detail.eventId }, state: { detailFormValues } },
    });
  };

  const handleClickReport = () => {
    navigate({
      pathname: 'eventReport',
      option: { pathParams: { eventId: eventDetail.data!.eventId } },
    });
  };

  return (
    <Container>
      {eventDetail.data && (
        <>
          <BackButton onClick={handleBack} />
          <MoreButton onClick={handleMore} />
          <Menu open={!!menuAnchor} anchorEl={menuAnchor} onClose={() => setMenuAnchor(null)}>
            <MenuItem onClick={handleClickModify}>수정하기</MenuItem>
            <MenuItem onClick={handleClickReport}>신고하기</MenuItem>
          </Menu>
        </>
      )}
    </Container>
  );
};

export default EventDetailHeader;
