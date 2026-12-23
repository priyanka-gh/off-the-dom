import { useRef } from 'react';
import { Animated, PanResponder, Pressable, Text, View } from 'react-native';
import { GestureDetector, GestureHandlerRootView, usePanGesture } from 'react-native-gesture-handler';
import Reanimated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

// Device run for "Gestures": three boxes to drag sideways while the JavaScript
// thread is blocked for 12 s (tap "block" to start it).
// orange: PanResponder (JS). violet: usePanGesture (UI thread by default).
// green: usePanGesture with runOnJS: true.
const busy = (ms: number) => { const end = Date.now() + ms; while (Date.now() < end) { /* block the JS thread */ } };
const box = (top: number, color: string) => ({ position: 'absolute' as const, top, left: 20, width: 60, height: 60, backgroundColor: color });

export default function App() {
  const orangeX = useRef(new Animated.Value(0)).current;
  const moves = useRef(0);
  const responder = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant: () => console.log(`orange: grant ${Date.now()}`),
    onPanResponderMove: (_, g) => { if (moves.current++ === 0) console.log(`orange: first move handled ${Date.now()}`); orangeX.setValue(g.dx); },
    onPanResponderRelease: (_, g) => console.log(`orange: release handled ${Date.now()}, dx ${Math.round(g.dx)}, ${moves.current} moves`),
  })).current;

  const violetX = useSharedValue(0);
  const violetPan = usePanGesture({ onUpdate: (e) => { violetX.value = e.translationX; } });
  const violetStyle = useAnimatedStyle(() => ({ transform: [{ translateX: violetX.value }] }));

  const greenX = useSharedValue(0);
  const greenPan = usePanGesture({ runOnJS: true, onUpdate: (e) => { greenX.value = e.translationX; } });
  const greenStyle = useAnimatedStyle(() => ({ transform: [{ translateX: greenX.value }] }));

  const block = () => setTimeout(() => { console.log(`block begins ${Date.now()}`); busy(12000); console.log(`block ends ${Date.now()}`); }, 300);

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#fff' }}>
      <Text style={{ position: 'absolute', top: 170, left: 20 }}>PanResponder</Text>
      <Animated.View {...responder.panHandlers} style={[box(200, '#ff9a4d'), { transform: [{ translateX: orangeX }] }]} />
      <Text style={{ position: 'absolute', top: 290, left: 20 }}>usePanGesture</Text>
      <GestureDetector gesture={violetPan}><Reanimated.View style={[box(320, '#a993ff'), violetStyle]} /></GestureDetector>
      <Text style={{ position: 'absolute', top: 410, left: 20 }}>usePanGesture, runOnJS: true</Text>
      <GestureDetector gesture={greenPan}><Reanimated.View style={[box(440, '#3fbf7f'), greenStyle]} /></GestureDetector>
      <View style={{ position: 'absolute', bottom: 80, left: 20, right: 20 }}>
        <Pressable accessibilityLabel="block" onPress={block} style={{ backgroundColor: '#eee', padding: 16, borderRadius: 10 }}>
          <Text>block the JS thread for 12 s</Text>
        </Pressable>
      </View>
    </GestureHandlerRootView>
  );
}
