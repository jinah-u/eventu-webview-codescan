import { styled } from '@mui/material';
import { useForm } from 'react-hook-form';
import { ReactComponent as EmptyProfileSvg } from 'assets/images/empty/empty_profile.svg';
import emptyProfile from 'assets/images/empty/empty_profile.png';
import { ReactComponent as PenIconSvg } from 'assets/icons/ico_pen.svg';
import { eventUColor } from 'constants/colors';
import { EventUBtn, EventUField, InputWithBtn } from 'components';
import {
  useCheckNickname,
  useCheckSession,
  useUpdateProfile,
  useUploadProfileImage,
} from '../../../../queries/useMemberQuery';
import { useEffect, useState } from 'react';
import EventUInput from 'components/forms/EventUInput';
import { PostMessageService } from '../../../../services';
import useImgCrop from 'hooks/useImgCrop.hook';
import { fileUtils } from 'utils';
import { ModifyProfile } from '../../../../types/member';
import { useModal, useRoute } from '../../../../hooks';
import { useBlocker } from 'react-router-dom';

const Container = styled('div')`
  display: flex;
  justify-content: center;
  padding: 36px 20px 4px 20px;
  flex-direction: column;
  gap: 52px;
  align-items: center;
`;

const ProfileWrapper = styled('div')`
  width: 148px;
  height: 148px;
  position: relative;
`;

const EmptyProfileImage = styled(EmptyProfileSvg)`
  width: 148px;
  height: 148px;
  border-radius: 25%;
  overflow: hidden;
`;

const ProfileImage = styled('img')`
  width: 148px;
  height: 148px;
  border-radius: 25%;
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
  background: ${eventUColor.brand50};
  width: 36px;
  height: 36px;
  border: none;
  cursor: pointer;
`;

const PenIcon = styled(PenIconSvg)`
  width: 24px;
  height: 24px;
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
  bottom: 4px;
`;

interface NicknameForm {
  nickname: string;
  file: File;
}

const postMessageService = new PostMessageService();

const Profile = () => {
  const { data: sessionData } = useCheckSession(true);
  const checkNickname = useCheckNickname();
  const updateProfile = useUpdateProfile();
  const uploadProfileImageFile = useUploadProfileImage();

  const { openConfirm, openAlert } = useModal(postMessageService);
  const { openCropBase64 } = useImgCrop(postMessageService);
  const navigate = useRoute();

  // const blocker = useBlocker(false);

  const [profileImageBase64, setProfileImageBase64] = useState<string | null>(null);
  const [availableNickname, setAvailableNickname] = useState<boolean>(false);
  const {
    getValues,
    register,
    handleSubmit,
    setError,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<NicknameForm>({
    mode: 'onChange',
    defaultValues: {
      nickname: '',
      file: undefined,
    },
  });

  const inputNickname = watch('nickname');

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

  const isActivityDuplicateButton = sessionData?.result.nickname !== inputNickname;

  const handleBackMove = async () => {
    let confirm = false;
    if (postMessageService.isWebView) {
      confirm =
        (await openConfirm({
          title: [],
          description: [{ content: '저장 버튼을 누루지 않으면 \n 변경사항이 반영되지 않아요' }],
          btns: [
            { title: '취소', btnType: 'primaryOutline' },
            { title: '나가기', btnType: 'primaryFilled' },
          ],
        })) === 'pressConfirm';
    } else {
      confirm = window.confirm('저장 버튼을 누루지 않으면 \n 변경사항이 반영되지 않아요');
    }
  };

  const onSubmit = async (data: NicknameForm) => {
    const requestParam: ModifyProfile = {
      nickname: data.nickname === sessionData?.result.nickname ? '' : data.nickname,
      profileFileId: undefined,
    };

    if (!!data.file) {
      const uploadResponse = await uploadProfileImageFile.mutateAsync({
        file: data.file,
        savePath: '/profile',
        height: 640,
        width: 640,
        isDaily: true,
      });

      if (uploadResponse.code === '000000') {
        requestParam.profileFileId = uploadResponse.result.fileId;
      } else {
        // TODO Error
      }
    }

    updateProfile
      .mutateAsync(requestParam)
      .then(async response => {
        if (response.code === '000000') {
          if (postMessageService.isWebView) {
            await openAlert({
              title: [],
              description: [{ content: '변경사항이 적용되었어요' }],
              btns: [{ title: '확인', btnType: 'primaryFilled' }],
            });

            navigate({
              pathname: 'mypage',
            });
          } else {
            alert('변경사항이 적용되었어요');
          }
        } else {
          const errorMsg = response.messages.at(0) || '일시적인 에러가 발생했습니다.';
          if (postMessageService.isWebView) {
            await openAlert({
              title: [],
              description: [{ content: errorMsg }],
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
    setProfileImageBase64(base64);
    const imgFile = base64ToFile(base64, 'profile');
    setValue('file', imgFile);
  };

  const base64ToFile = (base64: string, filename: string): File => {
    const arr = base64.split(',');
    const mime = arr
      .at(0)
      ?.match(/:(.*?);/)
      ?.at(1);
    let extension = '';
    const match = base64.match(/^data:(image\/[a-zA-Z]+);base64,/);
    if (match && match[1]) {
      const mimeType = match[1];
      extension = mimeType.split('/')[1];
    }

    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }

    //extension = 'jpg';

    return new File([u8arr], `${filename}.${extension}`, { type: mime });
  };

  useEffect(() => {
    sessionData && setValue('nickname', sessionData.result.nickname);
  }, [sessionData]);

  return (
    <Container>
      <ProfileWrapper>
        {/*{
          profileImageBase64 ? <ProfileImage src={`${profileImageBase64}`} loading="lazy" srcSet={emptyProfile}/> : <EmptyProfileImage/>
        }*/}
        <ProfileImage
          src={emptyProfile}
          loading="lazy"
          srcSet={`${profileImageBase64 || sessionData?.result.profileImgUrl}`}
        />
        <ImageEditButton onClick={() => handleCrop()}>
          <PenIcon />
        </ImageEditButton>
      </ProfileWrapper>
      <ProfileForm onSubmit={handleSubmit(onSubmit)}>
        <input type="hidden" {...register('file')} />
        <EventUField
          title=""
          descLeft={availableNickname ? '사용 가능한 닉네임이에요' : errors.nickname?.message}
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
        <SaveButton
          buttontype="primaryFilled"
          type="submit"
          disabled={!(availableNickname || profileImageBase64)}>
          저장
        </SaveButton>
      </ProfileForm>
    </Container>
  );
};

export default Profile;
