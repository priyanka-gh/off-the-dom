import { useEffect, useRef, type ComponentRef } from 'react';
import { Keyboard, KeyboardAvoidingView, Text, TextInput, View, useWindowDimensions } from 'react-native';

// The same screen as KeyboardCover.tsx, wrapped in KeyboardAvoidingView
// with behavior="padding". Logs the window size, the root view's size, the
// keyboard's size and where the input is once the keyboard is up.
export default function App() {
  const { height } = useWindowDimensions();
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  useEffect(() => { console.log(`window height ${height.toFixed(1)}`); }, [height]);
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', (e) => {
      console.log(`keyboardDidShow: height ${e.endCoordinates.height.toFixed(1)}, top at y=${e.endCoordinates.screenY.toFixed(1)}`);
      setTimeout(() => input.current?.measureInWindow((x, y, w, h) =>
        console.log(`input now at y=${y.toFixed(1)} to ${(y + h).toFixed(1)}`)), 300);
    });
    const hide = Keyboard.addListener('keyboardDidHide', () => console.log('keyboardDidHide'));
    return () => { show.remove(); hide.remove(); };
  }, []);
  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
    <View style={{ flex: 1, backgroundColor: '#eee9ff' }} onLayout={(e) => console.log(`root view height ${e.nativeEvent.layout.height.toFixed(1)}`)}>
      <Text style={{ marginTop: 80, padding: 16, fontSize: 18 }}>Messages would go here.</Text>
      <TextInput
        ref={input}
        accessibilityLabel="bottom-input"
        placeholder="Type a message"
        onFocus={() => input.current?.measureInWindow((x, y, w, h) => console.log(`focused; input at y=${y.toFixed(1)} to ${(y + h).toFixed(1)}`))}
        style={{ marginTop: 'auto', margin: 16, padding: 14, fontSize: 18, borderWidth: 2, borderColor: '#5b3fd6', borderRadius: 12, backgroundColor: '#fff' }}
      />
    </View>
    </KeyboardAvoidingView>
  );
}
