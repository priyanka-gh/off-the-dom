import { useEffect } from 'react';
import { Text, View } from 'react-native';
import { requireNativeModule, requireOptionalNativeModule } from 'expo';

export default function App() {
  useEffect(() => {
    console.log(`[mod] optional: ${requireOptionalNativeModule('PhoneFacts')}`);
    try {
      requireNativeModule('PhoneFacts');
    } catch (e) {
      console.log(`[mod] required: ${(e as Error).message}`);
    }
  }, []);
  return <View style={{ padding: 80 }}><Text>See the log</Text></View>;
}
