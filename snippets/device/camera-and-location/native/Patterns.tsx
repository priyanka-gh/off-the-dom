// The patterns "Camera and location" recommends. Type-checked, not run as one app:
// the calls in it are the ones Where.tsx and Camera.tsx ran.
import { useEffect, useRef, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';

export function TakePhoto({ onPhoto }: { onPhoto: (uri: string) => void }) {
  const [permission, request] = useCameraPermissions();
  const camera = useRef<CameraView>(null);
  const [ready, setReady] = useState(false);

  if (!permission) return null; // still checking
  if (!permission.granted) return <Button title="Use the camera" onPress={request} />;

  async function shoot() {
    const photo = await camera.current?.takePictureAsync({ quality: 0.5 });
    if (photo) onPhoto(photo.uri);
  }
  return (
    <View style={{ flex: 1 }}>
      <CameraView ref={camera} style={{ flex: 1 }} onCameraReady={() => setReady(true)} />
      <Button title="Take photo" disabled={!ready} onPress={shoot} />
    </View>
  );
}

export function Tracker() {
  const [place, setPlace] = useState<Location.LocationObject>();
  useEffect(() => {
    let sub: Location.LocationSubscription | undefined;
    let gone = false;
    Location.watchPositionAsync({ accuracy: Location.Accuracy.High }, setPlace)
      .then((s) => { if (gone) s.remove(); else sub = s; })
      .catch(() => { /* no permission, or location is off */ });
    return () => { gone = true; sub?.remove(); };
  }, []);
  return <Text>{place ? place.coords.latitude : 'Finding you…'}</Text>;
}
