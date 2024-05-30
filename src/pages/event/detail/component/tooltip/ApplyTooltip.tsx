import { Tooltip, styled } from '@mui/material';
import { PropsWithChildren } from 'react';
import { ReactComponent as ApplyTooltipIcon } from 'assets/icons/apply_tooltip.svg';

const S = {
  TooltipWrapper: styled('div')({}),
  ApplyTooltip: styled(Tooltip)({}),
  ChildrenWrapper: styled('span')({}),
};

interface ApplyTooltipProps extends PropsWithChildren {
  open?: boolean;
}

const ApplyTooltip = ({ open, children }: ApplyTooltipProps) => {
  return (
    <S.TooltipWrapper>
      <S.ApplyTooltip title={<ApplyTooltipIcon />} open={!!open}>
        <S.ChildrenWrapper>{children}</S.ChildrenWrapper>
      </S.ApplyTooltip>
    </S.TooltipWrapper>
  );
};

export default ApplyTooltip;
