import * as S from './Author.style';
import emptyProfile from 'assets/images/empty/empty_profile.png';
import { useGetMemberProfile, useIsReportMember } from 'queries/useMemberQuery';
import useEventQuery from 'queries/useEventQuery';
import { useParams } from 'react-router-dom';
import { useModal } from 'hooks';
import { useEffect, useRef, useState } from 'react';
import { Button, ButtonGroup, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { ReactComponent as SirenSvg } from 'assets/icons/ico_siren.svg';
import { useOnClickOutside } from '../../../hooks/useOnClickOutside';
import { PostMessageService } from '../../../services';
import { EventCard, EventUTypography, InfiniteScroll } from 'components';
import dayjs from 'dayjs';
import noResultWriteSrc from '../../../assets/images/pages/mypage/no_result_write.png';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';

const MoreButtonGroup = styled(ButtonGroup)`
  position: fixed;
  top: 0;
  right: 20px;
  width: 188px;
  z-index: 10;
`;

const MoreButton = styled(Button)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  border-radius: 20px;
  padding: 20px;
  background: ${eventUColor.white};
  color: ${eventUColor.black90};
  text-align: center;
  font-family: Roboto;
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  border: 1px solid ${eventUColor.black6};
  box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.12);
  &:focus {
    color: ${eventUColor.black70};
    background: ${eventUColor.white};
    border-color: ${eventUColor.black50};
  }

  &:active {
    color: ${eventUColor.black70};
    background: ${eventUColor.white};
    border-color: ${eventUColor.black50};
  }

  &:hover {
    color: ${eventUColor.black70};
    background: ${eventUColor.white};
    border-color: ${eventUColor.black50};
  }
`;

const EventContentInfiniteScroll = styled(InfiniteScroll)`
  padding: 6px 20px 30px 20px;
  background-color: ${eventUColor.black2};
`;

const EmptyLabel = styled('span')`
  color: ${eventUColor.black50};
  text-align: center;
  /* noto sans/common/body2-r14 */
  font-family: 'Noto Sans KR';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px; /* 171.429% */
`;

const EmptyWrapper = styled('div')`
  background-color: ${eventUColor.black2};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 13px;
  height: calc(100vh - 162px);
  justify-content: center;
`;

const NoResultWriteIcon = styled(() => <img src={noResultWriteSrc} alt="결과없음 아이콘" />)``;

const SirenIcon = styled(SirenSvg)(() => ({ height: 24, width: 24 }));

const AuthorProfile = () => {
  const messageService = new PostMessageService();
  const params = useParams();
  const { openAlert } = useModal(messageService);
  const [isMoreMenu, setIsMoreMenu] = useState(false);
  const navigate = useCustomNavigate();
  const memberId = Number(params.memberId);
  const { data, isError } = useGetMemberProfile(memberId);
  const isReport = useIsReportMember();
  const eventResults = useEventQuery.useMemberWriteEventListInfiniteQuery(memberId);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  useOnClickOutside(moreMenuRef, () => {
    setIsMoreMenu(false);
  });

  const moveMemberReport = () => {
    isReport
      .mutateAsync(memberId)
      .then(response => {
        if (response.code === '000000') {
          // navigate({ pathname: 'eventAuthorReport', option: { pathParams: { memberId: memberId } } });
          navigate(`/event/author/${memberId}/report`);
        } else {
          const errorMsg = response.messages.at(0) || '';
          if (messageService.isWebView) {
            openAlert({
              title: [],
              description: [
                {
                  content: errorMsg,
                  fontSize: '18px',
                  color: eventUColor.black90,
                  fontFamily: 'Noto Sans KR',
                  fontWeight: '700',
                },
              ],
              btns: [{ title: '확인', btnType: 'primaryFilled' }],
            });
          } else {
            alert(errorMsg);
          }
        }
      })
      .finally(() => {
        setIsMoreMenu(false);
      });
  };

  const goEventDetailPage = (eventId: number) => {
    // navigate({ pathname: 'eventDetail', option: { pathParams: { eventId } } });
    navigate(`/event/${eventId}`);
  };

  useEffect(() => {
    const listener = () => {
      setIsMoreMenu(!isMoreMenu);
    };

    window.eventTarget.addEventListener('more-menu', listener);

    return () => {
      return window.eventTarget.removeEventListener('more-menu', listener);
    };
  }, [isMoreMenu]);

  return (
    !isError && (
      <S.Container>
        {isMoreMenu && (
          <MoreButtonGroup ref={moreMenuRef}>
            <MoreButton onClick={moveMemberReport}>
              신고하기 <SirenIcon />
            </MoreButton>
          </MoreButtonGroup>
        )}

        <S.ProfileContainer>
          <S.ProfileRow>
            <S.ProfileImg src={emptyProfile} srcSet={data?.result?.profileImgUrl} />
            <S.ProfileName>{data?.result?.nickname}</S.ProfileName>
          </S.ProfileRow>
        </S.ProfileContainer>
        <S.SubTitle>작성이벤트</S.SubTitle>

        <EventContentInfiniteScroll useInfiniteQueryResult={eventResults}>
          {!!eventResults.data?.pages &&
          eventResults.data.pages.every(page => page.list.length > 0) ? (
            eventResults.data.pages.map(page =>
              page.list.map(item => (
                <EventCard
                  key={item.eventId}
                  eventNm={item.eventNm}
                  participants={item.eventApplicants}
                  eventEndDt={!!item.eventEndDt ? dayjs.unix(item.eventEndDt) : dayjs()}
                  eventApplyType={item.eventApplyTypeId}
                  eventApplyPlatform={item.eventApplyPlatformId}
                  prizeList={item.keywordList.map(keyword => keyword.keywordNm)}
                  image={item.eventThumbnailImageUrl}
                  style={{ marginBottom: 16 }}
                  onClick={() => goEventDetailPage(item.eventId)}
                />
              )),
            )
          ) : (
            <EmptyWrapper>
              <NoResultWriteIcon />
              <EmptyLabel>작성 이벤트가 없어요.</EmptyLabel>
            </EmptyWrapper>
          )}
        </EventContentInfiniteScroll>
      </S.Container>
    )
  );
};

export default AuthorProfile;
