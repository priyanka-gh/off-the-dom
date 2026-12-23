import { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { NavigationContainer, type NavigationState, type PartialState } from '@react-navigation/native';
import { createNativeStackNavigator, type NativeStackScreenProps } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Device run for "Stacks and tabs": navigate vs push, tab mounting and state,
// and a stack inside each tab.
type FeedParams = { List: undefined; Post: { id: string } };
const FeedStack = createNativeStackNavigator<FeedParams>();
const Tabs = createBottomTabNavigator();
const log = (s: string) => console.log(s);

// Prints the whole navigation tree, e.g. Tabs[Feed{List, Post 1, Post 2}, Profile] (Feed shown)
function describe(state: NavigationState | PartialState<NavigationState> | undefined): string {
  if (!state) return '';
  return state.routes.map((r) => {
    const id = (r.params as { id?: string } | undefined)?.id;
    const inner = r.state ? `{${describe(r.state as NavigationState)}}` : '';
    return `${r.name}${id ? ' ' + id : ''}${r.key ? ' [' + r.key.slice(-4) + ']' : ''}${inner}`;
  }).join(', ');
}

// Logs mount and unmount once per component instance, numbered, so a screen
// that only gets new params is not mistaken for a new one.
let serial = 0;
function useMountLog(name: string) {
  const [n] = useState(() => ++serial);
  const first = useRef(name);
  useEffect(() => { log(`${first.current} mounted (instance #${n})`); return () => log(`instance #${n} unmounted`); }, [n]);
  useEffect(() => { if (name !== first.current) log(`instance #${n} now shows ${name}`); }, [name, n]);
}
function Button({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityLabel={label} onPress={onPress} style={{ backgroundColor: '#a993ff', padding: 12, borderRadius: 10, marginTop: 10 }}>
      <Text style={{ fontSize: 17 }}>{label}</Text>
    </Pressable>
  );
}

function List({ navigation }: NativeStackScreenProps<FeedParams, 'List'>) {
  useMountLog('List');
  return (
    <View style={{ padding: 16 }}>
      <Button label="navigate to post 1" onPress={() => navigation.navigate('Post', { id: '1' })} />
      <Button label="navigate to post 2" onPress={() => navigation.navigate('Post', { id: '2' })} />
      <Button label="push post 1" onPress={() => navigation.push('Post', { id: '1' })} />
      <Button label="push post 2" onPress={() => navigation.push('Post', { id: '2' })} />
    </View>
  );
}
function Post({ route, navigation }: NativeStackScreenProps<FeedParams, 'Post'>) {
  useMountLog(`Post ${route.params.id}`);
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20 }}>Post {route.params.id}</Text>
      <Button label="navigate to post 2 from post" onPress={() => navigation.navigate('Post', { id: '2' })} />
      <Button label="push post 3 from post" onPress={() => navigation.push('Post', { id: '3' })} />
      <Button label="navigate to post 1 from post" onPress={() => navigation.navigate('Post', { id: '1' })} />
      <Button label="popTo post 1 from post" onPress={() => navigation.popTo('Post', { id: '1' })} />
      <Button label="pop to top" onPress={() => navigation.popToTop()} />
    </View>
  );
}
function Feed() {
  useMountLog('Feed tab');
  return (
    <FeedStack.Navigator>
      <FeedStack.Screen name="List" component={List} />
      <FeedStack.Screen name="Post" component={Post} getId={({ params }) => params.id} options={({ route }) => ({ title: `Post ${route.params.id}` })} />
    </FeedStack.Navigator>
  );
}
function Profile() {
  useMountLog('Profile tab');
  const [count, setCount] = useState(0);
  return (
    <View style={{ padding: 16, paddingTop: 60 }}>
      <Text accessibilityLabel={`profile-count-${count}`} style={{ fontSize: 20 }}>Profile count: {count}</Text>
      <Button label="profile add one" onPress={() => setCount((c) => c + 1)} />
    </View>
  );
}
function Settings() {
  useMountLog('Settings tab');
  return <View style={{ padding: 16, paddingTop: 60 }}><Text style={{ fontSize: 20 }}>Settings</Text></View>;
}

export default function App() {
  return (
    <NavigationContainer onStateChange={(s) => log(`state: Tabs[${describe(s)}] (${s?.routes[s.index]?.name} shown)`)}>
      <Tabs.Navigator screenOptions={{ headerShown: false }}>
        <Tabs.Screen name="Feed" component={Feed} options={{ tabBarAccessibilityLabel: 'tab-feed' }} />
        <Tabs.Screen name="Profile" component={Profile} options={{ tabBarAccessibilityLabel: 'tab-profile' }} />
        <Tabs.Screen name="Settings" component={Settings} options={{ tabBarAccessibilityLabel: 'tab-settings' }} />
      </Tabs.Navigator>
    </NavigationContainer>
  );
}
