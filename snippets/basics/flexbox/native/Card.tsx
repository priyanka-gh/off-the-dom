import { View } from 'react-native';

export function Card() {
  return <View style={{ width: 100, padding: 20, borderWidth: 2 }} />;
}

export function Badge() {
  return (
    <View style={{ marginTop: 30, marginLeft: 50, width: 200, height: 100 }}>
      <View style={{ position: 'absolute', top: 0, left: 0, width: 20, height: 20 }} />
    </View>
  );
}
