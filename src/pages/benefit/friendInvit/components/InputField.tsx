import { BottomDescBox, EventUFieldBox, TitleBox } from 'components/forms/EventUField';
import { PropsWithChildren } from 'react';
import { DescText, TitleText } from '../friendInvite.style';

interface InputFieldProps {
  title: string;
  desc?: string;
}
const InputField = ({ children, title, desc }: PropsWithChildren<InputFieldProps>) => {
  return (
    <EventUFieldBox>
      <TitleBox>
        <TitleText>{title}</TitleText>
      </TitleBox>
      {children}
      <BottomDescBox>
        <DescText>{desc}</DescText>
      </BottomDescBox>
    </EventUFieldBox>
  );
};
export default InputField;
