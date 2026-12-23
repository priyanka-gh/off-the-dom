import { useEffect } from 'react';
import { Text, View } from 'react-native';
import names from './sample-assets/names.json';

// Device run for "Where your JavaScript runs": what the engine is, which of the
// web's globals exist, and what running code from a string does.
const log = (s: string) => console.log(`[js] ${s}`);
const g = globalThis as Record<string, any>;
const attempt = (label: string, f: () => unknown) => { try { log(`${label}: ${String(f())}`); } catch (e) { log(`${label}: threw ${(e as Error).name}: ${(e as Error).message}`); } };

export default function App() {
  useEffect(() => {
    const missing = names.filter((n) => typeof g[n] === 'undefined');
    log(`missing: ${missing.join(', ')}`);
    log(`present: ${names.filter((n) => !missing.includes(n)).join(', ')}`);
    attempt('engine', () => JSON.stringify(g.HermesInternal?.getRuntimeProperties?.()));
    attempt('window === globalThis', () => g.window === globalThis);
    attempt('userAgent', () => g.navigator?.userAgent);
    attempt('eval("1 + 1")', () => (0, eval)('1 + 1'));
    attempt('new Function', () => new Function('return 2 + 2')());
    attempt('document.title', () => g.document.title);
    attempt('Intl currency', () => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(1234.5));
    attempt('Date', () => new Date(0).toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata', dateStyle: 'full' }));
    attempt('regex lookbehind', () => 'a1b2'.replace(/(?<=b)\d/, 'X'));
    log('done');
  }, []);
  return <View style={{ padding: 40, paddingTop: 100 }}><Text>engine test</Text></View>;
}
