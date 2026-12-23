import { useEffect } from 'react';
import { Stack, usePathname } from 'expo-router';

// The root layout: a native stack, and a log line for every path change.
export default function RootLayout() {
  const pathname = usePathname();
  useEffect(() => { console.log(`path: ${pathname}`); }, [pathname]);
  return <Stack />;
}
