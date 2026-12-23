import { useRef } from 'react';
import { Animated, Easing, Pressable, Text } from 'react-native';

// Device run for "Why animations stutter": the same 12-second slide twice, once
// computed in JavaScript (orange) and once by the native driver (violet). Three
// seconds in, the JavaScript thread is kept busy for 5 seconds. A tap anywhere starts it.
const busy = (ms: number) => { const end = Date.now() + ms; while (Date.now() < end) { /* block the JS thread */ } };

export default function App() {
  const js = useRef(new Animated.Value(0)).current;
  const native = useRef(new Animated.Value(0)).current;
  const start = () => {
    const opts = { toValue: 300, duration: 12000, easing: Easing.linear };
    console.log(`start ${Date.now()}`);
    Animated.timing(js, { ...opts, useNativeDriver: false }).start(() => console.log(`js done ${Date.now()}`));
    Animated.timing(native, { ...opts, useNativeDriver: true }).start(() => console.log(`native done ${Date.now()}`));
    setTimeout(() => {
      console.log(`block begins ${Date.now()}`);
      busy(5000);
      console.log(`block ends ${Date.now()}`);
    }, 3000);
  };
  return (
    <Pressable accessibilityLabel="start" onPress={start} style={{ flex: 1, backgroundColor: '#fff', paddingTop: 120 }}>
      <Text style={{ marginLeft: 20 }}>useNativeDriver: false</Text>
      <Animated.View style={{ position: 'absolute', top: 200, left: 20, width: 60, height: 60, backgroundColor: '#ff9a4d', transform: [{ translateX: js }] }} />
      <Text style={{ position: 'absolute', top: 290, marginLeft: 20 }}>useNativeDriver: true</Text>
      <Animated.View style={{ position: 'absolute', top: 320, left: 20, width: 60, height: 60, backgroundColor: '#a993ff', transform: [{ translateX: native }] }} />
    </Pressable>
  );
}
