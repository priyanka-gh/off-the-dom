import { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { FlashList, useRecyclingState } from '@shopify/flash-list';

// Device run for "FlashList and recycling": the same 10,000 rows as the
// FlatList chapter. Each row has a star kept in useState and a heart kept in
// FlashList's useRecyclingState; their accessibility labels say on or off, so
// the run script can read every visible row's state from the screen.
const N = 10000;
const data = Array.from({ length: N }, (_, i) => ({ id: String(i), title: `Row ${i + 1}` }));
let mounted = 0;
let reused = 0;

function Row({ id, title }: { id: string; title: string }) {
  const [starred, setStarred] = useState(false);
  const [hearted, setHearted] = useRecyclingState(false, [id]);
  const firstId = useRef(id);
  useEffect(() => { mounted++; }, []);
  useEffect(() => { if (id !== firstId.current) reused++; }, [id]);
  const n = Number(id) + 1;
  return (
    <View style={{ height: 64, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 24, borderBottomWidth: 1, borderColor: '#eee' }}>
      <Text style={{ flex: 1 }}>{title}</Text>
      <Pressable accessibilityLabel={`star-${n}-${starred ? 'on' : 'off'}`} hitSlop={10} onPress={() => setStarred((s) => !s)}>
        <Text style={{ fontSize: 22 }}>{starred ? '★' : '☆'}</Text>
      </Pressable>
      <Pressable accessibilityLabel={`heart-${n}-${hearted ? 'on' : 'off'}`} hitSlop={10} onPress={() => setHearted((h) => !h)}>
        <Text style={{ fontSize: 22, color: '#e0412f' }}>{hearted ? '♥' : '♡'}</Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  useEffect(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => console.log(`first frame: ${mounted} rows mounted`)));
    setTimeout(() => console.log(`after 3 s: ${mounted} rows mounted`), 3000);
  }, []);
  return (
    <View style={{ flex: 1, paddingTop: 50 }}>
      <Pressable accessibilityLabel="report" onPress={() => console.log(`report: ${mounted} row components mounted, ${reused} times a mounted row was given a different item`)} style={{ backgroundColor: '#ff9a4d', padding: 10, margin: 8, borderRadius: 8, alignSelf: 'flex-start' }}>
        <Text>report</Text>
      </Pressable>
      <FlashList data={data} keyExtractor={(r) => r.id} renderItem={({ item }) => <Row id={item.id} title={item.title} />} />
    </View>
  );
}
