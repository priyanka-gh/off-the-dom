import { useEffect } from 'react';
import { ScrollView, Text, View } from 'react-native';

// Device run for "Why map breaks": N rows rendered with .map() inside a
// ScrollView. measure.sh writes a copy with 10000 replaced by a number.
const N = 10000;
const rows = Array.from({ length: N }, (_, i) => ({ id: String(i), title: `Row ${i + 1}`, body: `Some detail text for row ${i + 1}` }));
let t0 = 0;

declare const HermesInternal: { getInstrumentedStats?: () => { js_heapSize: number } } | undefined;
const heapMB = () => {
  const s = typeof HermesInternal !== 'undefined' ? HermesInternal?.getInstrumentedStats?.() : undefined;
  return s ? (s.js_heapSize / 1048576).toFixed(1) + ' MB' : 'n/a';
};

export default function App() {
  if (t0 === 0) t0 = performance.now();
  useEffect(() => {
    const committed = performance.now() - t0;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      console.log(`N=${N} committed after ${committed.toFixed(0)} ms, next frame after ${(performance.now() - t0).toFixed(0)} ms, JS heap ${heapMB()}`);
    }));
  }, []);
  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingTop: 60 }}>
      {rows.map((r) => (
        <View key={r.id} style={{ padding: 14, borderBottomWidth: 1, borderColor: '#eee' }}>
          <Text style={{ fontWeight: 'bold' }}>{r.title}</Text>
          <Text>{r.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
