import { useEffect, useRef } from 'react';
import { Image, ScrollView, Switch, Text, TextInput, View } from 'react-native';

// Device run for "Native views, not the DOM": one card, with a wrapper that only
// does layout and one that Android must keep. tree.sh prints Android's own list
// of the views on screen. nativeID values show up there when a view exists.
const log = (s: string) => console.log(`[tree] ${s}`);

export default function App() {
  const wrapper = useRef<React.ComponentRef<typeof View>>(null);
  useEffect(() => { log(`wrapper as React sees it: ${wrapper.current?.nodeName}, ${wrapper.current?.childNodes.length} children`); log('ready'); }, []);
  return (
    <ScrollView testID="page" contentContainerStyle={{ paddingTop: 80, padding: 20 }}>
      <View testID="card" style={{ backgroundColor: '#ffe8c7', borderRadius: 12, padding: 16 }}>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 1 }}>
            <View ref={wrapper} style={{ paddingBottom: 8 }}>
              <Text testID="title" style={{ fontSize: 22 }}>Pothole on <Text style={{ fontWeight: 'bold' }}>Mill Road</Text></Text>
              <Text testID="when">Reported today</Text>
            </View>
          </View>
        </View>
        <View testID="kept" collapsable={false}><Text>Urgent</Text></View>
        <Switch testID="switch" value />
        <TextInput testID="note" placeholder="Add a note" />
        <Image testID="photo" source={require('./sample-assets/photo.png')} style={{ width: 60, height: 60 }} />
      </View>
    </ScrollView>
  );
}
