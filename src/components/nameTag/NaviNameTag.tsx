import { styled } from '@mui/material';
import EventUBtn from 'components/buttons/BasicBtn';
import { BaseNameTag, BaseNameTagProps } from './BaseNameTag';
import EventUTypography from 'components/typography/EventUTypography';

const S = {
  Content: styled('div')(({ theme }) => ({ ...theme.typography.body1, ...theme.palette.black90 })),
  NaviButton: styled(EventUBtn)`
    min-width: 122px;
    gap: 8px;
    padding: 0px;
  `,
};

interface NaviNameTagProps extends Omit<BaseNameTagProps, 'imageUrl' | 'children'> {
  onClickButton: () => unknown;
}

const NaviNameTag = ({ onClickButton }: NaviNameTagProps) => (
  <BaseNameTag>
    <S.Content>
      이벤트를 놓치지 말고
      <br />
      알림으로 받아보세요!
    </S.Content>
    <S.NaviButton buttontype="secondaryOutlineBlack90" onClick={onClickButton}>
      관심 경품 등록
    </S.NaviButton>
  </BaseNameTag>
);

export default NaviNameTag;
