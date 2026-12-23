// The whole course outline. A chapter becomes a link once an .mdx file exists at
// src/content/lessons/<slug>.mdx; until then it is listed as not yet written.

export const site = {
  // Working title. Change it here and it changes everywhere.
  name: 'Off the DOM',
  tagline: 'React Native for React developers, from the browser down',
  description:
    'A free course for React developers. First what a phone does that a browser never did, then React Native in depth, always starting from the React you already know.',
};

export interface LessonRef {
  slug: string;
  title: string;
}

export interface Part {
  id: string;
  title: string;
  about: string;
  lessons: LessonRef[];
}

export const parts: Part[] = [
  {
    id: 'phone',
    title: 'What the phone does',
    about:
      'Hardly any React Native yet. What a native app is, where your JavaScript runs, and what the browser has been doing for you without saying.',
    lessons: [
      { slug: 'phone/what-a-native-app-is', title: 'What a native app actually is' },
      { slug: 'phone/native-views-not-the-dom', title: 'Native views, not the DOM' },
      { slug: 'phone/where-your-javascript-runs', title: 'Where your JavaScript runs' },
      { slug: 'phone/two-threads', title: 'One thread for your code, one for the screen' },
      { slug: 'phone/what-the-browser-did-for-you', title: 'What the browser was doing for you' },
      { slug: 'phone/expo-metro-and-the-toolchain', title: 'Expo, Metro and the toolchain' },
    ],
  },
  {
    id: 'basics',
    title: 'React Native basics, mapped from React',
    about: 'The components and the styling model, each one introduced from the web React you already write.',
    lessons: [
      { slug: 'basics/view-and-text', title: 'View, Text and no DOM' },
      { slug: 'basics/styles-without-css', title: 'Styles without CSS' },
      { slug: 'basics/flexbox', title: 'Flexbox, the only layout there is' },
      { slug: 'basics/images-and-assets', title: 'Images and assets' },
      { slug: 'basics/pressable-and-touch', title: 'Pressable, touch and no hover' },
      { slug: 'basics/text-input-and-keyboard', title: 'Text input and the keyboard' },
      { slug: 'basics/scrolling', title: 'Scrolling is something you ask for' },
    ],
  },
  {
    id: 'lists',
    title: 'Lists and rendering',
    about: 'Where a habit that is fine on the web, mapping over an array, becomes the slowest screen in the app.',
    lessons: [
      { slug: 'lists/why-map-breaks', title: 'Why .map() breaks on a phone' },
      { slug: 'lists/flatlist', title: 'FlatList and virtualization' },
      { slug: 'lists/flashlist', title: 'FlashList and recycling' },
      { slug: 'lists/re-renders-cost-more', title: 'Why re-renders cost more on a phone' },
      { slug: 'lists/images-in-lists', title: 'Images in long lists' },
    ],
  },
  {
    id: 'navigation',
    title: 'Navigation',
    about: 'No address bar, no history API. Screens stack up, tabs keep their state, and Android has a back button.',
    lessons: [
      { slug: 'navigation/screens-not-urls', title: 'Screens, not URLs' },
      { slug: 'navigation/stacks-and-tabs', title: 'Stacks and tabs' },
      { slug: 'navigation/back-button', title: 'The Android back button' },
      { slug: 'navigation/deep-links', title: 'Deep links' },
      { slug: 'navigation/expo-router', title: 'Expo Router: file-based routing again' },
    ],
  },
  {
    id: 'motion',
    title: 'Threads and motion',
    about: 'Why an animation that is smooth in Chrome stutters on a phone, and how to move work off the JavaScript thread.',
    lessons: [
      { slug: 'motion/why-animations-stutter', title: 'Why animations stutter' },
      { slug: 'motion/reanimated', title: 'Reanimated and worklets' },
      { slug: 'motion/gestures', title: 'Gestures' },
      { slug: 'motion/new-architecture', title: 'The New Architecture: JSI, Fabric and TurboModules' },
      { slug: 'motion/profiling', title: 'Profiling a slow screen' },
    ],
  },
  {
    id: 'device',
    title: 'The device',
    about: 'Storage, the network, permissions, the notch: everything the browser sandbox used to handle for you.',
    lessons: [
      { slug: 'device/storage', title: 'Storage without localStorage' },
      { slug: 'device/network', title: 'fetch, offline and flaky networks' },
      { slug: 'device/permissions', title: 'Permissions' },
      { slug: 'device/camera-and-location', title: 'Camera and location' },
      { slug: 'device/safe-areas', title: 'Safe areas, notches and the status bar' },
      { slug: 'device/platform-differences', title: 'iOS and Android differences' },
    ],
  },
  {
    id: 'shipping',
    title: 'Native code and shipping',
    about: 'When npm install is not enough, and why deploying means a build, a review and a wait.',
    lessons: [
      { slug: 'shipping/native-modules', title: 'Native modules' },
      { slug: 'shipping/expo-or-bare', title: 'Expo or bare React Native' },
      { slug: 'shipping/builds-and-signing', title: 'Builds, signing and EAS' },
      { slug: 'shipping/store-review', title: 'App store review' },
      { slug: 'shipping/ota-updates', title: 'Over-the-air updates' },
      { slug: 'shipping/native-crashes', title: 'Debugging native crashes' },
    ],
  },
  {
    id: 'projects',
    title: 'Projects',
    about: 'A small web React app, ported to React Native step by step, and the reference you keep afterwards.',
    lessons: [
      { slug: 'projects/port-a-web-app', title: 'Porting a web app' },
      { slug: 'projects/when-to-pick-which', title: 'React Native, the web or a PWA?' },
      { slug: 'projects/cheat-sheet', title: 'React to React Native cheat sheet' },
    ],
  },
];

export const allLessons = parts.flatMap((part, partIndex) =>
  part.lessons.map((lesson) => ({ ...lesson, part, partIndex }))
);

export function findLesson(slug: string) {
  return allLessons.find((l) => l.slug === slug);
}
