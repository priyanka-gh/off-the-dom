import { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';

// Expected to fail: the native driver cannot animate a layout property.
export default function App() {
  const w = useRef(new Animated.Value(60)).current;
  useEffect(() => {
    Animated.timing(w, { toValue: 300, duration: 2000, useNativeDriver: true }).start();
  }, [w]);
  return (
    <View style={{ flex: 1, paddingTop: 200 }}>
      <Animated.View style={{ width: w, height: 60, backgroundColor: '#a993ff', marginLeft: 20 }} />
    </View>
  );
}
