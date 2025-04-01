import { ButtonBase, ButtonBaseProps, styled } from '@mui/material';

const ButtonInner = styled('div')<{ disabled?: boolean }>`
  position: relative;
  background-color: ${({ theme }) => theme.palette.black90.main};
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 16px;
  font-weight: 700;
  font-family: Gmarket Sans TTF;
  padding: 14px 0px 12px 0px;
  text-align: center;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  gap: 10px;
  justify-content: center;
  ${({ disabled, theme }) => disabled && `background-color: ${theme.palette.black40.main};`};

  &:active {
    background-color: ${({ theme }) => theme.palette.black70.main};
  }
`;

const GradientBtn = styled(({ children, disabled, ...props }: ButtonBaseProps) => (
  <ButtonBase disabled={disabled} {...props}>
    <ButtonInner disabled={disabled}>{children}</ButtonInner>
  </ButtonBase>
))`
  position: relative;
  border-radius: 50px;
  padding: 3px;
  background: linear-gradient(90deg, #a020f0, #6a5acd, #e84593, #a020f0);
  background-size: 300% 100%;
  animation: gradient-animation 3s linear infinite;

  :disabled {
    background: ${({ theme }) => theme.palette.black40.main};
    animation: none;
  }

  @keyframes gradient-animation {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }
`;

export default GradientBtn;
