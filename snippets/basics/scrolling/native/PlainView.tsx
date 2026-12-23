import { Text, View } from 'react-native';

// Device run for "Scrolling is something you ask for": 40 rows in a plain View,
// the way a page full of divs would be written.
export default function App() {
  return (
    <View
      style={{ flex: 1, paddingTop: 60 }}
      onLayout={(e) => console.log(`outer View height ${e.nativeEvent.layout.height.toFixed(1)}`)}
    >
      <View onLayout={(e) => console.log(`rows View height ${e.nativeEvent.layout.height.toFixed(1)}`)}>
        {Array.from({ length: 40 }, (_, i) => (
          <Text key={i} style={{ padding: 18, borderBottomWidth: 1, borderColor: '#eee' }}>Row {i + 1}</Text>
        ))}
      </View>
    </View>
  );
}
