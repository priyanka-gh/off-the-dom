import { Text, View } from 'react-native';
import { usePathname } from 'expo-router';

export default function NotFound() {
  const pathname = usePathname();
  console.log(`not found: ${pathname}`);
  return <View style={{ padding: 20 }}><Text style={{ fontSize: 22 }}>Nothing at {pathname}</Text></View>;
}
