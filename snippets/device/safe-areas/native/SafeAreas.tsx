import { useEffect, useRef, useState } from 'react';
import { AppState, Pressable, SafeAreaView as CoreSafeAreaView, StatusBar as CoreStatusBar, Text, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

// Device run for "Safe areas, notches and the status bar". One screen, a header
// at the top and a button at the bottom, laid out four ways. Tapping the middle
// moves to the next way. safe-areas.sh gives the emulator a different shape for each run.
const t0 = Date.now();
const log = (s: string) => console.log(`[safe] ${String(Date.now() - t0).padStart(6)} ms  ${s}`);
const modes = ['nothing', "react-native's SafeAreaView", 'insets, dark status bar text', 'insets, light status bar text'];

function Screen() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState(0);
  const header = useRef<React.ComponentRef<typeof Text>>(null), button = useRef<React.ComponentRef<typeof View>>(null);
  const padded = mode >= 2;

  useEffect(() => { log(`insets top ${insets.top.toFixed(1)}, right ${insets.right.toFixed(1)}, bottom ${insets.bottom.toFixed(1)}, left ${insets.left.toFixed(1)}; StatusBar.currentHeight ${CoreStatusBar.currentHeight?.toFixed(1)}`); }, [insets]);
  useEffect(() => {
    const id = setTimeout(() => header.current?.measure((_x, _y, _w, _h, _px, y) => button.current?.measure((_bx, _by, _bw, bh, _bpx, by) =>
      log(`${modes[mode]}: header text starts at y ${y.toFixed(1)}, button from ${by.toFixed(1)} to ${(by + bh).toFixed(1)}`))), 400);
    return () => clearTimeout(id);
  }, [mode, insets]);
  useEffect(() => { const s = AppState.addEventListener('change', (v) => log(`AppState ${v}`)); return () => s.remove(); }, []);

  const Root = mode === 1 ? CoreSafeAreaView : View;
  return (
    <Root style={{ flex: 1, backgroundColor: '#fff' }}>
      <StatusBar style={mode === 3 ? 'light' : 'dark'} />
      <View style={{ backgroundColor: '#1d2b53', paddingTop: padded ? insets.top : 0 }}>
        <Text ref={header} style={{ color: '#fff', fontSize: 22, lineHeight: 40, paddingHorizontal: 16 }}>Pothole reports</Text>
      </View>
      <Pressable accessibilityLabel="next" onPress={() => setMode((m) => (m + 1) % modes.length)} style={{ flex: 1, padding: 16 }}>
        <Text style={{ fontSize: 18 }}>{modes[mode]}</Text>
      </Pressable>
      <View style={{ backgroundColor: '#ffa300', paddingBottom: padded ? insets.bottom : 0 }}>
        <Pressable ref={button} accessibilityLabel="send" onPress={() => log('SEND pressed')} style={{ height: 48, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 18 }}>Send report</Text>
        </Pressable>
      </View>
    </Root>
  );
}

export default function App() {
  return <SafeAreaProvider><Screen /></SafeAreaProvider>;
}
