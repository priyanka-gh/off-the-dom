import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import NetInfo from '@react-native-community/netinfo';

// Device run for "fetch, offline and flaky networks". network.sh starts
// server.mjs, launches this, switches airplane mode on, taps "offline test",
// and switches it off again. Logs are read from logcat, which works offline.
const BASE = 'http://10.0.2.2:8090';
const t0 = Date.now();
const log = (s: string) => console.log(`[net] ${String(Date.now() - t0).padStart(6)} ms  ${s}`);
const g = globalThis as Record<string, any>;
const err = (e: unknown) => `${(e as Error).name}: ${(e as Error).message}`;

async function timed(label: string, run: () => Promise<string>) {
  const start = Date.now();
  try { log(`${label}: ${await run()} (${Date.now() - start} ms)`); }
  catch (e) { log(`${label}: threw ${err(e)} (${Date.now() - start} ms)`); }
}

async function online() {
  log(`globals: fetch ${typeof fetch}, XMLHttpRequest ${typeof XMLHttpRequest}, AbortController ${typeof AbortController}, AbortSignal.timeout ${typeof AbortSignal.timeout}, WebSocket ${typeof WebSocket}, navigator.onLine ${g.navigator?.onLine}, window.addEventListener ${typeof g.addEventListener}`);
  await timed('relative URL /hello', async () => `status ${(await fetch('/hello')).status}`);
  await timed('no CORS headers', async () => { const r = await fetch(`${BASE}/hello`); return `status ${r.status}, body ${await r.text()}`; });
  await timed('server error 500', async () => { const r = await fetch(`${BASE}/500`); return `resolved, ok ${r.ok}, status ${r.status}`; });
  await fetch(`${BASE}/setcookie`);
  await timed('cookie on next request', async () => (await fetch(`${BASE}/echo-cookie`)).text());
  await timed('cookie with credentials omit', async () => (await fetch(`${BASE}/echo-cookie`, { credentials: 'omit' })).text());
  await timed('slow with AbortSignal.timeout(2000)', async () => (await fetch(`${BASE}/slow?ms=10000`, { signal: AbortSignal.timeout(2000) })).text());
  const c = new AbortController(); setTimeout(() => c.abort(), 2000);
  await timed('slow with AbortController, abort after 2 s', async () => (await fetch(`${BASE}/slow?ms=10000`, { signal: c.signal })).text());
  await timed('slow 30 s, no timeout', async () => (await fetch(`${BASE}/slow?ms=30000`)).text());
  log('online tests done');
}

async function offline() {
  const s = await NetInfo.fetch();
  log(`offline test: NetInfo.fetch() isConnected ${s.isConnected}, isInternetReachable ${s.isInternetReachable}, type ${s.type}; navigator.onLine ${g.navigator?.onLine}`);
  await timed('offline fetch', async () => `status ${(await fetch(`${BASE}/hello`)).status}`);
  await timed('offline fetch to a public host', async () => `status ${(await fetch('https://example.com/')).status}`);
  log('offline tests done');
}

export default function App() {
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((s) => log(`NetInfo event: isConnected ${s.isConnected}, isInternetReachable ${s.isInternetReachable}, type ${s.type}`));
    online();
    return unsubscribe;
  }, []);
  return (
    <View style={{ padding: 40, paddingTop: 120 }}>
      <Pressable accessibilityLabel="offline test" onPress={offline} style={{ backgroundColor: '#a993ff', padding: 24 }}><Text>offline test</Text></Pressable>
    </View>
  );
}
