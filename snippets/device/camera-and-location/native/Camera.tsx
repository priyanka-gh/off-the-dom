import { useEffect, useRef, useState } from 'react';
import { Image, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

// Device run for "Camera and location". camera.sh answers the permission
// dialog. The preview is mounted before permission on purpose, to see what it does.
const t0 = Date.now();
const log = (s: string) => console.log(`[cam] ${String(Date.now() - t0).padStart(6)} ms  ${s}`);
const g = globalThis as Record<string, any>;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const kb = (base64?: string) => Math.round(((base64?.length ?? 0) * 3) / 4 / 1024);

export default function App() {
  const [permission, request] = useCameraPermissions();
  const camera = useRef<CameraView>(null);
  const ready = useRef(false);
  const started = useRef(false);
  const [mount, setMount] = useState(1);
  const [photo, setPhoto] = useState<string>();

  async function shoot(label: string, quality: number) {
    const start = Date.now();
    try {
      const p = await camera.current?.takePictureAsync({ quality, base64: true, shutterSound: false });
      log(`${label}: ${p ? `${p.width}x${p.height} ${p.format}, ${kb(p.base64)} KB, base64 string ${p.base64?.length} characters, ${p.uri.replace(/[0-9a-f-]{36}/, '<uuid>')}` : p} after ${Date.now() - start} ms`);
      return p;
    } catch (e) { log(`${label}: threw ${(e as Error).message} after ${Date.now() - start} ms`); }
  }

  useEffect(() => {
    if (!permission || started.current) return;
    started.current = true;
    (async () => {
      log(`navigator.mediaDevices ${typeof g.navigator?.mediaDevices}; permission ${permission.status}`);
      await wait(4000);
      log(`preview mounted without permission for 4 s: onCameraReady ${ready.current ? 'fired' : 'did not fire'}`);
      const answer = await request();
      log(`permission: ${answer.status}`);
      if (!answer.granted) return;
      await wait(4000);
      log(`same preview, 4 s after the grant: onCameraReady ${ready.current ? 'fired' : 'did not fire'}`);
      if (!ready.current) { log('mounting a new preview'); setMount((n) => n + 1); }
      for (let i = 0; i < 30 && !ready.current; i++) await wait(500);
      if (!ready.current) { log('still not ready after 15 s'); return; }
      await wait(1500);
      await shoot('takePictureAsync quality 1', 1);
      const p = await shoot('takePictureAsync quality 0.5', 0.5);
      setPhoto(p?.uri);
      log('done');
    })().catch((e) => log(`failed: ${e}`));
  }, [permission]);

  return (
    <View style={{ flex: 1, paddingTop: 60, gap: 12 }}>
      <CameraView key={mount} ref={camera} style={{ height: 380 }} facing="back"
        onCameraReady={() => { ready.current = true; log(`preview ${mount}: onCameraReady`); }}
        onMountError={(e) => log(`preview ${mount}: onMountError ${e.message}`)} />
      <Text style={{ paddingHorizontal: 16 }}>{photo ? 'The photo, in an Image:' : 'camera test'}</Text>
      {photo && <Image source={{ uri: photo }} style={{ height: 300 }} resizeMode="contain" />}
    </View>
  );
}
