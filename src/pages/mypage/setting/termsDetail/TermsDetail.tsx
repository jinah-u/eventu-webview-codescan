import { styled } from '@mui/material';
import { useModal } from 'hooks';
import { useCustomLocation } from 'hooks/useCustomLocation';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import useCsQuery from 'queries/useCsQuery';
import { useEffect } from 'react';
import { PostMessageService } from 'services';
import { TermsCd } from 'types/cs';

const Container = styled('div')`
  padding: 20px;
`;
const Content = styled('div')``;

const TermsDetailPage = () => {
  const location = useCustomLocation();
  const termsCd = location.pathname.split('/')[4] as TermsCd;
  const termsDetail = useCsQuery.useTermsDetailQuery(termsCd);

  const msgService = new PostMessageService();
  const { openAlert } = useModal(msgService);

  const navigate = useCustomNavigate();

  useEffect(() => {
    if (!termsDetail.data) return;
    if (termsDetail.data.code === '000000') return;
    (async () => {
      if (msgService.isWebView) {
        await openAlert({
          title: [],
          description: [{ content: '약관을 찾을 수 없었어요' }],
          btns: [{ title: '확인', btnType: 'primaryFilled' }],
        });
      } else {
        alert('약관을 찾을 수 없었어요');
      }
      navigate(-1);
    })();
  }, [termsDetail.data]);

  return (
    <Container>
      {!!termsDetail.data?.result && (
        <Content dangerouslySetInnerHTML={{ __html: termsDetail.data.result.termsContent }} />
      )}
    </Container>
  );
};

export default TermsDetailPage;
