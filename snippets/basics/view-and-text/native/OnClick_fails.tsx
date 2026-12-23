import { View } from 'react-native';

// Expected to fail: a web habit, onClick on a plain container.
export function Clickable() {
  return <View onClick={() => console.log('clicked')} />;
}
