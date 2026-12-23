import { useEffect, useRef, useState } from 'react';
import { RefreshControl, ScrollView, Text, View } from 'react-native';

// A working ScrollView: bounded by flex: 1, a sticky header, pull to refresh,
// and counts of rows mounted and onScroll events per gesture.
let mounted = 0;
function Row({ n }: { n: number }) {
  useEffect(() => { mounted++; }, []);
  return <Text style={{ padding: 18, borderBottomWidth: 1, borderColor: '#eee' }}>Row {n}</Text>;
}

export default function App() {
  const [refreshing, setRefreshing] = useState(false);
  const events = useRef(0);
  useEffect(() => { setTimeout(() => console.log(`rows mounted: ${mounted} of 1000`), 1500); }, []);
  return (
    <View style={{ flex: 1, paddingTop: 60 }}>
      <ScrollView
        style={{ flex: 1 }}
        stickyHeaderIndices={[0]}
        scrollEventThrottle={16}
        onLayout={(e) => console.log(`ScrollView height ${e.nativeEvent.layout.height.toFixed(1)}`)}
        onScrollBeginDrag={() => { events.current = 0; }}
        onScroll={() => { events.current++; }}
        onMomentumScrollEnd={(e) => console.log(`scroll ended at y=${e.nativeEvent.contentOffset.y.toFixed(1)} after ${events.current} onScroll events`)}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => { console.log('onRefresh'); setRefreshing(true); setTimeout(() => setRefreshing(false), 1500); }}
          />
        }
      >
        <Text style={{ padding: 16, fontSize: 18, fontWeight: 'bold', backgroundColor: '#ff9a4d' }}>Sticky header</Text>
        {Array.from({ length: 1000 }, (_, i) => <Row key={i} n={i + 1} />)}
      </ScrollView>
    </View>
  );
}
