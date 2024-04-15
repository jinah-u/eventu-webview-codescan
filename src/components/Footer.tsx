import { styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { useNavigate } from 'react-router-dom';

const FooterContainer = styled('footer')({
  padding: '0',
  background: eventUColor.black4,
  marginTop: 80,
});
const FooterContentBox = styled('div')({
  padding: 20,
  display: 'grid',
  gap: 8,
});
const TermsAnchorBox = styled('div')({
  display: 'flex',
  gap: 8,
});
const TermAnchor = styled('a')(({ theme }) => ({
  ...theme.typography.body2,
}));
const FooterTable = styled('table')(({ theme }) => ({
  ...theme.typography.body3,
  color: theme.palette.black40.main,
}));
const TableTd1 = styled('td')({ minWidth: 85 });
const Footer = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate('/design-system');
    window.ReactNativeWebView.postMessage(
      JSON.stringify({
        type: 'ROUTER_EVENT',
        data: { title: '디자인시스템', navigateUrl: '/design-system' },
      }),
    );
  };
  return (
    <FooterContainer>
      <FooterContentBox>
        <TermsAnchorBox>
          <TermAnchor onClick={handleClick}>이용약관</TermAnchor>|
          <TermAnchor>개인정보처리방침</TermAnchor>
        </TermsAnchorBox>
        <FooterTable>
          <tbody>
            <tr>
              <TableTd1>회사명</TableTd1>
              <td>(주)데이터유니버스</td>
            </tr>
            <tr>
              <TableTd1>대표</TableTd1>
              <td>강원석</td>
            </tr>
            <tr>
              <TableTd1>사업자주소</TableTd1>
              <td>서울 영등포구 국제금융로2길 32, 7층(여의도동,여의도파이낸스타워)</td>
            </tr>
            <tr>
              <TableTd1>사업자등록번호</TableTd1>
              <td>382-86-01230</td>
            </tr>
            <tr>
              <TableTd1>통신판매업신고</TableTd1>
              <td>제2020-서울영등포-1315호</td>
            </tr>
          </tbody>
        </FooterTable>
      </FooterContentBox>
    </FooterContainer>
  );
};
export default Footer;
