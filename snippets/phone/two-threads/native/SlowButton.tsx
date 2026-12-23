import { useState } from 'react';
import { Pressable, ScrollView, Text } from 'react-native';

// Keeps the JavaScript thread busy for `ms` milliseconds.
function block(ms: number) {
  const until = Date.now() + ms;
  while (Date.now() < until) {}
}

export default function App() {
  const [taps, setTaps] = useState(0);
  return (
    <ScrollView>
      <Pressable
        onPress={() => {
          block(200);
          setTaps((n) => n + 1);
        }}
      >
        <Text>Tapped {taps} times</Text>
      </Pressable>
    </ScrollView>
  );
}
