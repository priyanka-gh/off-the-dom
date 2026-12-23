import { useEffect } from 'react';
import { Dimensions, PixelRatio, ScrollView, StyleSheet, Text, View, type DimensionValue, type ViewStyle } from 'react-native';

// Device run for "Styles without CSS". Each case wraps the same 100 x 20 child,
// so the logged size of the case shows what its style did. Sizes come from
// onLayout, in React Native's own unit.
type Case = { name: string; style: ViewStyle };
const cases: Case[] = [
  { name: 'A padding: 16 (control)', style: { padding: 16 } },
  { name: "B padding: '16px'", style: { padding: '16px' as DimensionValue } },
  { name: "C margin: '16px 24px'", style: { margin: '16px 24px' as DimensionValue } },
  { name: "D width: '50%'", style: { width: '50%' } },
  { name: "E width: '50vw'", style: { width: '50vw' as DimensionValue } },
  { name: "K padding: '16'", style: { padding: '16' as DimensionValue } },
];

const styles = StyleSheet.create({ card: { padding: 8 } });

function log(name: string, layout: { x: number; y: number; width: number; height: number }) {
  const r = (n: number) => Math.round(n * 100) / 100;
  console.log(`${name.padEnd(26)} x=${r(layout.x)} y=${r(layout.y)} w=${r(layout.width)} h=${r(layout.height)}`);
}

export default function App() {
  useEffect(() => {
    const w = Dimensions.get('window');
    console.log(`pixel ratio ${PixelRatio.get()}, window ${w.width} x ${w.height}`);
    console.log('flatten:', JSON.stringify(StyleSheet.flatten([{ color: 'red', fontSize: 20 }, false, { color: 'blue' }])));
    try {
      (styles.card as { padding: number }).padding = 12;
      console.log('mutating a StyleSheet.create style: allowed, padding is now', styles.card.padding);
    } catch (e) {
      console.log('mutating a StyleSheet.create style:', String(e));
    }
  }, []);

  return (
    <ScrollView contentContainerStyle={{ paddingTop: 60, paddingBottom: 200 }}>
      {cases.map((c) => (
        <View key={c.name} style={{ marginBottom: 12 }}>
          <Text style={{ fontSize: 12 }}>{c.name}</Text>
          <View style={[{ backgroundColor: '#ffeadb', alignSelf: 'flex-start' }, c.style]} onLayout={(e) => log(c.name, e.nativeEvent.layout)}>
            <View style={{ width: 100, height: 20, backgroundColor: '#ff9a4d' }} />
          </View>
        </View>
      ))}

      <View style={{ flexDirection: 'row', gap: 24, padding: 16 }}>
        <View style={{ width: 80, height: 80, backgroundColor: '#a993ff', borderRadius: '1rem' }} onLayout={(e) => log("F borderRadius: '1rem'", e.nativeEvent.layout)} />
        <View style={{ width: 80, height: 80, backgroundColor: '#fff', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)' }} onLayout={(e) => log('G boxShadow string', e.nativeEvent.layout)} />
        <View style={{ width: 80, height: 80, backgroundColor: '#ff9a4d', transform: 'rotate(-3deg)' }} onLayout={(e) => log('H transform string', e.nativeEvent.layout)} />
      </View>

      <View style={{ padding: 16, gap: 12 }}>
        <Text style={{ fontSize: 16, lineHeight: 24, backgroundColor: '#eee9ff' }} onLayout={(e) => log('I lineHeight: 24', e.nativeEvent.layout)}>
          I. Two lines of text at lineHeight 24, so the gap between lines is easy to see on screen.
        </Text>
        <Text style={{ fontSize: 16, lineHeight: 1.5, backgroundColor: '#eee9ff' }} onLayout={(e) => log('J lineHeight: 1.5', e.nativeEvent.layout)}>
          J. Two lines of text at lineHeight 1.5, the way CSS would write one and a half lines.
        </Text>
      </View>
    </ScrollView>
  );
}
