import { useEffect, useState } from 'react';

type useSseConfig = {
  endpoint: string;
};

const useServerSentEvent = <Message = unknown>({ endpoint }: useSseConfig) => {
  const [message, setMessage] = useState<Message>(null);

  useEffect(() => {
    const source = new EventSource(endpoint);

    const handleOnOpen = (event: Event) => {};
    const handleOnMessage = (event: MessageEvent<any>) => {
      try {
        const message = JSON.parse(event.data) as Message;
        setMessage(message);
      } catch (error) {
        console.error(error);
      }
    };
    const handleOnError = (event: Event) => {};

    source.addEventListener('open', handleOnOpen);
    source.addEventListener('message', handleOnMessage);
    source.addEventListener('error', handleOnError);

    return () => {
      source.removeEventListener('open', handleOnOpen);
      source.removeEventListener('message', handleOnMessage);
      source.removeEventListener('error', handleOnError);
    };
  }, [endpoint]);

  return { message };
};

export default useServerSentEvent;
