import { Box, styled } from '@mui/material';
import EventUTypography from 'components/typography/EventUTypography';
import { eventUColor } from 'constants/colors';
import { ReactNode } from 'react';

interface ExplainFooterProps {
  title?: string;
  contents?: ReactNode[];
}
const FooterBox = styled(Box)(() => ({
  borderRadius: '8px 8px 0 0',
  display: 'grid',
  gap: '12px',
  padding: '0 0 20px 0',
}));
const FooterTitleBox = styled(Box)({
  background: eventUColor.black6,
  borderRadius: '8px 8px 0 0',
  display: 'flex',
  justifyContent: 'center',
  padding: '5px 0',
});
const FooterContentsBox = styled(Box)(() => ({}));
const FooterContentUl = styled('ul')({ margin: 0, paddingInlineStart: 0, padding: '0 20px' });
const FooterContentUlLi = styled('li')({
  fontFamily: 'Noto Sans KR',
  fontSize: '12px',
  fontweight: 400,
  lineHeight: '18px',
  color: eventUColor.black50,
  listStyle: 'none',
  margin: 0,
});
const ExplainFooter = ({
  title = '설명제목',
  contents = ['text1', 'text2', 'text3'],
}: ExplainFooterProps) => {
  return (
    <FooterBox>
      <FooterTitleBox>
        <EventUTypography typographyKey="body2M" colorKey="black60">
          {title}
        </EventUTypography>
      </FooterTitleBox>
      <FooterContentsBox>
        <FooterContentUl>
          {contents.map((content, index) => (
            <FooterContentUlLi key={index}>
              <EventUTypography typographyKey="body3" colorKey="black50">
                ㆍ{content}
              </EventUTypography>
            </FooterContentUlLi>
          ))}
        </FooterContentUl>
      </FooterContentsBox>
    </FooterBox>
  );
};
export default ExplainFooter;
