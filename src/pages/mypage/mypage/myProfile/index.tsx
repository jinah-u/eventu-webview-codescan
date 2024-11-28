import { styled } from '@mui/material';
import { FieldErrors, useForm } from 'react-hook-form';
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
import { Member } from 'types';
import { useModal } from 'hooks';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import usePrompt from 'hooks/usePrompt';
import { snackbarStore } from '../../../../stores';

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
}

const MyProfile = () => {
  const postMessageService = new PostMessageService();
  const navigate = useCustomNavigate();
  const [sessionData, setSessionData] = useState<Member.MyProfile>();
  const checkSession = useCheckSessionM();
  const checkNickname = useCheckNickname();
  const updateProfile = useUpdateProfile();
  const uploadProfileImageFile = useUploadProfileImage();
  const { openAlert } = useModal(postMessageService);
  const { openToSnackbar } = snackbarStore();
  const { openCropBase64 } = useImgCrop(postMessageService);
  const [profileImageBase64, setProfileImageBase64] = useState<string | null>(null);
  const [availableNickname, setAvailableNickname] = useState<boolean>(false);
  const [defaultImgYn, setDefaultImgYn] = useState<'N' | 'Y'>('N');
  const {
    getValues,
    register,
    handleSubmit,
    /*setError,*/
    setValue,
    // resetField,
    formState: { errors, isValid },
    watch,
  } = useForm<NicknameForm>({
    mode: 'onChange',
    shouldFocusError: false,
    defaultValues: {
      nickname: '',
      file: undefined,
    },
  });
  const { disabledBlock } = usePrompt({
    when:
      sessionData?.nickname !== getValues('nickname') ||
      !!getValues('file') ||
      defaultImgYn === 'Y',
  });

  const koreanRegex = /^[가-힣]+$/;
  const englishRegex = /^[A-Za-z]+$/;
  const numericRegex = /^[0-9]+$/;
  const alphanumericRegex = /[A-Za-z0-9]/;

  const isModify = !!(availableNickname || profileImageBase64 || defaultImgYn === 'Y');
  const handleDuplicatedNickname = () => {
    const nickname = getValues('nickname');
    checkNickname
      .mutateAsync(nickname)
      .then(response => {
        if (response.code !== '000000') {
          if (!!response.messages) {
            /*setError('nickname', {
              type: 'manual',
              message: response.messages.at(0),
            });*/

            const msg = response.messages.at(0);
            openToSnackbar(msg);
          }

          setAvailableNickname(false);
        } else {
          openToSnackbar('사용 가능한 닉네임이에요');
          setAvailableNickname(true);
        }
      })
      .catch(reason => {
        setAvailableNickname(false);
      });
  };

  const onSubmit = async (data: NicknameForm) => {
    const requestParam: Member.ModifyProfile = {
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

    requestParam.defaultImgYn = defaultImgYn;

    if (defaultImgYn === 'Y') {
      requestParam.profileFileId = -1;
    }

    updateProfile
      .mutateAsync(requestParam)
      .then(async response => {
        if (response.code === '000000') {
          disabledBlock();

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
          openToSnackbar(errorMsg);
          /*if (postMessageService.isWebView) {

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
          }*/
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

  const onSubmitInvalid = (errors: FieldErrors<NicknameForm>) => {
    const firstFieldName = Object.keys(errors as object)[0] as keyof NicknameForm;
    const message = errors[firstFieldName].message || '';
    openToSnackbar(message);
  };

  const handleCrop = async () => {
    const base64 = await openCropBase64({ width: 640, height: 640 });
    if (!base64) return;
    setProfileImageBase64(base64);
    const imgFile = fileUtils.convertBase64ToFile(base64, 'myProfile');
    setValue('file', imgFile);
    // setValue('defaultImgYn', 'N');
    setDefaultImgYn('N');
  };

  const handleDefaultProfile = () => {
    setProfileImageBase64(null);
    // resetField('file');
    setValue('file', undefined);
    // setValue('defaultImgYn', 'Y');
    setDefaultImgYn('Y');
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
            setDefaultImgYn('N');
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

  const handleValidateNickname = (nickname: string) => {
    const checkRegx = /^[a-zA-Z0-9가-힣]{2,12}$/;

    const size = nickname.length;
    let _isValid = true;

    if (koreanRegex.test(nickname)) {
      if (size < 2 || size > 10) {
        _isValid = false;
      }
    }

    if (englishRegex.test(nickname)) {
      if (size < 6 || size > 12) {
        _isValid = false;
      }
    }

    if (koreanRegex.test(nickname) && alphanumericRegex.test(nickname)) {
      if (size < 6 || size > 12) {
        _isValid = false;
      }
    }

    if (numericRegex.test(nickname)) {
      if (size < 6 || size > 12) {
        _isValid = false;
      }
    }

    if (alphanumericRegex.test(nickname)) {
      if (size < 6 || size > 12) {
        _isValid = false;
      }
    }

    if (!checkRegx.test(nickname)) {
      _isValid = false;
    }

    if (!_isValid) {
      return '사용불가한 닉네임이에요';
    }
    return undefined;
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
          srcSet={`${defaultImgYn === 'N' ? profileImageBase64 || sessionData?.profileImgUrl : emptyProfile}`}
          onClick={() =>
            handleOpenProfileIamge(
              `${defaultImgYn === 'N' ? profileImageBase64 || sessionData?.profileImgUrl : emptyProfile}`,
            )
          }
        />
        <ImageEditButton onClick={handleSelectPhoto}>
          <PenIcon />
        </ImageEditButton>
      </ProfileWrapper>
      <ProfileForm onSubmit={handleSubmit(onSubmit, onSubmitInvalid)}>
        <input type="hidden" {...register('file')} />
        <EventUField
          title=""
          descLeft={'닉네임 수정은 월 최대 1회까지만 가능해요'}
          defaultText
          descRight={''}
          /*correct={false}
          error={!!errors.nickname}*/
        >
          <NicknameFieldWrapper
            inputComponent={
              <NicknameInput
                {...register('nickname', {
                  required: '사용불가한 닉네임이에요',
                  validate: handleValidateNickname,
                })}
                placeholder="닉네임을 입력해주세요."
                maxLength={koreanRegex.test(watch('nickname')) ? 10 : 12}
                error={!!errors.nickname}
              />
            }
            btnComponent={
              <DuplicatedButton
                buttontype="secondaryFilled"
                onClick={handleDuplicatedNickname}
                disabled={!isValid}>
                중복확인
              </DuplicatedButton>
            }
          />
        </EventUField>
        <SaveButton buttontype="primaryFilled" type="submit" disabled={!isModify}>
          저장
        </SaveButton>
      </ProfileForm>
    </Container>
  );
};

export default MyProfile;
