import * as S from './Author.style';
import emptyProfile from 'assets/images/empty/empty_profile.png';
import {
  useGetMemberProfile,
  useGetReportSelections,
  useIsReportMember,
} from 'queries/useMemberQuery';
import { useParams } from 'react-router-dom';
import { useModal, useRoute } from 'hooks';
import { useEffect, useRef, useState } from 'react';
import { Button, ButtonGroup, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { ReactComponent as SirenSvg } from 'assets/icons/ico_siren.svg';
import { useOnClickOutside } from '../../../hooks/useOnClickOutside';
import { PostMessageService } from '../../../services';

const MoreButtonGroup = styled(ButtonGroup)`
  position: fixed;
  top: 0;
  right: 20px;
  width: 188px;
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

const SirenIcon = styled(SirenSvg)(() => ({ height: 24, width: 24 }));

const messageService = new PostMessageService();

const AuthorProfile = () => {
  const params = useParams();
  const { openAlert } = useModal(messageService);
  const [isMoreMenu, setIsMoreMenu] = useState(false);
  const navigate = useRoute();
  const memberId = Number(params.memberId);
  const { data, isError } = useGetMemberProfile(memberId);
  const isReport = useIsReportMember();
  const moreMenuRef = useRef<HTMLDivElement>(null);
  useOnClickOutside(moreMenuRef, () => {
    setIsMoreMenu(false);
  });

  const moveMemberReport = () => {
    isReport.mutateAsync(memberId).then(response => {
      if (response.code === '000000') {
        navigate({ pathname: 'eventAuthorReport', option: { pathParams: { memberId: memberId } } });
      } else {
        const errorMsg = response.messages.at(0) || '';
        if (messageService.isWebView) {
          openAlert({
            title: [],
            description: [{ content: errorMsg }],
            btns: [{ title: '확인', btnType: 'primaryFilled' }],
          });
        } else {
          alert(errorMsg);
        }
      }
    });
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
        <S.EventContainer>작성이벤트</S.EventContainer>
      </S.Container>
    )
  );
};

export default AuthorProfile;
