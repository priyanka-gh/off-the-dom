import { View } from 'react-native';

export function Sidebar() {
  return (
    <View style={{ width: 300, flexDirection: 'row' }}>
      <View style={{ width: 100 }} />
      <View style={{ flex: 1 }}>
        <View style={{ width: 400, height: 40 }} />
      </View>
    </View>
  );
}
