import { useEffect } from 'react';
import { Text, View } from 'react-native';
import { Link, useLocalSearchParams } from 'expo-router';

export default function Post() {
  const params = useLocalSearchParams<{ id: string }>();
  useEffect(() => { console.log(`Post mounted with params ${JSON.stringify(params)} (id is a ${typeof params.id})`); }, [params]);
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Post {params.id}</Text>
      <Link href="/post/43" accessibilityLabel="link post 43" style={{ marginTop: 16, fontSize: 18, color: '#5b3fd6' }}>Next post</Link>
    </View>
  );
}
