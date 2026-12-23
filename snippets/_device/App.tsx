import { useEffect } from 'react';
import { Alert, Platform, Pressable, Text, ToastAndroid, View } from 'react-native';

// Device run for "iOS and Android differences", on Android. The same code has not
// been run on iOS: no Mac with Xcode was available.
const log = (s: string) => console.log(`[plat] ${s}`);
const box = { width: 90, height: 90, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' } as const;

export default function App() {
  useEffect(() => {
    log(`Platform.OS ${Platform.OS}, Version ${Platform.Version} (${typeof Platform.Version})`);
    log(`select: ${Platform.select({ ios: 'ios branch', android: 'android branch', default: 'default branch' })}`);
    log(`select without android: ${Platform.select({ ios: 'ios branch', default: 'default branch' })}; native: ${Platform.select({ ios: 'ios branch', native: 'native branch' })}`);
    log('ready');
  }, []);
  const ask = (extra: { text: string }[]) => Alert.alert('Delete report?', 'This cannot be undone.', [
    { text: 'Cancel', style: 'cancel', onPress: () => log('Cancel') },
    { text: 'Archive', onPress: () => log('Archive') },
    { text: 'Delete', style: 'destructive', onPress: () => log('Delete') },
    ...extra,
  ], { onDismiss: () => log('dismissed') });
  return (
    <View style={{ flex: 1, backgroundColor: '#f2f2f2', paddingTop: 90, paddingHorizontal: 20, gap: 28 }}>
      <View style={{ flexDirection: 'row', gap: 25 }}>
        <View style={{ ...box, shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } }}><Text>shadow*</Text></View>
        <View style={{ ...box, elevation: 8 }}><Text>elevation</Text></View>
        <View style={{ ...box, boxShadow: '0 4px 8px rgba(0,0,0,0.5)' }}><Text>boxShadow</Text></View>
      </View>
      <View>
        <Text style={{ fontSize: 22 }}>1. Default font</Text>
        <Text style={{ fontSize: 22, fontFamily: 'Menlo' }}>2. Menlo iiiiWWWW</Text>
        <Text style={{ fontSize: 22, fontFamily: 'monospace' }}>3. monospace iiiiWWWW</Text>
      </View>
      <Pressable onPress={() => ask([])} style={{ backgroundColor: '#ffa300', padding: 14 }}><Text>Show alert</Text></Pressable>
      <Pressable onPress={() => ask([{ text: 'Share' }])} style={{ backgroundColor: '#ffa300', padding: 14 }}><Text>Show four</Text></Pressable>
      <Pressable onPress={() => ToastAndroid.show('Saved', ToastAndroid.LONG)} android_ripple={{ color: '#803300' }} style={{ backgroundColor: '#ffa300', padding: 14 }}><Text>Show toast</Text></Pressable>
    </View>
  );
}
