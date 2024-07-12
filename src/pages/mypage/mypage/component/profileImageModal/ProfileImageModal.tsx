import { Button, ButtonGroup, Container, Modal, styled } from '@mui/material';
import { eventUColor } from '../../../../../constants/colors';

const ModalContent = styled(Container)`
  display: flex;
  height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const ProfileButtonGroup = styled(ButtonGroup)`
  /*display: flex;
    height: 100%;
    flex-direction: column;
    align-items: center;
    justify-content: center;*/
`;

const ProfileButton = styled(Button)`
  display: block;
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

interface ProfileImageModaProps {
  onDefault: () => void;
  onSelectPhoto: () => void;
  open: boolean;
  onClose: () => void;
}

const ProfileImageModal = ({ onDefault, onSelectPhoto, open, onClose }: ProfileImageModaProps) => {
  const handleDefault = () => {
    onDefault();
    onClose();
  };

  const handlePhoto = () => {
    onSelectPhoto();
    onClose();
  };
  return (
    <Modal open={open}>
      <ModalContent>
        <ProfileButtonGroup orientation="vertical" aria-label="Vertical button group">
          <ProfileButton onClick={handleDefault}>기본 프로필로 설정</ProfileButton>
          <ProfileButton onClick={handlePhoto}>앨범사진에서 선택</ProfileButton>
        </ProfileButtonGroup>
      </ModalContent>
    </Modal>
  );
};

export default ProfileImageModal;
