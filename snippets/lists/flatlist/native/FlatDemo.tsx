import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';

// Device run for "FlatList and virtualization". Rows count themselves as they
// mount and unmount; row 1 has local state (a star) to see what survives
// scrolling away. Buttons in a bar above the list drive the jumps.
const N = 10000;
const ROW_H = 64;
const data = Array.from({ length: N }, (_, i) => ({ id: String(i), title: `Row ${i + 1}` }));
let alive = 0;
let everMounted = 0;

function Row({ index, title }: { index: number; title: string }) {
  const [starred, setStarred] = useState(false);
  useEffect(() => {
    alive++; everMounted++;
    if (index === 0 || index === 10) console.log(`row ${index + 1} mounted, starred=${starred}`);
    return () => { alive--; if (index === 0 || index === 10) console.log(`row ${index + 1} unmounted`); };
  }, []);
  return (
    <View style={{ height: ROW_H, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderColor: '#eee' }}>
      <Text style={{ flex: 1 }}>{title}</Text>
      <Pressable accessibilityLabel={`star-${index + 1}`} hitSlop={12} onPress={() => { setStarred((s) => !s); if (index === 0 || index === 10) console.log(`row ${index + 1} star tapped`); }}>
        <Text style={{ fontSize: 22 }}>{starred ? '★' : '☆'}</Text>
      </Pressable>
    </View>
  );
}

function Button({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityLabel={label} onPress={onPress} style={{ backgroundColor: '#ff9a4d', padding: 10, borderRadius: 8 }}>
      <Text>{label}</Text>
    </Pressable>
  );
}

export default function App() {
  const list = useRef<ComponentRef<typeof FlatList<(typeof data)[number]>>>(null);
  const [withLayout, setWithLayout] = useState(false);
  useEffect(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => console.log(`first frame: ${alive} rows mounted`)));
    setTimeout(() => console.log(`after 3 s: ${alive} rows mounted`), 3000);
  }, []);
  const report = (what: string) => setTimeout(() => console.log(`${what}: ${alive} rows mounted now, ${everMounted} mounted so far`), 3000);
  return (
    <View style={{ flex: 1, paddingTop: 50 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, padding: 8 }}>
        <Button label="end" onPress={() => { list.current?.scrollToEnd({ animated: false }); report('after jump to end'); }} />
        <Button label="top" onPress={() => { list.current?.scrollToOffset({ offset: 0, animated: false }); report('after jump to top'); }} />
        <Button label="index5000" onPress={() => {
          try { list.current?.scrollToIndex({ index: 5000, animated: false }); console.log(`scrollToIndex(5000) ok, getItemLayout ${withLayout ? 'on' : 'off'}`); }
          catch (e) { console.log(`scrollToIndex(5000) threw: ${String(e)}`); }
        }} />
        <Button label="layout" onPress={() => { setWithLayout(true); console.log('getItemLayout on'); }} />
      </View>
      <FlatList
        ref={list}
        style={{ flex: 1 }}
        data={data}
        renderItem={({ item, index }) => <Row index={index} title={item.title} />}
        getItemLayout={withLayout ? (_, index) => ({ length: ROW_H, offset: ROW_H * index, index }) : undefined}
        onEndReached={(info) => console.log(`onEndReached (distanceFromEnd ${info.distanceFromEnd.toFixed(0)})`)}
        onViewableItemsChanged={({ viewableItems }) => { const first = viewableItems[0]; if (first && first.index! > 100) console.log(`first visible row: ${first.index! + 1}`); }}
      />
    </View>
  );
}
