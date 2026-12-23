import { Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function User() {
  const { name } = useLocalSearchParams<{ name: string }>();
  console.log(`User screen for ${JSON.stringify(name)}`);
  return <View style={{ padding: 20 }}><Text style={{ fontSize: 22 }}>User {name}</Text></View>;
}
