import { Text, View } from 'react-native';

export default function App() {
  return (
    <View style={{ padding: 40 }}>
      <Text style={{ color: 'tomato', fontSize: 22 }}>
        Outer text, <Text style={{ fontWeight: 'bold' }}>inner text</Text>, outer again.
      </Text>
    </View>
  );
}
