import { create } from 'zustand';

interface MessageState {
  promise: Message.WapperedPromise;
}
interface MessageAction {
  setPromise: (promise: Message.WapperedPromise) => void;
}
const messageStore = create<MessageState & MessageAction>()(set => ({
  promise: { promise: new Promise(() => {}), type: 'route', resolve: undefined, reject: undefined },
  setPromise: (promise: Message.WapperedPromise) => set({ promise }),
}));
export default messageStore;
