import { Linking, Pressable, Text } from 'react-native';

export function Heading() {
  return <Text role="heading">Settings</Text>;
}

export function Link() {
  return (
    <Pressable role="link" onPress={() => Linking.openURL('https://reactnative.dev')}>
      <Text>Docs</Text>
    </Pressable>
  );
}
