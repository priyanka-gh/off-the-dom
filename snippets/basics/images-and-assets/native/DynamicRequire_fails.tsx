import { useState } from 'react';
import { Image } from 'react-native';

// The web habit: build the file name at runtime, here from state.
export default function App() {
  const [theme] = useState('logo');
  return <Image source={require('./sample-assets/' + theme + '.png')} style={{ marginTop: 80 }} />;
}
