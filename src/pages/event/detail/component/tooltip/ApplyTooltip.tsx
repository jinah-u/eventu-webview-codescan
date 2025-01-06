import { Tooltip, styled } from '@mui/material';
import { PropsWithChildren } from 'react';
import applyTooltipSrc from 'assets/images/pages/event/apply_tooltip.png';

const S = {
  TooltipWrapper: styled('div')({ width: '100%' }),
  ChildrenWrapper: styled('span')({}),
};

interface ApplyTooltipProps extends PropsWithChildren {
  open?: boolean;
}

const ApplyTooltip = ({ open, children }: ApplyTooltipProps) => {
  return (
    <S.TooltipWrapper>
      <Tooltip
        title={<img src={applyTooltipSrc} alt="참여 헀다면 꾸욱" width={94} height={52} />}
        open={!!open}
        slotProps={{
          popper: {
            modifiers: [
              {
                name: 'offset',
                options: {
                  offset: [0, 12],
                },
              },
            ],
          },
        }}>
        <S.ChildrenWrapper>{children}</S.ChildrenWrapper>
      </Tooltip>
    </S.TooltipWrapper>
  );
};

export default ApplyTooltip;
