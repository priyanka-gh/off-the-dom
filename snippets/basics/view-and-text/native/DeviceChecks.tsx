import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';

// Three checks in one screen, run on a device:
// 1. Does a nested Text inherit its parent Text's style?
// 2. Does color set on a View reach the Text inside it?
// 3. Does onClick on a View fire when the view is tapped?
// 4. Control: onPress on a Pressable, to show that logs reach Metro.
export default function App() {
  useEffect(() => console.log('0. App mounted'), []);
  return (
    <View style={{ paddingTop: 80, paddingHorizontal: 24, gap: 32 }}>
      <Text style={{ color: 'tomato', fontSize: 22 }}>
        1. Outer text, <Text style={{ fontWeight: 'bold' }}>inner text</Text>, outer again.
      </Text>

      {/* @ts-expect-error color is not a View style; kept to see what happens at runtime */}
      <View style={{ color: 'tomato' }}>
        <Text style={{ fontSize: 22 }}>2. Text inside a View with color: tomato</Text>
      </View>

      <View
        testID="click-box"
        onClick={() => console.log('3. onClick fired on the View')}
        style={{ height: 120, backgroundColor: '#ffeadb', justifyContent: 'center', alignItems: 'center' }}
      >
        <Text style={{ fontSize: 22 }}>3. Tap me (onClick)</Text>
      </View>

      <Pressable
        onPress={() => console.log('4. onPress fired on the Pressable')}
        style={{ height: 120, backgroundColor: '#eee9ff', justifyContent: 'center', alignItems: 'center' }}
      >
        <Text style={{ fontSize: 22 }}>4. Tap me (onPress)</Text>
      </Pressable>
    </View>
  );
}
