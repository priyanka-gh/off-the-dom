import { useEffect } from 'react';
import { AppState, Text, View } from 'react-native';
import * as Location from 'expo-location';

// Device run for "Camera and location". location-off.sh has already given the
// app permission and switched the whole phone's location off.
const t0 = Date.now();
const log = (s: string) => console.log(`[off] ${String(Date.now() - t0).padStart(6)} ms  ${s}`);

async function main() {
  const perm = await Location.getForegroundPermissionsAsync();
  log(`permission ${perm.status}; hasServicesEnabledAsync ${await Location.hasServicesEnabledAsync()}`);
  for (const mayShowUserSettingsDialog of [false, true]) {
    const start = Date.now();
    log(`getCurrentPositionAsync, mayShowUserSettingsDialog ${mayShowUserSettingsDialog}: asking`);
    try {
      const p = await Location.getCurrentPositionAsync({ mayShowUserSettingsDialog });
      log(`  got ${p.coords.latitude}, ${p.coords.longitude} after ${Date.now() - start} ms`);
    } catch (e) { log(`  threw "${(e as Error).message}" after ${Date.now() - start} ms`); }
  }
  log('done');
}

export default function App() {
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => log(`AppState ${s}`));
    main().catch((e) => log(`failed: ${e}`));
    return () => sub.remove();
  }, []);
  return <View style={{ padding: 40, paddingTop: 120 }}><Text>location test</Text></View>;
}
