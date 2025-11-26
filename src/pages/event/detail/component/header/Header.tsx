import { Menu, MenuItem, styled } from '@mui/material';
import { UseQueryResult } from '@tanstack/react-query';
import { ReactComponent as ArrowLeftIcon } from 'assets/icons/secondary_ico_left_arrow.svg';
import { ReactComponent as MoreIcon } from 'assets/icons/secondary_ico_more.svg';
import { ReactComponent as SirenIcon } from 'assets/icons/ico_siren.svg';
import { ReactComponent as PenIcon } from 'assets/icons/ico_pen.svg';
import { useRef, useState } from 'react';
import { EventService } from 'services/eventService';
import { snackbarStore } from 'stores';
import { Event } from 'types';
import { useCustomNavigate } from '../../../../../hooks/useCustomNavigate';
import useEventQuery from 'queries/useEventQuery';
import { FixedTopContainer } from 'components/containers/FixedContainer';
// import { parserUtils } from '../../../../../utils';

const S = {
  BackIcon: styled(ArrowLeftIcon)(() => ({})),
  MoreIcon: styled(MoreIcon)(() => ({})),
  PenIcon: styled(PenIcon)(() => ({ height: 24, width: 24 })),
  SirenIcon: styled(SirenIcon)(() => ({ height: 24, width: 24 })),
  Container: styled(FixedTopContainer)`
    padding: 10px 20px !important;
    z-index: 1000;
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
  const menuRef = useRef<HTMLDivElement>(null);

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
    localStorage.removeItem('event-write-data');

    const initValues = eventService.convertToFormValues(detail);
    localStorage.setItem('event-write-data', JSON.stringify(initValues));
    localStorage.setItem('init-event-write-data', JSON.stringify(initValues));
    navigate(`/event/${detail.eventId}/modify/step1`);
  };

  const handleClickReport = () => {
    setMenuAnchor(null);

    if (isReportedEvent.data!.reportYn === 'Y') {
      return openToSnackbar('이미 신고 접수된 게시글이에요');
    }

    if (eventDetail.data!.verifyYn === 'Y') {
      return openToSnackbar('이벤트 검수가 완료된 게시물은 신고할 수 없어요');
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
            ref={menuRef}
            open={!!menuAnchor}
            anchorEl={menuAnchor}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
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
