import { useRef } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

// Device run for "Pressable, touch and no hover". Every handler logs the time
// since that button's onPressIn, so the order and spacing of events show up in
// Metro's log. accessibilityLabel values let the run script find each button
// on screen (adb exec-out uiautomator dump).
function useClock() {
  const t0 = useRef(0);
  return {
    start: () => { t0.current = Date.now(); return 0; },
    since: () => Date.now() - t0.current,
  };
}

function Logged({ name, label, ...rest }: { name: string; label: string } & React.ComponentProps<typeof Pressable>) {
  const clock = useClock();
  const log = (what: string, t: number) => console.log(`${name.padEnd(10)} ${what.padEnd(12)} +${t} ms`);
  return (
    <Pressable
      accessibilityLabel={label}
      onPressIn={() => log('onPressIn', clock.start())}
      onPressOut={() => log('onPressOut', clock.since())}
      onPress={() => log('onPress', clock.since())}
      onLongPress={() => log('onLongPress', clock.since())}
      onHoverIn={() => log('onHoverIn', clock.since())}
      onHoverOut={() => log('onHoverOut', clock.since())}
      {...rest}
    />
  );
}

const box = { padding: 16, borderRadius: 12, marginBottom: 16 } as const;

export default function App() {
  return (
    <View style={{ flex: 1, padding: 16, paddingTop: 60 }}>
      <Logged
        name="A"
        label="a-main"
        style={({ pressed }) => [box, { backgroundColor: pressed ? '#bf540b' : '#ff9a4d' }]}
      >
        {({ pressed }) => <Text style={{ fontSize: 18, color: pressed ? '#fff' : '#000' }}>{pressed ? 'A: pressed' : 'A: press me'}</Text>}
      </Logged>

      <View style={{ flexDirection: 'row', gap: 120, marginBottom: 16, paddingLeft: 40 }}>
        <Logged name="B slop" label="b-slop" hitSlop={24} style={{ width: 40, height: 40, backgroundColor: '#a993ff' }} />
        <Logged name="C none" label="c-noslop" style={{ width: 40, height: 40, backgroundColor: '#9fd8ff' }} />
      </View>

      <Logged name="D off" label="d-disabled" disabled style={[box, { backgroundColor: '#e3ddcf' }]}>
        <Text style={{ fontSize: 18 }}>D: disabled</Text>
      </Logged>

      <ScrollView style={{ height: 320, borderWidth: 1, borderColor: '#e3ddcf' }}>
        {Array.from({ length: 30 }, (_, i) => (
          <Logged key={i} name={`row ${i + 1}`} label={`row-${i + 1}`} style={{ padding: 18, borderBottomWidth: 1, borderColor: '#eee' }}>
            <Text>Row {i + 1}</Text>
          </Logged>
        ))}
      </ScrollView>
    </View>
  );
}
