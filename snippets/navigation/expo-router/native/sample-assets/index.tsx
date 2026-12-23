import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Link, router } from 'expo-router';

export default function Home() {
  useEffect(() => { console.log('Home mounted'); return () => console.log('Home unmounted'); }, []);
  const style = { backgroundColor: '#a993ff', padding: 14, borderRadius: 10, marginTop: 12, fontSize: 18 } as const;
  return (
    <View style={{ padding: 20 }}>
      <Link href="/post/42" accessibilityLabel="link post 42" style={style}>Link to /post/42</Link>
      <Link href={{ pathname: '/user/[name]', params: { name: 'ada lovelace' } }} accessibilityLabel="link user" style={style}>Link to a user</Link>
      <Pressable accessibilityLabel="push nowhere" onPress={() => router.push('/nowhere')}>
        <Text style={style}>router.push('/nowhere')</Text>
      </Pressable>
    </View>
  );
}
