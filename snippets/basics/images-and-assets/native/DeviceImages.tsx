import { useEffect } from 'react';
import { Image, ScrollView, Text, View, type ImageStyle } from 'react-native';

// Device run for "Images and assets". The photo is served from the test
// machine by server/serve.py, reached through `adb reverse tcp:8090 tcp:8090`.
const PHOTO = 'http://localhost:8090/photo.png';
const MISSING = 'http://localhost:8090/missing.png';
const logo = require('./sample-assets/logo.png');
const svg = require('./sample-assets/logo.svg');

type L = { width: number; height: number };
const size = (l: L) => `${Math.round(l.width * 100) / 100} x ${Math.round(l.height * 100) / 100}`;

function Case({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={{ fontSize: 12 }}>{name}</Text>
      <View style={{ flexDirection: 'row' }}>{children}</View>
    </View>
  );
}

const fitBox: ImageStyle = { width: 110, height: 110, backgroundColor: '#e3ddcf', marginRight: 12 };

export default function App() {
  useEffect(() => {
    console.log('require(logo.png) returned:', typeof logo, logo);
    console.log('resolveAssetSource(logo):', JSON.stringify(Image.resolveAssetSource(logo)));
    console.log('resolveAssetSource(svg): ', JSON.stringify(Image.resolveAssetSource(svg)));
  }, []);

  const props = (name: string) => ({
    onLayout: (e: { nativeEvent: { layout: L } }) => console.log(`${name.padEnd(24)} layout ${size(e.nativeEvent.layout)}`),
    onLoad: (e: { nativeEvent: { source: L } }) => console.log(`${name.padEnd(24)} loaded, file is ${size(e.nativeEvent.source)}`),
    onError: (e: { nativeEvent: { error: unknown } }) => console.log(`${name.padEnd(24)} error: ${String(e.nativeEvent.error).slice(0, 120)}`),
  });

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingTop: 60 }}>
      <Case name="A require('logo.png'), no style">
        <Image source={logo} {...props('A local, no style')} />
      </Case>
      <Case name="B { uri }, no style">
        <Image source={{ uri: PHOTO }} {...props('B remote, no style')} />
      </Case>
      <Case name="C { uri }, width 150, height 100">
        <Image source={{ uri: PHOTO }} style={{ width: 150, height: 100 }} {...props('C remote, sized')} />
      </Case>
      <Case name="D require('logo.svg'), 100 x 100">
        <Image source={svg} style={{ width: 100, height: 100, backgroundColor: '#eee' }} {...props('D svg')} />
      </Case>
      <Case name="E missing file, 100 x 40">
        <Image source={{ uri: MISSING }} style={{ width: 100, height: 40, backgroundColor: '#eee' }} {...props('E missing')} />
      </Case>
      <Case name="F objectFit cover / contain / fill">
        <Image source={{ uri: PHOTO }} style={[fitBox, { objectFit: 'cover' }]} {...props('F cover')} />
        <Image source={{ uri: PHOTO }} style={[fitBox, { objectFit: 'contain' }]} {...props('F contain')} />
        <Image source={{ uri: PHOTO }} style={[fitBox, { objectFit: 'fill' }]} {...props('F fill')} />
      </Case>
    </ScrollView>
  );
}
