import { View } from 'react-native';

// Type-checks: TypeScript cannot see that the string is outside a <Text>.
export default function App() {
  return <View style={{ padding: 40 }}>Hello</View>;
}
