# Off the DOM

Free articles on what surprises React developers in React Native, starting from
what the browser was doing for them. Not a step-by-step guide to building an app. Static site built with Astro; chapters are MDX.

## Run it

```
npm install
npm run dev        # local preview with live reload
npm run build      # static site into dist/
```

Needs Node 22.12 or newer.

To re-run the samples:

```
cd snippets/_verify && npm install        # React Native 0.89.1, Yoga, playwright-core, TypeScript
node ../basics/flexbox/measure.mjs        # Chrome vs Yoga (set CHROME_PATH if no Chromium is found)
sh ../basics/flexbox/rn-yoga/build.sh     # compile React Native's own Yoga (needs clang++)
cd ../basics/flexbox/rn-yoga && node to-lines.mjs | ./rn-yoga
```

Device screenshots need an iOS simulator (Xcode) and an Android emulator.

The shipping chapters share one app, `snippets/shipping/app`. To build it, put a
JDK 17 in `snippets/_tools/jdk` and then:

```
cd snippets/shipping/app && npm install && npx expo prebuild --platform android
sh ../build.sh                            # release APK; about 16 minutes the first time
```

## Where things are

- `src/data/curriculum.ts`: the course outline, and the site name and tagline.
- `src/content/lessons/<part>/<chapter>.mdx`: the chapters.
- `src/components/`: the figure and layout components chapters use.
- `src/lib/sketch.ts`: the hand-drawn shapes, generated at build time.
- `snippets/<part>/<chapter>/`: the source of every sample and measurement, with its real output.
- `AUTHORING.md`: how to write a chapter, including every component.
- `/kit/`: a gallery page of the figure components.

Before deploying, set the real domain in `astro.config.mjs` (`site`).
