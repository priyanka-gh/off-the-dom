import { Pressable, Text } from 'react-native';

export function Button() {
  return (
    <Pressable
      onPress={() => {}}
      onLongPress={() => {}}
      hitSlop={12}
      style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
    >
      <Text>Save</Text>
    </Pressable>
  );
}
