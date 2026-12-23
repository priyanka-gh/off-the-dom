import { memo, Profiler, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';

// Device run for "Profiling a slow screen". measure.sh writes a copy with
// fixed replaced by slow or fixed.
// slow: every row does 3 ms of work in render, and a clock in the parent
// re-renders every mounted row twice a second. fixed: memo rows, the expensive
// value computed once per row with useMemo, and a stable renderItem.
const VARIANT = 'fixed' as 'slow' | 'fixed';
const work = (seed: number) => { const end = Date.now() + 3; let x = seed; while (Date.now() < end) x = (x * 31 + 7) % 1000003; return x; };
const rows = Array.from({ length: 500 }, (_, i) => ({ id: String(i), title: `Row ${i + 1}` }));

let rowRenders = 0;
function SlowRow({ id, title }: { id: string; title: string }) {
  rowRenders++;
  const score = work(Number(id));
  return <View style={{ height: 64, padding: 12, borderBottomWidth: 1, borderColor: '#eee' }}><Text>{title} · {score}</Text></View>;
}
const FixedRow = memo(function FixedRow({ id, title }: { id: string; title: string }) {
  rowRenders++;
  const score = useMemo(() => work(Number(id)), [id]);
  return <View style={{ height: 64, padding: 12, borderBottomWidth: 1, borderColor: '#eee' }}><Text>{title} · {score}</Text></View>;
});
const Row = VARIANT === 'slow' ? SlowRow : FixedRow;

type Stats = { longTasks: number; longTaskMs: number; commits: number; commitMs: number; frames: number; since: number };
const stableRenderItem = ({ item }: { item: { id: string; title: string } }) => <Row id={item.id} title={item.title} />;

export default function App() {
  const [now, setNow] = useState(0);
  const stats = useRef<Stats>({ longTasks: 0, longTaskMs: 0, commits: 0, commitMs: 0, frames: 0, since: Date.now() });
  const observer = useRef<PerformanceObserver | null>(null);
  // Counts requestAnimationFrame callbacks: how many frames the JS thread kept up with.
  useEffect(() => { let id = 0; const tick = () => { stats.current.frames++; id = requestAnimationFrame(tick); }; id = requestAnimationFrame(tick); return () => cancelAnimationFrame(id); }, []);
  useEffect(() => { const id = setInterval(() => setNow((n) => n + 1), 500); return () => clearInterval(id); }, []);
  useEffect(() => {
    console.log(`${VARIANT}: supported entry types ${PerformanceObserver.supportedEntryTypes.join(', ')}`);
    const po = new PerformanceObserver((list) => count(list.getEntries()));
    po.observe({ entryTypes: ['longtask'] });
    observer.current = po;
    return () => po.disconnect();
  }, []);
  const count = (entries: PerformanceEntryList) => { for (const e of entries) { stats.current.longTasks++; stats.current.longTaskMs += e.duration; } };
  const reset = () => { observer.current?.takeRecords(); stats.current = { longTasks: 0, longTaskMs: 0, commits: 0, commitMs: 0, frames: 0, since: Date.now() }; rowRenders = 0; console.log(`${VARIANT}: reset`); };
  const report = () => {
    // Entries not yet handed to the callback are collected here, so none are missed.
    if (observer.current) count(observer.current.takeRecords());
    const s = stats.current, secs = (Date.now() - s.since) / 1000;
    console.log(`${VARIANT}: over ${secs.toFixed(1)} s: ${s.longTasks} long tasks, ${Math.round(s.longTaskMs)} ms in long tasks; ${s.commits} React commits, ${Math.round(s.commitMs)} ms rendering; ${rowRenders} row renders; JS frames ${(s.frames / secs).toFixed(1)} per second`);
  };
  return (
    <View style={{ flex: 1, paddingTop: 40 }}>
      <View style={{ flexDirection: 'row', gap: 8, padding: 8 }}>
        <Pressable accessibilityLabel="reset" onPress={reset} style={{ backgroundColor: '#eee', padding: 10 }}><Text>reset</Text></Pressable>
        <Pressable accessibilityLabel="report" onPress={report} style={{ backgroundColor: '#eee', padding: 10 }}><Text>report</Text></Pressable>
        <Text style={{ padding: 10 }}>{VARIANT} · clock {now}</Text>
      </View>
      <Profiler id="list" onRender={(_, __, actual) => { stats.current.commits++; stats.current.commitMs += actual; }}>
        <FlatList data={rows} renderItem={VARIANT === 'slow' ? ({ item }) => <Row id={item.id} title={item.title} /> : stableRenderItem} />
      </Profiler>
    </View>
  );
}
