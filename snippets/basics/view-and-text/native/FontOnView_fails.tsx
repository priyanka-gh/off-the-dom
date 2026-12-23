import { Text, View } from 'react-native';

// Expected to fail: fontFamily is a text style, not a view style.
export function Screen() {
  return (
    <View style={{ fontFamily: 'Brand' }}>
      <Text>Label</Text>
    </View>
  );
}
