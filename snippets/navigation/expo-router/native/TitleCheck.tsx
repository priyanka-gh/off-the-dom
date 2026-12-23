// Type check only: a screen setting its own header title in Expo Router.
import { Text } from 'react-native';
import { Stack } from 'expo-router';
export default function Titled() {
  return (<><Stack.Screen options={{ title: 'Post' }} /><Text>body</Text></>);
}
