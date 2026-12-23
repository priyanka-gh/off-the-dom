import { useEffect } from 'react';
import { Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

// Device run for "Storage". storage.sh writes a copy with r1797863513 replaced by a
// fresh id, launches it twice (a new process each time) and prints both logs.
const RUN = 'r1797863513';
const g = globalThis as Record<string, unknown>;
const ms = (t: number) => `${(performance.now() - t).toFixed(1)} ms`;

async function main() {
  console.log(`web storage: localStorage ${typeof g.localStorage}, sessionStorage ${typeof g.sessionStorage}, indexedDB ${typeof g.indexedDB}, document ${typeof g.document}`);
  const visitsKey = `visits-${RUN}`, tokenKey = `token_${RUN}`;
  const previous = await AsyncStorage.getItem(visitsKey);
  console.log(`launch: AsyncStorage ${visitsKey} was ${JSON.stringify(previous)}; SecureStore token was ${JSON.stringify(await SecureStore.getItemAsync(tokenKey))}`);
  await AsyncStorage.setItem(visitsKey, String(Number(previous ?? 0) + 1));
  if (previous !== null) return;

  // First launch only.
  await SecureStore.setItemAsync(tokenKey, 'secret-abc123');

  const result = AsyncStorage.getItem(visitsKey);
  console.log(`getItem returns ${Object.prototype.toString.call(result)} (not the value)`);

  const user = { name: 'Ada', tags: ['admin'], joined: new Date(0) };
  await AsyncStorage.setItem(`user-${RUN}`, JSON.stringify(user));
  console.log(`object round trip: ${await AsyncStorage.getItem(`user-${RUN}`)}`);

  try { await AsyncStorage.setItem(`n-${RUN}`, 42 as unknown as string); console.log(`setItem with a number: stored ${JSON.stringify(await AsyncStorage.getItem(`n-${RUN}`))}`); }
  catch (e) { console.log(`setItem with a number threw: ${(e as Error).message}`); }

  let t = performance.now();
  for (let i = 0; i < 100; i++) await AsyncStorage.setItem(`k${i}-${RUN}`, 'x'.repeat(100));
  console.log(`100 sequential AsyncStorage.setItem: ${ms(t)}`);
  t = performance.now();
  await AsyncStorage.multiGet(Array.from({ length: 100 }, (_, i) => `k${i}-${RUN}`));
  console.log(`multiGet of the same 100 keys: ${ms(t)}`);

  try { await SecureStore.setItemAsync(`big_${RUN}`, 'x'.repeat(10000)); console.log(`SecureStore 10,000 characters: stored ${(await SecureStore.getItemAsync(`big_${RUN}`))?.length} characters`); }
  catch (e) { console.log(`SecureStore 10,000 characters threw: ${(e as Error).message}`); }
  try { await SecureStore.setItemAsync(`bad key ${RUN}!`, 'v'); console.log('SecureStore key with spaces: stored'); }
  catch (e) { console.log(`SecureStore key with spaces threw: ${(e as Error).message}`); }
}

export default function App() {
  useEffect(() => { main().catch((e) => console.log(`failed: ${e}`)); }, []);
  return <View style={{ padding: 40, paddingTop: 120 }}><Text>storage test</Text></View>;
}
