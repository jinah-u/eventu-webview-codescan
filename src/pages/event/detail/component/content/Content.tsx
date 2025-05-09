import { Container, styled } from '@mui/material';
import { UseQueryResult } from '@tanstack/react-query';
import { EventUChip, EventUTypography } from 'components';
import { eventStore } from 'stores';
import { Event } from 'types';
import { usePostMessage } from 'hooks';
import { PostMessageService } from 'services';

const S = {
  Containers: {
    Content: styled(Container)`
      display: flex;
      flex-direction: column;
      gap: 32px;
      user-select: text;
      -webkit-user-select: text;
      -moz-user-select: text;
      -ms-user-select: text;
    `,
    HintWrap: styled('div')`
      margin: 0 20px !important;
      border-radius: 12px;
      background: ${({ theme }) => theme.palette.black4.main};
    `,
    UrlWrap: styled('span')`
      text-decoration: underline;
      cursor: pointer;
      display: inline; // inline 디스플레이 확보
      white-space: normal;
      color: ${({ theme }) => theme.palette.brand50.main};
    `,
    ContentLine1: styled(Container)`
      white-space: pre-wrap;
      word-break: break-word;
      padding: 0 20px !important;
    `,
    ContentLine2: styled(Container)`
      padding: 16px 20px !important;
      word-break: break-word;
    `,
    ContentLine3: styled(Container)`
      display: flex;
      gap: 8px;
      white-space: nowrap;
      overflow-x: scroll;
      padding: 0 20px !important;
      &::-webkit-scrollbar {
        display: none;
      }
    `,
  },
  Platform: {
    Wrapper: styled('div')`
      background-color: ${({ theme }) => theme.palette.black2.main};
      border-radius: 100px;
    `,
    Icon: styled('img')({ display: 'block', width: 20, height: 20, margin: 6 }),
  },
};

interface ContentProps {
  eventDetail: UseQueryResult<Event.Response.Detail, Error>;
}
const Content = ({ eventDetail }: ContentProps) => {
  const service = new PostMessageService();
  const { externalBrowser } = usePostMessage(service);

  if (!eventDetail.data) {
    return <></>;
  }

  const { applyTypes, announcementTypes, applyPlatforms } = eventStore();

  const keywordList = eventDetail.data.keywordList || [];
  const chipList = [
    // 이벤트 경품
    ...keywordList.map(k => k.keywordNm),
    // 참여 유형
    applyTypes.find(t => t.value === eventDetail.data.eventApplyTypeId)?.label,
    // 발표 유형
    announcementTypes.find(t => t.value === eventDetail.data.eventAnnouncementTypeId)?.label,
  ].filter(e => !!e);

  const applyPlatform = applyPlatforms.find(
    platform => eventDetail.data.eventApplyPlatformId === platform.value,
  );

  // URL 패턴 정규식
  const URL_REGEX =
    /(http(s)?:\/\/|www.)([a-z0-9\w]+\.*)+[a-z0-9]{2,4}([/a-z0-9-%#?&=\w])+(\.[a-z0-9]{2,4}(\?[/a-z0-9-%#?&=\w]+)*)*/gi;

  // 외부 브라우저 열기 함수
  const clickUrl = async (url: string) => {
    let finalUrl = url;
    if (!/^https?:\/\//i.test(finalUrl)) {
      finalUrl = `https://${finalUrl}`;
    }
    await externalBrowser(finalUrl);
  };

  // 텍스트를 JSX 요소 배열로 변환하여 반환하는 함수
  const createTextWithClickableUrls = (text: string) => {
    if (!text) return null;

    // React 요소 배열을 저장할 변수
    const elements = [];

    // URL이 아직 발견되지 않은 부분의 시작 인덱스
    let lastIndex = 0;

    // URL 정규식 초기화
    URL_REGEX.lastIndex = 0;

    let match;
    while ((match = URL_REGEX.exec(text)) !== null) {
      // URL 이전 텍스트 추가
      if (match.index > lastIndex) {
        elements.push(<>{text.substring(lastIndex, match.index)}</>);
      }

      // URL을 클릭 가능한 요소로 추가
      const url = match[0];
      elements.push(
        <S.Containers.UrlWrap
          key={`url-${match.index}`}
          role="button"
          onClick={() => clickUrl(url)}>
          {url}
        </S.Containers.UrlWrap>,
      );

      lastIndex = match.index + url.length;
    }

    // 마지막 URL 이후의 텍스트 추가
    if (lastIndex < text.length) {
      elements.push(<>{text.substring(lastIndex)}</>);
    }

    return elements;
  };

  // 실제 사용할 컴포넌트
  const LinkifyText = (text: string) => {
    return <>{createTextWithClickableUrls(text)}</>;
  };

  return (
    <S.Containers.Content>
      {!!eventDetail.data.eventHint && (
        <S.Containers.HintWrap>
          <S.Containers.ContentLine2>
            <EventUTypography typographyKey="body1" colorKey="black60">
              [TIP] {eventDetail.data.eventHint}
            </EventUTypography>
          </S.Containers.ContentLine2>
        </S.Containers.HintWrap>
      )}
      <S.Containers.ContentLine1>
        <EventUTypography typographyKey="body1" colorKey="black90">
          {LinkifyText(eventDetail.data.eventContent)}
        </EventUTypography>
      </S.Containers.ContentLine1>
      <S.Containers.ContentLine3>
        {applyPlatform && (
          <S.Platform.Wrapper>
            <S.Platform.Icon src={applyPlatform.iconUrl} alt={`${applyPlatform.label} 아이콘`} />
          </S.Platform.Wrapper>
        )}

        {chipList.map(e => (
          <EventUChip chiptype="filled" key={e} label={e} disablePressEffect />
        ))}
      </S.Containers.ContentLine3>
    </S.Containers.Content>
  );
};

export default Content;
