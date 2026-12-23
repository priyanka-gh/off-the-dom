import { ScrollView, Text } from 'react-native';

// .map() without a key, the same mistake as on the web.
const rows = ['one', 'two', 'three'];
export default function App() {
  return (
    <ScrollView contentContainerStyle={{ paddingTop: 60 }}>
      {rows.map((r) => <Text>{r}</Text>)}
    </ScrollView>
  );
}
