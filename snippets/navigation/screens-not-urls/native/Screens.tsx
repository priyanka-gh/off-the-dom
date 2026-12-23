import { useCallback, useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { NavigationContainer, useFocusEffect } from '@react-navigation/native';
import { createNativeStackNavigator, type NativeStackScreenProps } from '@react-navigation/native-stack';

// Device run for "Screens, not URLs": does Home stay mounted, keep its state
// and keep running its effects while Details is on top of it?
type Params = { Home: undefined; Details: { id: string; onDone?: () => void } };
const Stack = createNativeStackNavigator<Params>();
const t0 = Date.now();
const log = (s: string) => console.log(`${String(Date.now() - t0).padStart(6)} ms  ${s}`);

function Button({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityLabel={label} onPress={onPress} style={{ backgroundColor: '#a993ff', padding: 14, borderRadius: 10, marginTop: 12 }}>
      <Text style={{ fontSize: 18 }}>{label}</Text>
    </Pressable>
  );
}

function Home({ navigation }: NativeStackScreenProps<Params, 'Home'>) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    log('Home mounted');
    const id = setInterval(() => log('Home timer still running'), 2000);
    return () => { clearInterval(id); log('Home unmounted'); };
  }, []);
  useFocusEffect(useCallback(() => { log('Home focused'); return () => log('Home blurred'); }, []));
  return (
    <View style={{ padding: 20 }}>
      <Text accessibilityLabel={`count-${count}`} style={{ fontSize: 22 }}>Count: {count}</Text>
      <Button label="add one" onPress={() => setCount((c) => c + 1)} />
      <Button label="open 42" onPress={() => navigation.navigate('Details', { id: '42' })} />
      <Button label="open with a function" onPress={() => navigation.navigate('Details', { id: '7', onDone: () => {} })} />
    </View>
  );
}

function Details({ route }: NativeStackScreenProps<Params, 'Details'>) {
  useEffect(() => { log(`Details ${route.params.id} mounted`); return () => log(`Details ${route.params.id} unmounted`); }, [route.params.id]);
  return <View style={{ padding: 20 }}><Text style={{ fontSize: 22 }}>Details for {route.params.id}</Text></View>;
}

export default function App() {
  return (
    <NavigationContainer onStateChange={(s) => log(`state: ${s?.routes.map((r) => r.name).join(' > ')}`)}>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Details" component={Details} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
