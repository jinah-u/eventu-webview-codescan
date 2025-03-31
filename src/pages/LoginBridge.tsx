import { useCheckSessionM } from 'queries/useMemberQuery';
import { useEffect } from 'react';

const LoginBridgePage = () => {
  const { mutate } = useCheckSessionM();

  useEffect(() => {
    mutate();
  }, [mutate]);

  return <></>;
};

export default LoginBridgePage;
