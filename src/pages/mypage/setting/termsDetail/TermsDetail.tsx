import { styled } from '@mui/material';
import InnerHtmlContainer from 'components/containers/InnerHtmlContainer';
import { useModal } from 'hooks';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import useCsQuery from 'queries/useCsQuery';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PostMessageService } from 'services';
import { CS } from 'types';

const Container = styled('div')`
  padding: 0px 20px 20px 20px;
`;
const Content = styled('div')``;

const TermsDetailPage = () => {
  const location = useLocation();
  const termsCd = location.pathname.split('/')[4] as CS.TermsCd;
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
        <Content>
          <InnerHtmlContainer html={termsDetail.data.result.termsContent} />
        </Content>
      )}
    </Container>
  );
};

export default TermsDetailPage;
