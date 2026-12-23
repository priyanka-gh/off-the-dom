import { useEffect } from 'react';
import { AppState, Linking, PermissionsAndroid, Pressable, Text, View } from 'react-native';
import * as Location from 'expo-location';

// Device run for "Permissions". permissions.sh taps the buttons, answers the
// system dialog, and changes the permission from outside with adb.
const t0 = Date.now();
const log = (s: string) => console.log(`[perm] ${String(Date.now() - t0).padStart(6)} ms  ${s}`);
const show = (r: Location.LocationPermissionResponse) =>
  `status ${r.status}, granted ${r.granted}, canAskAgain ${r.canAskAgain}, accuracy ${r.android?.accuracy ?? '-'}`;

async function check() {
  log(`check: ${show(await Location.getForegroundPermissionsAsync())}; PermissionsAndroid fine ${await PermissionsAndroid.check('android.permission.ACCESS_FINE_LOCATION')}`);
}
async function request() {
  const start = Date.now();
  log('request: asking');
  log(`request: ${show(await Location.requestForegroundPermissionsAsync())} (answered after ${Date.now() - start} ms)`);
}

const button = (label: string, onPress: () => void) => (
  <Pressable accessibilityLabel={label} onPress={onPress} style={{ backgroundColor: '#a993ff', padding: 20, marginBottom: 12 }}><Text>{label}</Text></Pressable>
);

export default function App() {
  useEffect(() => {
    log('app started');
    const sub = AppState.addEventListener('change', (s) => { log(`AppState ${s}`); if (s === 'active') check(); });
    return () => sub.remove();
  }, []);
  return (
    <View style={{ padding: 40, paddingTop: 120 }}>
      {button('check', check)}
      {button('request', request)}
      {button('settings', () => { log('opening settings'); Linking.openSettings(); })}
    </View>
  );
}
