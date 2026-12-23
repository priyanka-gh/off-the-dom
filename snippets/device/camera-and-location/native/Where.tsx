import { useEffect } from 'react';
import { Text, View } from 'react-native';
import * as Location from 'expo-location';

// Device run for "Camera and location". location.sh sets the emulator's GPS
// with `adb emu geo fix`, answers the permission dialog, moves the GPS one step
// every 3 s while the app watches.
const t0 = Date.now();
const log = (s: string) => console.log(`[loc] ${String(Date.now() - t0).padStart(6)} ms  ${s}`);
const g = globalThis as Record<string, any>;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const fmt = (p: Location.LocationObject) =>
  `${p.coords.latitude.toFixed(5)}, ${p.coords.longitude.toFixed(5)} (accuracy ${p.coords.accuracy?.toFixed(0)} m, fix ${Math.round(Date.now() - p.timestamp)} ms old)`;
async function timed(label: string, f: () => Promise<string>) {
  const start = Date.now();
  try { const r = await f(); log(`${label}: ${r} after ${Date.now() - start} ms`); }
  catch (e) { log(`${label}: threw ${(e as Error).message} after ${Date.now() - start} ms`); }
}
const current = async () => fmt(await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High }));

async function main() {
  log(`navigator keys: ${Object.keys(g.navigator ?? {}).join(', ')}; navigator.geolocation ${typeof g.navigator?.geolocation}`);
  await timed('getCurrentPositionAsync without permission', current);
  const perm = await Location.requestForegroundPermissionsAsync();
  log(`permission: ${perm.status}`);
  if (!perm.granted) return;
  await timed('getLastKnownPositionAsync', async () => { const p = await Location.getLastKnownPositionAsync(); return p ? fmt(p) : 'null'; });
  await timed('getCurrentPositionAsync', current);
  let updates = 0;
  const sub = await Location.watchPositionAsync({ accuracy: Location.Accuracy.High, timeInterval: 1000, distanceInterval: 0 }, (p) => {
    updates++;
    log(`watch update ${updates}: ${fmt(p)}`);
  });
  log('watching');
  await wait(19000);
  sub.remove();
  log(`stopped watching after ${updates} updates`);
  const stoppedAt = updates;
  await wait(4000);
  log(`updates in the 4 s after remove(): ${updates - stoppedAt}`);
  Location.installWebGeolocationPolyfill();
  await new Promise<void>((done) => g.navigator.geolocation.getCurrentPosition(
    (p: Location.LocationObject) => { log(`navigator.geolocation after the polyfill: ${fmt(p)}`); done(); },
    (e: Error) => { log(`navigator.geolocation after the polyfill failed: ${e.message}`); done(); }, { enableHighAccuracy: true }));
  log('done');
}

export default function App() {
  useEffect(() => { main().catch((e) => log(`failed: ${e}`)); }, []);
  return <View style={{ padding: 40, paddingTop: 120 }}><Text>location test</Text></View>;
}
