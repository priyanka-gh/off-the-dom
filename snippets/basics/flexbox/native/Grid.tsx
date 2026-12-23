import { View } from 'react-native';

// Expected to fail the type check: React Native 0.89.1 does not accept display: 'grid'.
export function Grid() {
  return <View style={{ display: 'grid' }} />;
}
