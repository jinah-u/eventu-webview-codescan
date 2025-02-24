import { Divider, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { TERMS_CD } from 'constants/cs';
import { useCustomNavigate } from 'hooks/useCustomNavigate';

const FooterContainer = styled('footer')({
  padding: 0,
  borderTop: `1px solid ${eventUColor.black6}`,
});
const FooterContentBox = styled('div')({
  padding: 20,
  display: 'grid',
  gap: 8,
});
const TermsDivider = styled(Divider)({ margin: 0 });
const TermsAnchorBox = styled('div')({
  display: 'flex',
  gap: 8,
});
const TermText = styled('a')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black50.main,
}));
const TermAnchor = styled('a')(({ theme }) => ({
  ...theme.typography.body2B,
  color: theme.palette.black50.main,
}));
const FooterTable = styled('table')(({ theme }) => ({
  ...theme.typography.body3,
  color: theme.palette.black40.main,
}));
const TableTd1 = styled('td')({ minWidth: 85 });
const MiddleText = styled('div')(({ theme }) => ({
  ...theme.typography.body3,
  color: theme.palette.black50.main,
}));
const Footer = () => {
  const navigate = useCustomNavigate();

  const goTermsOfUse = () => {
    navigate(`/mypage/setting/terms/${TERMS_CD.TERM_OF_USE}`);
  };
  const goTermsOfPrivacy = () => {
    navigate(`/mypage/setting/terms/${TERMS_CD.TERM_OF_PRIVACY_POLICY}`);
  };

  return (
    <FooterContainer>
      <FooterContentBox>
        <TermsAnchorBox>
          <TermText onClick={goTermsOfUse}>서비스이용약관</TermText>
          <TermsDivider orientation="vertical" />
          <TermAnchor onClick={goTermsOfPrivacy}>개인정보처리방침</TermAnchor>
        </TermsAnchorBox>
        <MiddleText>
          (주)데이터유니버스는 통신판매 당사자가 아닌 통신판매중개자로 입점 판매가 등록한 상품정보
          및 거래에 대해 일체 책임을 지지 않습니다.
        </MiddleText>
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
              <TableTd1>고객센터</TableTd1>
              <td>1877-7331</td>
            </tr>
            <tr>
              <TableTd1>이메일</TableTd1>
              <td>help_eventu@datau.co.kr</td>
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
