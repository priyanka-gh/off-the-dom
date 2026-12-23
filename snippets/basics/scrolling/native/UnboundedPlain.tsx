import { View } from 'react-native';

// Control for Unbounded.tsx: the same outer View (no flex), holding a plain
// 2257.1-tall View instead of a ScrollView.
export default function App() {
  return (
    <View style={{ paddingTop: 60 }} onLayout={(e) => console.log(`outer View height ${e.nativeEvent.layout.height.toFixed(1)}`)}>
      <View style={{ height: 2257.1, backgroundColor: '#eee9ff' }} onLayout={(e) => console.log(`inner View height ${e.nativeEvent.layout.height.toFixed(1)}`)} />
    </View>
  );
}
