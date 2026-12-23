import { View } from 'react-native';

export function Shrink() {
  return (
    <View style={{ width: 300, flexDirection: 'row' }}>
      <View style={{ width: 150, height: 40 }} />
      <View style={{ width: 150, height: 40 }} />
      <View style={{ width: 150, height: 40 }} />
    </View>
  );
}

export function ShrinkFixed() {
  return (
    <View style={{ width: 300, flexDirection: 'row' }}>
      <View style={{ width: 150, height: 40, flexShrink: 1 }} />
      <View style={{ width: 150, height: 40, flexShrink: 1 }} />
      <View style={{ width: 150, height: 40, flexShrink: 1 }} />
    </View>
  );
}
