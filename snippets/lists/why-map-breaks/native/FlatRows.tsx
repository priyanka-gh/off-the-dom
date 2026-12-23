import { useEffect } from 'react';
import { FlatList, Text, View } from 'react-native';

// The same N rows as MapRows, in a FlatList with default settings.
const N = 10000;
const rows = Array.from({ length: N }, (_, i) => ({ id: String(i), title: `Row ${i + 1}`, body: `Some detail text for row ${i + 1}` }));
let t0 = 0;
let mounted = 0;

declare const HermesInternal: { getInstrumentedStats?: () => { js_heapSize: number } } | undefined;
const heapMB = () => {
  const s = typeof HermesInternal !== 'undefined' ? HermesInternal?.getInstrumentedStats?.() : undefined;
  return s ? (s.js_heapSize / 1048576).toFixed(1) + ' MB' : 'n/a';
};

function Row({ title, body }: { title: string; body: string }) {
  useEffect(() => { mounted++; }, []);
  return (
    <View style={{ padding: 14, borderBottomWidth: 1, borderColor: '#eee' }}>
      <Text style={{ fontWeight: 'bold' }}>{title}</Text>
      <Text>{body}</Text>
    </View>
  );
}

export default function App() {
  if (t0 === 0) t0 = performance.now();
  useEffect(() => {
    const committed = performance.now() - t0;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      console.log(`FlatList N=${N} committed after ${committed.toFixed(0)} ms, next frame after ${(performance.now() - t0).toFixed(0)} ms, JS heap ${heapMB()}`);
      setTimeout(() => console.log(`FlatList N=${N} rows mounted after 3 s: ${mounted}`), 3000);
    }));
  }, []);
  return (
    <FlatList
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingTop: 60 }}
      data={rows}
      keyExtractor={(r) => r.id}
      renderItem={({ item }) => <Row title={item.title} body={item.body} />}
    />
  );
}
