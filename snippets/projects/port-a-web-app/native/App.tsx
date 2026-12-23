import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { add, toggle, visible, type Report } from './sample-assets/reports';

function Potholes() {
  const insets = useSafeAreaInsets();
  const [reports, setReports] = useState<Report[] | null>(null); // null: not loaded yet
  const [street, setStreet] = useState('');
  const [onlyOpen, setOnlyOpen] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('reports').then((s) => { console.log(`[port] loaded ${s}`); setReports(JSON.parse(s ?? '[]')); });
  }, []);
  useEffect(() => { if (reports) AsyncStorage.setItem('reports', JSON.stringify(reports)); }, [reports]);
  if (!reports) return null;

  const submit = (text: string) => { setReports(add(reports, text)); setStreet(''); };
  return (
    <View style={[styles.page, { paddingTop: insets.top + 16 }]}>
      <Text role="heading" style={styles.title}>Potholes</Text>
      <View style={styles.form}>
        <TextInput style={styles.input} value={street} onChangeText={setStreet} placeholder="Street" onSubmitEditing={(e) => submit(e.nativeEvent.text)} returnKeyType="done" />
        <Pressable role="button" style={({ pressed }) => [styles.button, pressed && styles.pressed]} onPress={() => submit(street)}>
          <Text>Add</Text>
        </Pressable>
      </View>
      <View style={styles.filter}>
        <Switch accessibilityLabel="Only open" value={onlyOpen} onValueChange={setOnlyOpen} />
        <Text>Only open</Text>
      </View>
      <FlatList
        data={visible(reports, onlyOpen)}
        keyExtractor={(r) => String(r.id)}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: insets.bottom }}
        renderItem={({ item }) => (
          <Pressable style={({ pressed }) => [styles.row, pressed && styles.pressed]} onPress={() => setReports(toggle(reports, item.id))}>
            <Text style={[styles.street, item.fixed && styles.fixed]}>{item.street}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, paddingHorizontal: 16, backgroundColor: '#fff' },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 16 },
  form: { flexDirection: 'row', gap: 8 },
  input: { flex: 1, padding: 10, fontSize: 16, borderWidth: 1, borderColor: '#888' },
  button: { paddingHorizontal: 16, justifyContent: 'center', backgroundColor: '#ffa300', borderRadius: 6 },
  pressed: { opacity: 0.6 },
  filter: { flexDirection: 'row', alignItems: 'center', gap: 8, marginVertical: 16 },
  row: { paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  street: { fontSize: 16 },
  fixed: { textDecorationLine: 'line-through', color: '#888' },
});

export default function App() {
  return <SafeAreaProvider><Potholes /></SafeAreaProvider>;
}
