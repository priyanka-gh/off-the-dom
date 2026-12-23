import { View } from 'react-native';

// Ported from the web as written: display: flex dropped, nothing else changed.
export function Row() {
  return (
    <View style={{ width: 300 }}>
      <View style={{ width: 80, height: 40 }} />
      <View style={{ width: 80, height: 40 }} />
      <View style={{ width: 80, height: 40 }} />
    </View>
  );
}
