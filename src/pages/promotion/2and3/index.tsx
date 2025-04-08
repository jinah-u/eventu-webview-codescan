import BannerTop from './component/BannerTop';
import Description from './component/Description';
import FixedBottom from './component/FixedBottom';
import FixedTop from './component/FixedTop';
import Footer from './component/Footer';
import Invitation from './component/Invitation';
import PushAgreement from './component/PushAgreement';
import Section1 from './component/Section1';
import Section2 from './component/Section2';

const Promo2And3Page = () => {
  return (
    <div style={{ paddingBottom: 74 }}>
      <BannerTop />
      <Section1 />
      <Section2 />
      <Description />
      <Invitation />
      <PushAgreement />
      <Footer />
      <FixedTop />
      <FixedBottom />
    </div>
  );
};

export default Promo2And3Page;
