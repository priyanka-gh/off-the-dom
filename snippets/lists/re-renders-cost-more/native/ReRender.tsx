import { memo, Profiler, useEffect, useRef, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

// Device run for "Why re-renders cost more on a phone". 140 rows (about what a
// FlatList keeps mounted) under a parent whose state ticks 20 times.
// measure.sh writes a copy with inline replaced by plain, memo or inline.
const VARIANT = 'inline' as 'plain' | 'memo' | 'inline';
const rows = Array.from({ length: 140 }, (_, i) => ({ id: String(i), title: `Row ${i + 1}`, body: `Some detail text for row ${i + 1}` }));
let rowRenders = 0;

function RowView({ title, body, style }: { title: string; body: string; style?: object }) {
  rowRenders++;
  return (
    <View style={[{ padding: 14, borderBottomWidth: 1, borderColor: '#eee' }, style]}>
      <Text style={{ fontWeight: 'bold' }}>{title}</Text>
      <Text>{body}</Text>
    </View>
  );
}
const MemoRow = memo(RowView);

export default function App() {
  const [tick, setTick] = useState(0);
  const renderTimes = useRef<number[]>([]);
  const frameTimes = useRef<number[]>([]);
  const setAt = useRef(0);
  const rendersAtStart = useRef(0);

  useEffect(() => {
    let n = 0;
    const start = setTimeout(() => {
      rendersAtStart.current = rowRenders;
      const id = setInterval(() => {
        setAt.current = performance.now();
        setTick((t) => t + 1);
        if (++n === 20) clearInterval(id);
      }, 300);
    }, 3000);
    return () => clearTimeout(start);
  }, []);

  useEffect(() => {
    if (tick === 0) return;
    requestAnimationFrame(() => {
      frameTimes.current.push(performance.now() - setAt.current);
      if (tick === 20) {
        const avg = (a: number[]) => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1);
        console.log(`${VARIANT}: 20 updates, rows rendered per update ${((rowRenders - rendersAtStart.current) / 20).toFixed(0)}, ` +
          `React render ${avg(renderTimes.current)} ms avg, update to next frame ${avg(frameTimes.current)} ms avg`);
      }
    });
  }, [tick]);

  return (
    <Profiler id="list" onRender={(_, phase, actual) => { if (phase === 'update') renderTimes.current.push(actual); }}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingTop: 60 }}>
        <Text style={{ padding: 14, fontSize: 18 }}>{VARIANT}: tick {tick}</Text>
        {rows.map((r) =>
          VARIANT === 'plain' ? <RowView key={r.id} title={r.title} body={r.body} />
          : VARIANT === 'memo' ? <MemoRow key={r.id} title={r.title} body={r.body} />
          : <MemoRow key={r.id} title={r.title} body={r.body} style={{ backgroundColor: '#fff' }} />,
        )}
      </ScrollView>
    </Profiler>
  );
}
