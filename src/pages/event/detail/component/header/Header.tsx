import { Menu, MenuItem, styled } from '@mui/material';
import { UseQueryResult } from '@tanstack/react-query';
import { ReactComponent as ArrowLeftIcon } from 'assets/icons/secondary_ico_left_arrow.svg';
import { ReactComponent as MoreIcon } from 'assets/icons/secondary_ico_more.svg';
import { ReactComponent as SirenIcon } from 'assets/icons/ico_siren.svg';
import { ReactComponent as PenIcon } from 'assets/icons/ico_pen.svg';
import dayjs from 'dayjs';
import { useRoute } from 'hooks';
import { useState } from 'react';
import { EventService } from 'services/eventService';
import { snackbarStore } from 'stores';
import { Event } from 'types/event';
import { PostMessageService } from '../../../../../services';
import { useCustomNavigate } from '../../../../../hooks/useCustomNavigate';

const S = {
  BackIcon: styled(ArrowLeftIcon)(() => ({})),
  MoreIcon: styled(MoreIcon)(() => ({})),
  PenIcon: styled(PenIcon)(() => ({})),
  SirenIcon: styled(SirenIcon)(() => ({ height: 24, width: 24 })),
  Container: styled('div')`
    position: absolute;
    top: 0;
    left: 0;
    padding: 10px 20px;
    z-index: 1000;
    width: 100%;
    display: flex;
    justify-content: space-between;
  `,
  Menu: styled(Menu)`
    margin-top: 12px;
  `,
  MenuItem: styled(MenuItem)(({ theme }) => ({
    ...theme.typography.subHeading,
    color: theme.palette.black90.main,
    minWidth: 188,
    padding: 20,
    display: 'flex',
    justifyContent: 'space-between',
  })),
};

interface EventDetailHeaderProps {
  eventDetail: UseQueryResult<Event.Response.Detail | null>;
}

const EventDetailHeader = ({ eventDetail }: EventDetailHeaderProps) => {
  const postMessageService = new PostMessageService();
  const eventService = new EventService();

  // const navigate = useRoute();
  const navigate = useCustomNavigate();
  const { openToSnackbar } = snackbarStore();

  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

  const handleBack = () => {
    // navigate({ pathname: 'back' });
    postMessageService.postMessage({ type: 'close-page', payload: {} });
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
    if (detail.registerDtm + 60 * 60 < dayjs().unix()) {
      return openToSnackbar('작성 후 1시간 이내로만 수정이 가능해요');
    }

    const detailFormValues = eventService.convertEventDetailToFormValues(detail);
    /*navigate({
      pathname: 'eventModify',
      option: { pathParams: { eventId: detail.eventId }, state: { detailFormValues } },
    });*/

    navigate(`/event/${detail.eventId}/modify`, { state: { detailFormValues } });
  };

  const handleClickReport = () => {
    /*navigate({
      pathname: 'eventReport',
      option: { pathParams: { eventId: eventDetail.data!.eventId } },
    });*/

    navigate(`/event/${eventDetail.data!.eventId}/report`);
  };

  return (
    <S.Container>
      {eventDetail.data && (
        <>
          <S.BackIcon onClick={handleBack} />
          <S.MoreIcon onClick={handleMore} />
          <S.Menu
            open={!!menuAnchor}
            anchorEl={menuAnchor}
            onClose={() => setMenuAnchor(null)}
            autoFocus={false}>
            <S.MenuItem onClick={handleClickModify}>
              수정하기
              <S.PenIcon />
            </S.MenuItem>
            <S.MenuItem onClick={handleClickReport}>
              신고하기
              <S.SirenIcon />
            </S.MenuItem>
          </S.Menu>
        </>
      )}
    </S.Container>
  );
};

export default EventDetailHeader;
