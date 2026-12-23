import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { getRuntimeKind, RuntimeKind, scheduleOnRN, scheduleOnUI } from 'react-native-worklets';

// Device run for "Reanimated and worklets": where a worklet runs, what its
// closure sees, calling plain functions, scheduleOnRN, and shared values.
const kind = (k: RuntimeKind) => RuntimeKind[k];
function plain() { return 'plain function result'; }

export default function App() {
  const [message, setMessage] = useState('(none yet)');
  const shared = useSharedValue(0);
  useEffect(() => { if (message !== '(none yet)') console.log(`5. React state is now: ${message}`); }, [message]);
  useEffect(() => {
    console.log(`1. component code runs on runtime kind ${getRuntimeKind()} (${kind(getRuntimeKind())}); UI is ${RuntimeKind.UI}`);
    // A worklet cannot call `kind` (a plain JS function), so it logs the raw number.
    scheduleOnUI(() => { 'worklet'; console.log(`1. worklet runs on runtime kind ${getRuntimeKind()}`); });

    let label = 'before';
    const box = { n: 1 };
    scheduleOnUI(() => { 'worklet'; box.n = 99; console.log(`2. worklet sees label=${label}, sets box.n = 99, sees box.n = ${box.n}`); });
    label = 'after';
    setTimeout(() => console.log(`2. JS afterwards: label=${label}, box.n=${box.n}`), 800);

    scheduleOnUI(() => {
      'worklet';
      try { console.log(`3. worklet called plain(): ${plain()}`); } catch (e) { console.log(`3. worklet calling plain() threw: ${(e as Error).message}`); }
    });

    scheduleOnUI(() => { 'worklet'; scheduleOnRN(setMessage, 'set from the UI thread with scheduleOnRN'); });

    scheduleOnUI(() => { 'worklet'; shared.value = 42; });
    setTimeout(() => console.log(`4. JS reads shared.value = ${shared.value}`), 800);
  }, [shared]);
  return <View style={{ padding: 40, paddingTop: 120 }}><Text style={{ fontSize: 18 }}>{message}</Text></View>;
}
