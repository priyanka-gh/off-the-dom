import { requireNativeModule } from 'expo';

type PhoneFacts = {
  model(): string;
  batteryPercent(): Promise<number>;
  crash(): void;
};
export default requireNativeModule<PhoneFacts>('PhoneFacts');
