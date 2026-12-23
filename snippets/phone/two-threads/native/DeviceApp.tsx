import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

// Keeps the JavaScript thread busy for `ms` milliseconds.
function block(ms: number) {
  const until = Date.now() + ms;
  while (Date.now() < until) {}
}

const rows = Array.from({ length: 200 }, (_, i) => i + 1);

// Device run for "One thread for your code, one for the screen".
// One tap starts a loop that blocks the JavaScript thread for 200 ms out of
// every 250 ms, so the list can be scrolled while JavaScript is busy and the
// Perf Monitor can show both frame rates.
export default function App() {
  const [stalling, setStalling] = useState(false);
  useEffect(() => {
    if (!stalling) return;
    const id = setInterval(() => block(200), 250);
    return () => clearInterval(id);
  }, [stalling]);

  return (
    <ScrollView contentContainerStyle={{ paddingTop: 380 }}>
      <Pressable
        onPress={() => setStalling((s) => !s)}
        style={{ margin: 16, padding: 16, backgroundColor: '#ff9a4d', borderRadius: 12 }}
      >
        <Text style={{ fontSize: 18 }}>{stalling ? 'Blocking JS: 200 ms every 250 ms' : 'Start blocking JS'}</Text>
      </Pressable>
      {rows.map((n) => (
        <View key={n} style={{ padding: 16, borderBottomWidth: 1, borderColor: '#ddd' }}>
          <Text>Row {n}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
