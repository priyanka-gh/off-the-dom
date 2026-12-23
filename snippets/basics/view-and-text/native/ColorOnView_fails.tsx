import { Text, View } from 'react-native';

// Expected to fail: on the web, color set on a div cascades to the text inside.
export function Card() {
  return (
    <View style={{ color: 'tomato' }}>
      <Text>Hello</Text>
    </View>
  );
}
