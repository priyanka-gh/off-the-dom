// The patterns "Safe areas" recommends. Type-checked, not run as one app.
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export function Reports({ rows }: { rows: string[] }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="light" />
      <View style={{ backgroundColor: '#1d2b53', paddingTop: insets.top }}>
        <Text style={{ color: '#fff' }}>Pothole reports</Text>
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom }}>
        {rows.map((r) => <Text key={r}>{r}</Text>)}
      </ScrollView>
    </View>
  );
}

export function Plain() {
  return <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}><Text>Settings</Text></SafeAreaView>;
}
