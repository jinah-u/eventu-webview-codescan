import useEventQuery from 'queries/useEventQuery';
import { useNavigate, useParams } from 'react-router-dom';
import * as Container from './component/Container';
import { EventUBtn } from 'components';
import { Grid, Skeleton } from '@mui/material';
import AspectRatioImage from 'components/image/AspectRatioImage';
import { EventWriteService } from 'services/eventWriteService';

// TODO: 이벤트 상세 페이지 작업자 : 강위찬
const EventDetailPage = () => {
  const eventWriteService = new EventWriteService();

  const navigate = useNavigate();
  const pathParams = useParams();
  const eventId = Number(pathParams.eventId) || 0;

  const eventDetail = useEventQuery.useGetEventDetailQuery(eventId);

  const onClickModify = () => {
    if (!eventDetail.data) return;

    // blockYn 체크

    // deleteYn 체크

    // 검수여부 체크

    // 시간 지남 여부 체크

    const writeFormValues = eventWriteService.convertEventDetailToFormValues(eventDetail.data);
    navigate(`/event/${eventId}/write`, { state: { writeFormValues } });
  };

  return (
    <Container.PageContainer>
      <Container.ContentContainer>
        <AspectRatioImage
          src="https://www.fitpetmall.com/wp-content/uploads/2023/09/shutterstock_2205178589-1-1.png"
          ratio={{ x: 360, y: 400 }}
          isLoading={eventDetail.isLoading}
        />
        {!eventDetail.isLoading ? (
          <>
            <div>{eventDetail.data?.eventHost}</div>
            <div>{eventDetail.data?.eventHint}</div>
            <div>{eventDetail.data?.eventNm}</div>
            <div>{eventDetail.data?.eventContent}</div>
            {eventDetail.data?.keywordList.map(k => (
              <span key={k.keywordCategoryId + k.keywordNm}>
                {k.keywordCategoryNm} {k.keywordNm}
              </span>
            ))}
          </>
        ) : (
          <Skeleton></Skeleton>
        )}
      </Container.ContentContainer>
      <Container.FooterContainer>
        <Grid container gap={2}>
          <EventUBtn buttontype="primaryOutline">참여완료</EventUBtn>
          <EventUBtn buttontype="primaryFilled">참여하기</EventUBtn>
          {!eventDetail.isLoading && (
            <EventUBtn buttontype="primaryFilled" onClick={onClickModify}>
              수정
            </EventUBtn>
          )}
        </Grid>
      </Container.FooterContainer>
    </Container.PageContainer>
  );
};

export default EventDetailPage;
