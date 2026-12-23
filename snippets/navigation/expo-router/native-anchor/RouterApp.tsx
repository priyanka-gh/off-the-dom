/// <reference types="expo/types" />
import { ExpoRoot } from 'expo-router';

// Device run for "Expo Router": the route files are in ./sample-assets, which
// run.sh copies next to App.tsx. expo-router/entry does the same with ./app.
export default function App() {
  const ctx = require.context('./sample-assets');
  return <ExpoRoot context={ctx} />;
}
