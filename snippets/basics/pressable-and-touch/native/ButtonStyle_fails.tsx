import { Button } from 'react-native';

// The web habit: style the button like any element.
export function Save({ onSave }: { onSave: () => void }) {
  return <Button title="Save" onPress={onSave} style={{ borderRadius: 12, padding: 16 }} />;
}
