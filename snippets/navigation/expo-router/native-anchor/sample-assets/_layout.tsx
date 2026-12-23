import { useEffect } from 'react';
import { Stack, usePathname } from 'expo-router';

// The root layout: a native stack, and a log line for every path change.
// unstable_settings puts index under any screen opened first, e.g. by a link.
export const unstable_settings = { anchor: 'index' };

export default function RootLayout() {
  const pathname = usePathname();
  useEffect(() => { console.log(`path: ${pathname}`); }, [pathname]);
  return <Stack />;
}
