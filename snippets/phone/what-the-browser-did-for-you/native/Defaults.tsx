import { useEffect, useRef, useState } from 'react';
import { AppState, PixelRatio, Pressable, Text, View } from 'react-native';

// Device run for "What the browser was doing for you". defaults.sh long-presses
// the two paragraphs, reads what a screen reader is told about the two buttons,
// changes the phone's font size, and sends the app to the background.
const t0 = Date.now();
const log = (s: string) => console.log(`[def] ${String(Date.now() - t0).padStart(6)} ms  ${s}`);

export default function App() {
  const ticks = useRef(0);
  const [, redraw] = useState(0);
  useEffect(() => {
    const id = setInterval(() => { ticks.current++; }, 500);
    let left = 0;
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'background') { left = ticks.current; log(`background after ${left} ticks`); }
      if (s === 'active') { log(`active; ticks while away: ${ticks.current - left}`); redraw((n) => n + 1); }
    });
    log('ready');
    return () => { clearInterval(id); sub.remove(); };
  }, []);
  return (
    <View style={{ paddingTop: 90, paddingHorizontal: 20, gap: 18, flex: 1, backgroundColor: '#fff' }}>
      <Text onLayout={(e) => log(`plain text: height ${e.nativeEvent.layout.height.toFixed(1)}, fontScale ${PixelRatio.getFontScale().toFixed(2)}`)} style={{ fontSize: 20 }}>Plainparagraph</Text>
      <Text selectable style={{ fontSize: 20 }}>Selectableparagraph</Text>
      <Text allowFontScaling={false} onLayout={(e) => log(`allowFontScaling={false}: height ${e.nativeEvent.layout.height.toFixed(1)}`)} style={{ fontSize: 20 }}>Fixed size</Text>
      <Pressable onPress={() => log('plain pressed')} style={{ padding: 12, backgroundColor: '#ffa300' }}><Text>Send plain</Text></Pressable>
      <Pressable role="button" onPress={() => log('role pressed')} style={{ padding: 12, backgroundColor: '#ffa300' }}><Text>Send with role</Text></Pressable>
    </View>
  );
}
