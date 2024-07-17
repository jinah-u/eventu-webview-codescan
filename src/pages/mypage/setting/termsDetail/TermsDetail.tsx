import { styled } from '@mui/material';
import { useModal, useRoute } from 'hooks';
import useCsQuery from 'queries/useCsQuery';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { PostMessageService } from 'services';
import { TermsCd } from 'types/cs';

const Container = styled('div')`
  padding: 20px;
`;
const Content = styled('div')``;

const TermsDetailPage = () => {
  const params = useParams();
  const termsCd = params.termsCd as TermsCd;
  const termsDetail = useCsQuery.useTermsDetailQuery(termsCd);

  const msgService = new PostMessageService();
  const { openAlert } = useModal(msgService);

  const navigate = useRoute();

  useEffect(() => {
    if (termsDetail.error) {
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
        navigate({ pathname: 'back' });
      })();
    }
  }, [termsDetail.error, msgService.isWebView, navigate, openAlert]);

  return (
    <Container>
      {!!termsDetail.data && (
        <Content dangerouslySetInnerHTML={{ __html: termsDetail.data.result.termsContent }} />
      )}
    </Container>
  );
};

export default TermsDetailPage;
