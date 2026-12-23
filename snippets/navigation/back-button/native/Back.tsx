import { useCallback, useEffect, useState } from 'react';
import { Alert, BackHandler, Pressable, Text, TextInput, View } from 'react-native';
import { NavigationContainer, useFocusEffect, usePreventRemove, type NavigationState } from '@react-navigation/native';
import { createNativeStackNavigator, type NativeStackScreenProps } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Device run for "The Android back button": what the hardware back key does
// in a stack, in tabs, on the first screen, and how a screen can intercept it.
type FeedParams = { List: undefined; Post: undefined; Edit: undefined; Locked: undefined };
const Stack = createNativeStackNavigator<FeedParams>();
const Tabs = createBottomTabNavigator();
const log = (s: string) => console.log(s);

function describe(state: NavigationState | undefined): string {
  if (!state) return '';
  return state.routes.map((r) => r.name + (r.state ? `{${describe(r.state as NavigationState)}}` : '')).join(', ') +
    ` <${state.routes[state.index].name}>`;
}
function Button({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityLabel={label} onPress={onPress} style={{ backgroundColor: '#a993ff', padding: 12, borderRadius: 10, marginTop: 10 }}>
      <Text style={{ fontSize: 17 }}>{label}</Text>
    </Pressable>
  );
}

function List({ navigation }: NativeStackScreenProps<FeedParams, 'List'>) {
  useEffect(() => {
    log('List mounted');
    return () => log('List unmounted');
  }, []);
  return (
    <View style={{ padding: 16 }}>
      <Button label="open post" onPress={() => navigation.push('Post')} />
      <Button label="open edit" onPress={() => navigation.push('Edit')} />
      <Button label="open locked" onPress={() => navigation.push('Locked')} />
    </View>
  );
}
function Post() { return <View style={{ padding: 16 }}><Text style={{ fontSize: 20 }}>A post</Text></View>; }

// Unsaved changes: block leaving while the text has changed, and ask.
function Edit({ navigation }: NativeStackScreenProps<FeedParams, 'Edit'>) {
  const [text, setText] = useState('');
  usePreventRemove(text !== '', ({ data }) => {
    log(`Edit: leaving blocked by usePreventRemove (action ${data.action.type})`);
    Alert.alert('Discard changes?', 'You have unsaved text.', [
      { text: 'Keep editing', style: 'cancel', onPress: () => log('Edit: kept editing') },
      { text: 'Discard', style: 'destructive', onPress: () => { log('Edit: discarded'); navigation.dispatch(data.action); } },
    ]);
  });
  return (
    <View style={{ padding: 16 }}>
      <TextInput accessibilityLabel="edit-input" value={text} onChangeText={setText} placeholder="Type something"
        style={{ borderWidth: 1, borderColor: '#999', borderRadius: 8, padding: 10, fontSize: 18 }} />
    </View>
  );
}

// A screen that swallows the hardware back key while it is focused.
function Locked() {
  useFocusEffect(useCallback(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { log('Locked: hardware back swallowed'); return true; });
    return () => sub.remove();
  }, []));
  return <View style={{ padding: 16 }}><Text style={{ fontSize: 20 }}>Locked: back key does nothing here</Text></View>;
}

function Feed() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="List" component={List} />
      <Stack.Screen name="Post" component={Post} />
      <Stack.Screen name="Edit" component={Edit} />
      <Stack.Screen name="Locked" component={Locked} />
    </Stack.Navigator>
  );
}
function Plain({ name }: { name: string }) { return <View style={{ padding: 16, paddingTop: 60 }}><Text style={{ fontSize: 20 }}>{name}</Text></View>; }

export default function App() {
  useEffect(() => { log('App mounted'); return () => log('App unmounted'); }, []);
  return (
    <NavigationContainer onStateChange={(s) => log(`state: ${describe(s as NavigationState)}`)}>
      <Tabs.Navigator screenOptions={{ headerShown: false }}>
        <Tabs.Screen name="Feed" component={Feed} options={{ tabBarAccessibilityLabel: 'tab-feed' }} />
        <Tabs.Screen name="Profile" options={{ tabBarAccessibilityLabel: 'tab-profile' }}>{() => <Plain name="Profile" />}</Tabs.Screen>
        <Tabs.Screen name="Settings" options={{ tabBarAccessibilityLabel: 'tab-settings' }}>{() => <Plain name="Settings" />}</Tabs.Screen>
      </Tabs.Navigator>
    </NavigationContainer>
  );
}
