import { useEffect } from 'react';
import { FlatList, Image, Text, View } from 'react-native';

// Device run for "Images in long lists": 60 rows, each with a 64 x 64
// thumbnail from its own URL. measure.sh writes a copy with big-resize
// replaced by big, big-resize or small.
const VARIANT = 'big-resize' as 'big' | 'big-resize' | 'small';
const file = VARIANT === 'small' ? 'small.png' : 'big.png';
// A token per run keeps Expo Go's disk cache from serving images from an earlier run.
const run = Date.now();
const rows = Array.from({ length: 60 }, (_, i) => ({ id: String(i), uri: `http://localhost:8090/${file}?row=${i}&run=${run}` }));
let loaded = 0;

export default function App() {
  useEffect(() => { console.log(`${VARIANT}: started`); }, []);
  return (
    <FlatList
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingTop: 50 }}
      data={rows}
      renderItem={({ item, index }) => (
        <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8, gap: 12, borderBottomWidth: 1, borderColor: '#eee' }}>
          <Image
            source={{ uri: item.uri }}
            style={{ width: 64, height: 64 }}
            resizeMethod={VARIANT === 'big-resize' ? 'resize' : undefined}
            onLoad={() => { if (++loaded % 20 === 0) console.log(`${VARIANT}: ${loaded} images loaded`); }}
          />
          <Text>Row {index + 1}</Text>
        </View>
      )}
    />
  );
}
