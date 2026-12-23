import { useEffect, useState } from 'react';
import { Keyboard, Pressable, ScrollView, Text, TextInput, View } from 'react-native';

// Device run for "Text input and the keyboard": typing, Enter, and tapping a
// button while the keyboard is up, inside two ScrollViews that differ only in
// keyboardShouldPersistTaps.
const input = { padding: 12, fontSize: 16, borderWidth: 2, borderColor: '#5b3fd6', borderRadius: 10, backgroundColor: '#fff', marginBottom: 8 } as const;
const button = { padding: 12, borderRadius: 10, backgroundColor: '#ff9a4d', alignItems: 'center' } as const;

export default function App() {
  const [text, setText] = useState('');
  useEffect(() => {
    const s = Keyboard.addListener('keyboardDidShow', () => console.log('   keyboard shown'));
    const h = Keyboard.addListener('keyboardDidHide', () => console.log('   keyboard hidden'));
    return () => { s.remove(); h.remove(); };
  }, []);
  return (
    <View style={{ flex: 1, padding: 16, paddingTop: 60, gap: 16 }}>
      <TextInput
        accessibilityLabel="input-a"
        style={input}
        placeholder="A: controlled"
        value={text}
        onChangeText={(t) => { console.log(`A onChangeText "${t}"`); setText(t); }}
        onSubmitEditing={(e) => console.log(`A onSubmitEditing "${e.nativeEvent.text}"`)}
        onFocus={() => console.log('A onFocus')}
        onBlur={() => console.log('A onBlur')}
      />
      <ScrollView style={{ flexGrow: 0, backgroundColor: '#ffeadb', padding: 8, borderRadius: 10 }}>
        <TextInput accessibilityLabel="input-b" style={input} placeholder="B: ScrollView, default" onBlur={() => console.log('B onBlur')} />
        <Pressable accessibilityLabel="save-b" style={button} onPress={() => console.log('B Save onPress')}><Text>Save B</Text></Pressable>
      </ScrollView>
      <ScrollView keyboardShouldPersistTaps="handled" style={{ flexGrow: 0, backgroundColor: '#e3f6ec', padding: 8, borderRadius: 10 }}>
        <TextInput accessibilityLabel="input-c" style={input} placeholder={'C: keyboardShouldPersistTaps="handled"'} onBlur={() => console.log('C onBlur')} />
        <Pressable accessibilityLabel="save-c" style={button} onPress={() => console.log('C Save onPress')}><Text>Save C</Text></Pressable>
      </ScrollView>
    </View>
  );
}
