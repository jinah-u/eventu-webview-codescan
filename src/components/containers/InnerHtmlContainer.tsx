import { styled } from '@mui/material';

const S = {
  InnerHtmlContainer: styled('div')`
    figure > img {
      max-width: 100%;
      height: auto !important;
    }

    figure {
      margin: 0;
    }
  `,
};

interface InnerHtmlContainerProps {
  html: string;
}

const InnerHtmlContainer = ({ html }: InnerHtmlContainerProps) => {
  return <S.InnerHtmlContainer dangerouslySetInnerHTML={{ __html: html }} />;
};

export default InnerHtmlContainer;
