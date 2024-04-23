import * as S from './EventWrite.styled';
import { useState } from 'react';
import {
  EventUBtn,
  EventUCheckbox,
  EventUChip,
  EventUDatePicker,
  EventUField,
  EventUInput,
  EventUSelect,
  EventUTextarea,
} from 'components';
import EventWriteCard from 'components/cards/EventWriteCard';
import { MenuItem } from '@mui/material';

// TODO: 이벤트 작성 페이지
const EventWritePage = () => {
  const [expandedIndex, setExpandedIndex] = useState<number>(1);
  const onClickHeader = (clickedIndex: number) =>
    setExpandedIndex(clickedIndex === expandedIndex ? 0 : clickedIndex);
  const onClickSubmit = () => {
    // todo: expandedIndex card validation

    if (expandedIndex < 3) {
      setExpandedIndex(expandedIndex + 1);
      return;
    }

    // todo: submit
  };

  return (
    <S.EventWritePageContainer>
      <S.EventWriteForm>
        <EventWriteCard
          title="기본 정보 입력"
          cardIndex={1}
          isExpanded={expandedIndex === 1}
          onClickHeader={onClickHeader}>
          <EventUField descTop="공유 이벤트" descLeft="공유 이벤트 오류">
            <EventUTextarea maxRows={3}></EventUTextarea>
          </EventUField>
          <div>
            <EventUChip chiptype="filled" label="홈페이지" />
            <EventUChip chiptype="filled" label="유튜브" />
            <EventUChip chiptype="filled" label="인스타그램" />
            <EventUChip chiptype="filled" label="페이스북" />
          </div>
          <EventUField descTop="이벤트 주최사" descLeft="이벤트 주최사 오류">
            <EventUInput></EventUInput>
          </EventUField>
          <EventUField descLeft="이미지 오류">
            <EventUInput placeholder="todo: image holder"></EventUInput>
          </EventUField>
          <EventUField descTop="이벤트 응모 방법" descLeft="이벤트 응모 방법 오류">
            <EventUSelect type="button" placeholder="선택">
              <MenuItem value="팔로우/구독"></MenuItem>
              <MenuItem value="단순응모"></MenuItem>
              <MenuItem value="체험단"></MenuItem>
              <MenuItem value="퀴즈"></MenuItem>
              <MenuItem value="즉석당첨"></MenuItem>
              <MenuItem value="선착순"></MenuItem>
            </EventUSelect>
          </EventUField>
        </EventWriteCard>
        <EventWriteCard
          title="이벤트 정보"
          cardIndex={2}
          isExpanded={expandedIndex === 2}
          onClickHeader={onClickHeader}>
          <EventUField descTop="이벤트명" descLeft="이벤트명 오류">
            <EventUInput placeholder="이벤트 제목을 작성해주세요"></EventUInput>
          </EventUField>
          <EventUField descTop="이벤트 설명" descLeft="이벤트 설명 오류">
            <EventUInput placeholder="정답 또는 힌트를 작성해주세요"></EventUInput>
          </EventUField>
          <EventUField descLeft="이벤트 힌트 오류">
            <EventUTextarea placeholder="이벤트 설명과 참여 방법을 간단하게 작성해주세요. (잘못된 허위 정보, 게시글 정책의 위반되는 내의 게시글은 제한될 수 있어요.)"></EventUTextarea>
          </EventUField>
        </EventWriteCard>
        <EventWriteCard
          title="경품 및 일정"
          cardIndex={3}
          isExpanded={expandedIndex === 3}
          onClickHeader={onClickHeader}>
          <EventUField descTop="이벤트 경품" descLeft="이벤트 경품 오류">
            <EventUInput></EventUInput>
          </EventUField>
          <EventUField descTop="이벤트 기간" descLeft="이벤트 기간 오류">
            <EventUDatePicker placeholder="2024.01.01" type="button"></EventUDatePicker>
            <EventUDatePicker placeholder="2024.01.01" type="button"></EventUDatePicker>
          </EventUField>
          <EventUField descTop="당첨자 발표" descLeft="당첨자 발표 오류">
            <EventUInput></EventUInput>
          </EventUField>
          <EventUCheckbox label="이벤트 작성 가이드라인을 준수했어요"></EventUCheckbox>
        </EventWriteCard>
      </S.EventWriteForm>
      <S.SubmitButtonContainer>
        <EventUBtn
          onClick={onClickSubmit}
          disabled={!expandedIndex}
          buttontype="primaryFilled"
          style={{ width: '100%' }}>
          {expandedIndex < 3 ? '다음' : '완료'}
        </EventUBtn>
      </S.SubmitButtonContainer>
    </S.EventWritePageContainer>
  );
};

export default EventWritePage;
