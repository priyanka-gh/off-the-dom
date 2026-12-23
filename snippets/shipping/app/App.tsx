import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import * as Updates from 'expo-updates';
import PhoneFacts from './modules/phone-facts';

// The app the shipping chapters share: a native module, a JavaScript error,
// a native crash and an over-the-air update.
const LABEL = 'Bundle A';
const log = (s: string) => console.log(`[app] ${s}`);

function Button({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <Pressable accessibilityLabel={title} onPress={onPress} style={{ backgroundColor: '#ffa300', padding: 14, borderRadius: 8 }}>
      <Text style={{ fontSize: 18 }}>{title}</Text>
    </Pressable>
  );
}

export default function App() {
  const [battery, setBattery] = useState<number>();
  const [note, setNote] = useState('');
  const [report, setReport] = useState<{ title: string } | undefined>({ title: LABEL });
  useEffect(() => {
    log(`${LABEL}; model ${PhoneFacts.model()}; __DEV__ ${__DEV__}`);
    log(`runtimeVersion ${Updates.runtimeVersion}; embedded ${Updates.isEmbeddedLaunch}; updateId ${Updates.updateId}`);
    PhoneFacts.batteryPercent().then((n) => { setBattery(n); log(`battery ${n}%`); });
  }, []);

  async function update() {
    try {
      const found = await Updates.checkForUpdateAsync();
      log(`checkForUpdateAsync: isAvailable ${found.isAvailable}`);
      setNote(found.isAvailable ? 'Update found' : 'No update');
      if (!found.isAvailable) return;
      const got = await Updates.fetchUpdateAsync();
      log(`fetchUpdateAsync: isNew ${got.isNew}; still running ${LABEL}`);
      setNote('Update downloaded');
    } catch (e) { log(`update failed: ${(e as Error).message}`); setNote('Update failed'); }
  }

  return (
    <View style={{ flex: 1, paddingTop: 90, padding: 20, gap: 14, backgroundColor: '#fff' }}>
      <Text style={{ fontSize: 28 }}>{report!.title}</Text>
      <Text style={{ fontSize: 18 }}>{PhoneFacts.model()}</Text>
      <Text style={{ fontSize: 18 }}>Battery: {battery ?? '…'}%</Text>
      <Button title="Get update" onPress={update} />
      <Button title="Reload" onPress={() => { Updates.reloadAsync(); }} />
      <Button title="JavaScript error" onPress={() => { const report: any = undefined; report.title; }} />
      <Button title="Render error" onPress={() => setReport(undefined)} />
      <Button title="Native crash" onPress={() => { try { PhoneFacts.crash(); log('crash() returned normally'); } catch { log('caught it'); } }} />
      <Text style={{ fontSize: 18 }}>{note}</Text>
    </View>
  );
}
