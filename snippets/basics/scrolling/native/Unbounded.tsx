import { ScrollView, Text, View } from 'react-native';

// A ScrollView inside a View that has no height of its own (no flex: 1).
export default function App() {
  return (
    <View style={{ paddingTop: 60 }} onLayout={(e) => console.log(`outer View height ${e.nativeEvent.layout.height.toFixed(1)}`)}>
      <ScrollView
        onLayout={(e) => console.log(`ScrollView height ${e.nativeEvent.layout.height.toFixed(1)}`)}
        onContentSizeChange={(w, h) => console.log(`content height ${h.toFixed(1)}`)}
        onScroll={(e) => console.log(`onScroll y=${e.nativeEvent.contentOffset.y.toFixed(1)}`)}
      >
        {Array.from({ length: 40 }, (_, i) => (
          <Text key={i} style={{ padding: 18, borderBottomWidth: 1, borderColor: '#eee' }}>Row {i + 1}</Text>
        ))}
      </ScrollView>
    </View>
  );
}
