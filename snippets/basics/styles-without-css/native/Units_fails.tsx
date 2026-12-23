import { Text, View } from 'react-native';

// Each line is a CSS habit. Which ones does React Native 0.89.1's type checker accept?
export function Card() {
  return (
    <View
      style={{
        padding: '16px',
        margin: '16px 24px',
        width: '50vw',
        height: '50%',
        borderRadius: '1rem',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)',
        transform: 'rotate(-3deg)',
      }}
    >
      <Text style={{ fontSize: '1.2rem', lineHeight: 1.5, fontWeight: 600 }}>Hello</Text>
    </View>
  );
}
