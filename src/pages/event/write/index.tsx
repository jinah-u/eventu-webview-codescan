import { useEffect, useState } from 'react';
import { Event } from 'types/event';
import { useLocation, useParams } from 'react-router-dom';
import ApplyUrlFormPage from './ApplyUrlForm';
import DetailFormPage from './DetailForm';
import { eventStore } from 'stores';

const EventWritePage = () => {
  const pathParams = useParams();
  const eventId = Number(pathParams.eventId) || 0;

  const location = useLocation();
  const [detailFormInitValues, setDetailFormInitValues] = useState<
    Event.Write.DetailFormValues | undefined
  >(location.state?.writeFormValues);

  const onApplyUrlFormSubmit = ({ eventApplyUrl }: any) => {
    setDetailFormInitValues({
      eventApplyUrl: eventApplyUrl,
    } as unknown as Event.Write.DetailFormValues);
  };

  const { fetchCodes } = eventStore();
  useEffect(() => {
    fetchCodes();
  }, []);

  return (
    <>
      {!detailFormInitValues?.eventApplyUrl ? (
        <ApplyUrlFormPage onSubmit={onApplyUrlFormSubmit} />
      ) : (
        <DetailFormPage initValues={detailFormInitValues} eventId={eventId} />
      )}
    </>
  );
};
export default EventWritePage;
