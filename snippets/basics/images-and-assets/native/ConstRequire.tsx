import { Image } from 'react-native';

// The same path built from a constant. Metro can work this one out at build time.
export default function App() {
  const theme = 'logo';
  return <Image source={require('./sample-assets/' + theme + '.png')} style={{ marginTop: 80 }} />;
}
