import { Menu, MenuItem, styled } from '@mui/material';
import { UseQueryResult } from '@tanstack/react-query';
import { ReactComponent as ArrowLeftIcon } from 'assets/icons/secondary_ico_left_arrow.svg';
import { ReactComponent as MoreIcon } from 'assets/icons/secondary_ico_more.svg';
import { ReactComponent as SirenIcon } from 'assets/icons/ico_siren.svg';
import { ReactComponent as PenIcon } from 'assets/icons/ico_pen.svg';
import dayjs from 'dayjs';
import { useState } from 'react';
import { EventService } from 'services/eventService';
import { snackbarStore } from 'stores';
import { Event } from 'types/event';
import { useCustomNavigate } from '../../../../../hooks/useCustomNavigate';
import useEventQuery from 'queries/useEventQuery';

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
  eventDetail: UseQueryResult<Event.Response.Detail, Error>;
}

const EventDetailHeader = ({ eventDetail }: EventDetailHeaderProps) => {
  const eventService = new EventService();

  const navigate = useCustomNavigate();
  const { openToSnackbar } = snackbarStore();

  const isReportedEvent = useEventQuery.useGetIsReportQuery(eventDetail.data?.eventId || 0);

  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

  const handleClickBack = () => {
    navigate(-1);
  };
  const handleClickMore = (ev: React.MouseEvent<any, MouseEvent>) => {
    setMenuAnchor(ev.currentTarget);
  };

  const handleClickModify = async () => {
    setMenuAnchor(null);

    const detail = eventDetail.data!;

    try {
      await eventService.requestCanGoModifyPage(detail.eventId);
    } catch (ex: any) {
      return openToSnackbar(ex.message);
    }

    const detailFormValues = eventService.convertToFormValues(detail);
    navigate(`/event/${detail.eventId}/modify`, { state: { detailFormValues } });
  };

  const handleClickReport = () => {
    setMenuAnchor(null);

    if (isReportedEvent.data!.reportYn === 'Y') {
      return openToSnackbar('이미 신고 접수된 게시글이에요');
    }

    navigate(`/event/${eventDetail.data!.eventId}/report`);
  };

  return (
    <S.Container>
      {eventDetail.data && isReportedEvent.data && (
        <>
          <S.BackIcon onClick={handleClickBack} />
          <S.MoreIcon onClick={handleClickMore} />
          <S.Menu
            open={!!menuAnchor}
            anchorEl={menuAnchor}
            onClose={() => setMenuAnchor(null)}
            onClick={() => setMenuAnchor(null)}
            autoFocus={false}>
            {eventDetail.data.isMineYn === 'Y' && (
              <S.MenuItem onClick={handleClickModify}>
                수정하기
                <S.PenIcon />
              </S.MenuItem>
            )}
            {eventDetail.data.isMineYn === 'N' && (
              <S.MenuItem onClick={handleClickReport}>
                신고하기
                <S.SirenIcon />
              </S.MenuItem>
            )}
          </S.Menu>
        </>
      )}
    </S.Container>
  );
};

export default EventDetailHeader;
