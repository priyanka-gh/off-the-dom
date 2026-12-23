import { useEffect } from 'react';
import { Text, View } from 'react-native';
import * as Linking from 'expo-linking';
import Constants from 'expo-constants';
import { NavigationContainer, createNavigationContainerRef, type LinkingOptions, type NavigationState } from '@react-navigation/native';
import { createNativeStackNavigator, type NativeStackScreenProps } from '@react-navigation/native-stack';

// Device run for "Deep links". links.sh writes a copy with initialRouteName: 'Home',
// replaced by `initialRouteName: 'Home',` or by nothing.
type Params = { Home: undefined; Post: { id: string }; Profile: { name: string }; NotFound: undefined };
const Stack = createNativeStackNavigator<Params>();
const log = (s: string) => console.log(s);
const nav = createNavigationContainerRef<Params>();

// The app's own scheme (otd://, from app.json), which a standalone build
// registers, and the URL Expo Go itself answers to during development.
const prefix = Linking.createURL('/');
const expoGoPrefix = `exp://${Constants.expoConfig?.hostUri}/--/`;
const linking: LinkingOptions<Params> = {
  prefixes: [prefix, expoGoPrefix],
  config: {
    initialRouteName: 'Home',
    screens: {
      Home: '',
      Post: 'post/:id',
      Profile: 'user/:name',
      NotFound: '*',
    },
  },
};

function describe(s: NavigationState) {
  return s.routes.map((r) => r.name + (r.params ? ' ' + JSON.stringify(r.params) : '')).join(' > ');
}
function Home() { return <View style={{ padding: 20 }}><Text style={{ fontSize: 22 }}>Home</Text></View>; }
function Post({ route }: NativeStackScreenProps<Params, 'Post'>) {
  useEffect(() => { log(`Post opened with id ${JSON.stringify(route.params.id)} (${typeof route.params.id})`); }, [route.params.id]);
  return <View style={{ padding: 20 }}><Text style={{ fontSize: 22 }}>Post {route.params.id}</Text></View>;
}
function Profile({ route }: NativeStackScreenProps<Params, 'Profile'>) {
  return <View style={{ padding: 20 }}><Text style={{ fontSize: 22 }}>Profile of {route.params.name}</Text></View>;
}
function NotFound() { return <View style={{ padding: 20 }}><Text style={{ fontSize: 22 }}>Not found</Text></View>; }

export default function App() {
  useEffect(() => { log(`prefixes: ${prefix} and ${expoGoPrefix}`); Linking.getInitialURL().then((u) => log(`initial URL: ${u}`)); }, []);
  return (
    <NavigationContainer ref={nav} linking={linking} onReady={() => { const s = nav.getRootState(); log(`ready, first state: ${s ? describe(s) : '(none)'}`); }}
      onStateChange={(s) => s && log(`state: ${describe(s as NavigationState)}`)}>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Post" component={Post} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="NotFound" component={NotFound} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
