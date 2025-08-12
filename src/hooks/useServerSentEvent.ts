import { useEffect, useRef, useState } from 'react';

type UseSseConfig = {
  endpoint: string;
  enabled?: boolean;
};

const useSse = <Message = unknown>({ endpoint, enabled }: UseSseConfig) => {
  const source = useRef<EventSource>(null);
  const [message, setMessage] = useState<Message | null>(null);

  useEffect(() => {
    if (enabled) {
      source.current = new EventSource(endpoint);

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

      source.current?.addEventListener('open', handleOnOpen);
      source.current?.addEventListener('message', handleOnMessage);
      source.current?.addEventListener('error', handleOnError);
    } else {
      source.current = null;
    }

    return () => {
      source.current?.close();
    };
  }, [endpoint, enabled]);

  return { message };
};

export default useSse;
