import { Tooltip, styled } from '@mui/material';
import { PropsWithChildren } from 'react';
import applyTooltipSrc from 'assets/icons/apply_tooltip.png';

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
      <S.ApplyTooltip title={<img src={applyTooltipSrc} alt="참여 헀다면 꾸욱" />} open={!!open}>
        <S.ChildrenWrapper>{children}</S.ChildrenWrapper>
      </S.ApplyTooltip>
    </S.TooltipWrapper>
  );
};

export default ApplyTooltip;
