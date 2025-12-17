import { EventUBtn } from '../../../../components';
import { Entry, FooterContainer } from '../event.write.style';
import entryImg from 'assets/images/pages/event/img_event_entry.png';
import { useEntry } from '../hook/useEventWrite';

const EventWriteEntry = () => {
  const { handleEventWriteBtnClick } = useEntry();

  return (
    <Entry.PageContainer>
      <Entry.ImageContainer>
        <img src={entryImg} alt="" width="100%" />
      </Entry.ImageContainer>
      <FooterContainer>
        <EventUBtn buttontype="primaryFilled" fullWidth onClick={handleEventWriteBtnClick}>
          이벤트 게시글 등록하기
        </EventUBtn>
      </FooterContainer>
    </Entry.PageContainer>
  );
};

export default EventWriteEntry;
