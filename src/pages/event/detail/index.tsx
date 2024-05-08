import useEventQuery from 'queries/useEventQuery';
import { useParams } from 'react-router-dom';

// TODO: 이벤트 상세 페이지 작업자 : 강위찬
const EventDetailPage = () => {
  const pathParams = useParams();
  const eventId = Number(pathParams.eventId) || 0;

  const detail = useEventQuery.useGetEventDetailQuery(eventId);

  return (
    <>
      {detail.isLoading && <>loading...</>}{' '}
      {detail.data?.result && <>{JSON.stringify(detail.data?.result)}</>}
    </>
  );
};

export default EventDetailPage;
