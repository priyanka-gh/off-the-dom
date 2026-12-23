import { useLayoutEffect, useRef, type ComponentRef } from 'react';
import { Text, View } from 'react-native';

// Device run for "The New Architecture": is it on, and what can a ref to a
// native view do synchronously, compared with onLayout and measure().
const t0 = Date.now();
const at = () => `${String(Date.now() - t0).padStart(5)} ms`;
const g = globalThis as Record<string, unknown>;

export default function App() {
  const box = useRef<ComponentRef<typeof View>>(null);
  console.log(`${at()}  render`);
  useLayoutEffect(() => {
    console.log(`${at()}  new architecture flags: RN$Bridgeless=${String(g.RN$Bridgeless)}, nativeFabricUIManager ${g.nativeFabricUIManager ? 'present' : 'absent'}, __turboModuleProxy ${g.__turboModuleProxy ? 'present' : 'absent'}`);
    const el = box.current!;
    const r = el.getBoundingClientRect();
    console.log(`${at()}  useLayoutEffect: getBoundingClientRect() = x ${r.x}, y ${r.y}, width ${r.width}, height ${r.height}`);
    console.log(`${at()}  useLayoutEffect: nodeName ${el.nodeName}, offsetWidth ${el.offsetWidth}, parent ${el.parentNode?.nodeName}, children ${el.childNodes.length}`);
    const start = performance.now();
    for (let i = 0; i < 1000; i++) el.getBoundingClientRect();
    console.log(`${at()}  1000 synchronous getBoundingClientRect() calls took ${(performance.now() - start).toFixed(1)} ms`);
    el.measure((x, y, width, height, pageX, pageY) => console.log(`${at()}  measure() callback: width ${width}, height ${height}, pageX ${pageX}, pageY ${pageY}`));
    console.log(`${at()}  useLayoutEffect finished`);
  }, []);
  return (
    <View style={{ flex: 1, padding: 40, paddingTop: 120 }}>
      <View
        ref={box}
        onLayout={(e) => console.log(`${at()}  onLayout: width ${e.nativeEvent.layout.width}, height ${e.nativeEvent.layout.height}`)}
        style={{ width: 200, height: 80, backgroundColor: '#a993ff', transform: [{ scale: 1.5 }] }}
      >
        <Text>a box</Text>
      </View>
    </View>
  );
}
