import { styled } from '@mui/material';
import { useForm } from 'react-hook-form';
import emptyProfile from 'assets/images/empty/empty_profile.png';
import { ReactComponent as PenIconSvg } from 'assets/icons/ico_pen.svg';
import { eventUColor } from 'constants/colors';
import { EventUBtn, EventUField, InputWithBtn } from 'components';
import {
  useCheckNickname,
  useCheckSessionM,
  useUpdateProfile,
  useUploadProfileImage,
} from 'queries/useMemberQuery';
import { useEffect, useState } from 'react';
import EventUInput from 'components/forms/EventUInput';
import { PostMessageService } from 'services';
import useImgCrop from 'hooks/useImgCrop.hook';
import { fileUtils } from 'utils';
import { ModifyProfile, MyProfile as Session } from 'types/member';
import { useModal } from 'hooks';
import ProfileImageModal from '../component/profileImageModal/ProfileImageModal';
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';
//import { useBlocker, useNavigate } from 'react-router-dom';

const Container = styled('div')`
  display: flex;
  justify-content: center;
  padding: 36px 20px 4px 20px;
  flex-direction: column;
  gap: 52px;
  align-items: center;
`;

const ProfileWrapper = styled('div')`
  width: 130px;
  height: 130px;
  position: relative;
`;

const ProfileImage = styled('img')`
  width: 130px;
  height: 130px;
  border-radius: 50%;
  border: 1px solid ${eventUColor.black10};
  overflow: hidden;
`;

const ImageEditButton = styled('button')`
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  bottom: 0;
  right: 0;
  border-radius: 50%;
  overflow: hidden;
  background: ${eventUColor.black20};
  width: 36px;
  height: 36px;
  border: none;
  cursor: pointer;
  padding: 0;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.1);
`;

const PenIcon = styled(PenIconSvg)`
  width: 24px;
  height: 24px;
  color: ${eventUColor.white};
`;

const NicknameFieldWrapper = styled(InputWithBtn)`
  height: unset;
`;

const DuplicatedButton = styled(EventUBtn)`
  white-space: nowrap;
  font-family: 'Noto Sans KR';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 18px;
  height: '32px';
`;

const NicknameInput = styled(EventUInput)({
  width: '100%',
  height: 'unset',
  padding: 0,
  border: 'none',
  ':focus': {
    border: 'none',
    outline: 'none',
  },
});

const ProfileForm = styled('form')`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

const SaveButton = styled(EventUBtn)`
  position: fixed;
  width: calc(100% - 36px);
  bottom: 20px;
`;

interface NicknameForm {
  nickname: string;
  file: File;
  defaultImgYn: 'Y' | 'N';
}

const MyProfile = () => {
  const postMessageService = new PostMessageService();
  const navigate = useCustomNavigate();
  // const { data: sessionData } = useCheckSession(true);
  const [sessionData, setSessionData] = useState<Session>();
  const checkSession = useCheckSessionM();
  const checkNickname = useCheckNickname();
  const updateProfile = useUpdateProfile();
  const uploadProfileImageFile = useUploadProfileImage();
  const { openConfirm, openAlert } = useModal(postMessageService);
  const { openCropBase64 } = useImgCrop(postMessageService);
  const [profileImageBase64, setProfileImageBase64] = useState<string | null>(null);
  const [availableNickname, setAvailableNickname] = useState<boolean>(false);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const {
    getValues,
    register,
    handleSubmit,
    setError,
    setValue,
    resetField,
    formState: { errors, isValid },
  } = useForm<NicknameForm>({
    mode: 'onChange',
    defaultValues: {
      nickname: '',
      file: undefined,
      defaultImgYn: 'N',
    },
  });
  const isModify = !!(availableNickname || profileImageBase64 || getValues('defaultImgYn') === 'Y');
  const handleDuplicatedNickname = () => {
    const nickname = getValues('nickname');
    checkNickname
      .mutateAsync(nickname)
      .then(response => {
        if (response.code !== '000000') {
          response.messages &&
            setError('nickname', {
              type: 'manual',
              message: response.messages.at(0),
            });

          setAvailableNickname(false);
        } else {
          setAvailableNickname(true);
        }
      })
      .catch(reason => {
        setAvailableNickname(false);
      });
  };

  const isActivityDuplicateButton = sessionData?.nickname !== getValues('defaultImgYn');

  const openConfirmBackMove = async () => {
    let confirm = false;
    if (postMessageService.isWebView) {
      confirm =
        (await openConfirm({
          title: [],
          description: [
            {
              content: '저장 버튼을 누루지 않으면 \n 변경사항이 반영되지 않아요',
              fontSize: '18px',
              color: eventUColor.black90,
              fontFamily: 'Noto Sans KR',
              fontWeight: '700',
            },
          ],
          btns: [
            { title: '취소', btnType: 'primaryOutline' },
            { title: '나가기', btnType: 'primaryFilled' },
          ],
        })) === 'pressConfirm';
    } else {
      confirm = window.confirm('저장 버튼을 누루지 않으면 \n 변경사항이 반영되지 않아요');
    }

    if (!confirm) {
      /*console.warn(blocker);
      blocker.proceed && blocker.proceed();*/
      navigate(-1);
    }
  };

  const onSubmit = async (data: NicknameForm) => {
    const requestParam: ModifyProfile = {
      nickname: data.nickname === sessionData?.nickname ? '' : data.nickname,
      profileFileId: undefined,
    };

    if (!!data.file) {
      const uploadResponse = await uploadProfileImageFile.mutateAsync({
        file: data.file,
        savePath: '/myProfile',
        height: 640,
        width: 640,
        isDaily: true,
      });

      if (uploadResponse.code === '000000') {
        requestParam.profileFileId = uploadResponse.result.fileId;
      } else {
        await openAlert({
          title: [],
          description: [
            {
              content: uploadResponse.messages.at(0) || '일시적인 에러가 발생했습니다.',
            },
          ],
          btns: [{ title: '확인', btnType: 'primaryFilled' }],
        });
      }
    }

    requestParam.defaultImgYn = data.defaultImgYn;

    if (data.defaultImgYn === 'Y') {
      requestParam.profileFileId = -1;
    }

    updateProfile
      .mutateAsync(requestParam)
      .then(async response => {
        if (response.code === '000000') {
          if (postMessageService.isWebView) {
            await openAlert({
              title: [],
              description: [
                {
                  content: '변경사항이 적용되었어요',
                  fontSize: '18px',
                  color: eventUColor.black90,
                  fontFamily: 'Noto Sans KR',
                  fontWeight: '700',
                },
              ],
              btns: [{ title: '확인', btnType: 'primaryFilled' }],
            });
          } else {
            alert('변경사항이 적용되었어요');
          }
          if (postMessageService.isWebView) {
            postMessageService.postMessage({ type: 'close-page', payload: {} });
          } else {
            navigate('/mypage');
          }
        } else {
          const errorMsg = response.messages.at(0) || '일시적인 에러가 발생했습니다.';
          if (postMessageService.isWebView) {
            await openAlert({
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
      .catch(async reason => {
        const errorMsg = '일시적인 에러가 발생했습니다.';
        if (postMessageService.isWebView) {
          await openAlert({
            title: [],
            description: [{ content: errorMsg }],
            btns: [{ title: '확인', btnType: 'primaryFilled' }],
          });
        } else {
          alert(errorMsg);
        }
      });
  };

  const handleCrop = async () => {
    const base64 = await openCropBase64({ width: 640, height: 640 });
    if (!base64) return;
    setProfileImageBase64(base64);
    const imgFile = fileUtils.convertBase64ToFile(base64, 'myProfile');
    setValue('file', imgFile);
    setValue('defaultImgYn', 'N');
  };

  const handleDefaultProfile = () => {
    setProfileImageBase64(null);
    resetField('file');
    setValue('defaultImgYn', 'Y');
  };

  const handleSelectPhoto = () => {
    if (profileImageBase64 || sessionData?.profileImgUrl) {
      // setIsOpenModal(true);
      postMessageService.postMessage({ type: 'profile-image', payload: {} });
      window.eventTarget.addEventListener(
        'profile-image',
        e => {
          const profileImage = e as CustomEvent<{ base64: string }>;
          const base64 = profileImage.detail.base64;
          if (!base64) {
            handleDefaultProfile();
          } else {
            setProfileImageBase64(base64);
            const imgFile = fileUtils.convertBase64ToFile(base64, 'myProfile');
            setValue('file', imgFile);
            setValue('defaultImgYn', 'N');
          }
        },
        { once: true },
      );
    } else {
      handleCrop();
    }
  };

  const handleOpenProfileIamge = (url: string) => {
    url && postMessageService.postMessage({ type: 'open-image', payload: { url: url } });
  };

  useEffect(() => {
    checkSession.mutateAsync().then(sessionData => {
      setValue('nickname', sessionData.result.nickname);
      setSessionData(sessionData.result);
    });
  }, []);

  return (
    <Container>
      <ProfileWrapper>
        <ProfileImage
          src={emptyProfile}
          loading="lazy"
          srcSet={`${getValues('defaultImgYn') === 'N' ? profileImageBase64 || sessionData?.profileImgUrl : emptyProfile}`}
          onClick={() =>
            handleOpenProfileIamge(
              `${getValues('defaultImgYn') === 'N' ? profileImageBase64 || sessionData?.profileImgUrl : emptyProfile}`,
            )
          }
        />
        <ImageEditButton onClick={handleSelectPhoto}>
          <PenIcon />
        </ImageEditButton>
      </ProfileWrapper>
      <ProfileForm onSubmit={handleSubmit(onSubmit)}>
        <input type="hidden" {...register('file')} />
        <input type="hidden" {...register('defaultImgYn')} />
        <EventUField
          title=""
          descLeft={
            availableNickname
              ? '사용 가능한 닉네임이에요'
              : errors.nickname?.message
                ? errors.nickname?.message
                : '닉네임 수정은 월 최대 1회까지만 가능해요'
          }
          defaultText
          descRight={''}
          correct={availableNickname}
          error={!!errors.nickname}>
          <NicknameFieldWrapper
            inputComponent={
              <NicknameInput
                {...register('nickname', {
                  required: '닉네임을 입력해주세요.',
                  pattern: {
                    value: /^[a-zA-Z0-9가-힣]{2,12}$/,
                    message: '사용불가한 닉네임이에요',
                  },
                })}
                placeholder="닉네임을 입력해주세요."
                maxLength={12}
                error={!!errors.nickname}
              />
            }
            btnComponent={
              <DuplicatedButton
                buttontype="secondaryFilled"
                onClick={handleDuplicatedNickname}
                disabled={!isActivityDuplicateButton || !isValid}>
                중복확인
              </DuplicatedButton>
            }
          />
        </EventUField>
        <SaveButton buttontype="primaryFilled" type="submit" disabled={!isModify}>
          저장
        </SaveButton>
      </ProfileForm>
      {/*<ProfileImageModal
        onDefault={handleDefaultProfile}
        onSelectPhoto={handleCrop}
        open={isOpenModal}
        onClose={() => setIsOpenModal(false)}
      />*/}
    </Container>
  );
};

export default MyProfile;
