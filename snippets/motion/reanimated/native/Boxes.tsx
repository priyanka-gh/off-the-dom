import { useRef } from 'react';
import { Animated, Easing as RNEasing, Pressable, Text } from 'react-native';
import Reanimated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

// Device run for "Reanimated and worklets": the same 12-second slide three ways,
// with the JavaScript thread blocked for 5 s, 3 s in. A tap starts it.
// orange: Animated, computed in JS. violet: Reanimated translateX. green: Reanimated width.
const busy = (ms: number) => { const end = Date.now() + ms; while (Date.now() < end) { /* block the JS thread */ } };

export default function App() {
  const js = useRef(new Animated.Value(0)).current;
  const x = useSharedValue(0);
  const width = useSharedValue(60);
  const slide = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  const grow = useAnimatedStyle(() => ({ width: width.value }));
  const start = () => {
    console.log(`start ${Date.now()}`);
    Animated.timing(js, { toValue: 300, duration: 12000, easing: RNEasing.linear, useNativeDriver: false }).start();
    x.value = withTiming(300, { duration: 12000, easing: Easing.linear });
    width.value = withTiming(360, { duration: 12000, easing: Easing.linear });
    setTimeout(() => { console.log(`block begins ${Date.now()}`); busy(5000); console.log(`block ends ${Date.now()}`); }, 3000);
  };
  return (
    <Pressable accessibilityLabel="start" onPress={start} style={{ flex: 1, backgroundColor: '#fff' }}>
      <Text style={{ position: 'absolute', top: 170, left: 20 }}>Animated, JS driver</Text>
      <Animated.View style={{ position: 'absolute', top: 200, left: 20, width: 60, height: 60, backgroundColor: '#ff9a4d', transform: [{ translateX: js }] }} />
      <Text style={{ position: 'absolute', top: 290, left: 20 }}>Reanimated translateX</Text>
      <Reanimated.View style={[{ position: 'absolute', top: 320, left: 20, width: 60, height: 60, backgroundColor: '#a993ff' }, slide]} />
      <Text style={{ position: 'absolute', top: 410, left: 20 }}>Reanimated width</Text>
      <Reanimated.View style={[{ position: 'absolute', top: 440, left: 20, height: 60, backgroundColor: '#3fbf7f' }, grow]} />
    </Pressable>
  );
}
