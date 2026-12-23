import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { where } from './sample-assets/greeting';

// Device run for "Expo, Metro and the toolchain". toolchain.sh edits this file
// (copied to App.tsx) while the app is running.
const COLOUR = 'orange';
const log = (s: string) => console.log(`[tool] ${s}`);
log(`module App.tsx evaluated, greeting came from ${where}`);

export default function App() {
  const [taps, setTaps] = useState(0);
  useEffect(() => { log('App mounted'); return () => log('App unmounted'); }, []);
  log(`render: colour ${COLOUR}, taps ${taps}`);
  return (
    <View style={{ flex: 1, paddingTop: 120, padding: 20, backgroundColor: '#fff' }}>
      <Pressable onPress={() => setTaps((n) => n + 1)} style={{ padding: 30, backgroundColor: COLOUR }}><Text style={{ fontSize: 24 }}>Taps: {taps}</Text></Pressable>
    </View>
  );
}
