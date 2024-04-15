// TODO: declare modal key
declare type RNModalType = 'alert' | 'confirm' | 'exit' | 'event' | 'point' | 'marketing';
// TODO: declare modal props type
interface RNModalProps {
  title: string;
  descriptions?: string[];
  buttonTitles?: string[];
  callback?: (result: boolean) => void;
}
// TODO: declare modal type
declare interface RNModal<ModalProps> {
  modalType: RNModalType;
  modalProps: ModalProps;
}
class ModalService {
  constructor() {}
  requestModal<T>(modal: RNModal<T>) {}
}
export default ModalService;
