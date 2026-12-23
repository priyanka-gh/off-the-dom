# Writing chapters

How to write a chapter for this course. Read this, then read the two finished
chapters as the standard to match:

- `src/content/lessons/phone/two-threads.mdx`
- `src/content/lessons/basics/flexbox.mdx`

The component gallery at `/kit/` (`src/pages/kit.astro`) shows the figure components in use.

## The reader

A developer who writes working web React: components, hooks, state, CSS,
`fetch`. They have never shipped a mobile app and do not know what a UI thread,
a native view, a bundle or a provisioning profile is until a chapter tells
them. They are smart and busy.

Every React Native idea is introduced **from the web React the reader already
knows**: show the web version, show what the browser was quietly doing, then
show what React Native does instead and why. Never assume iOS or Android
development experience.

## Where things go

- One chapter = one file at `src/content/lessons/<part-id>/<chapter>.mdx`.
- The slug must already exist in `src/data/curriculum.ts`. Do not edit that
  file; the titles and order are fixed.
- Front matter, all three required:

  ```
  ---
  title: Exactly the title from curriculum.ts
  summary: One sentence saying what the reader will follow or find out.
  minutes: 14
  ---
  ```

- Every sample, script and output you publish is kept under
  `snippets/<part-id>/<chapter>/` (see "Accuracy" below).

## Shape of a chapter

- 1,500 to 2,400 words of prose, 12 to 18 minutes.
- 6 to 10 `##` sections. They are numbered automatically and listed in the
  side rail, so make each heading a short, plain statement of what the section
  is about. Sentence case. Do not number them yourself.
- Open with a concrete program or question, never with a definition.
- Second-to-last section is always `## Check yourself` with two `<Quiz>`
  blocks. Last section is always `## What to take with you`, 3 to 5 bullets.
- Refer forward and back by chapter title in plain words ("the chapter on
  flexbox"). Do not hard-code links to chapters; they may not exist yet.
- The site calls them "chapters", not lessons.

## Voice

- Plain, direct, second person. Short sentences. Explain one thing at a time.
- Define every technical term the first time it appears, in a few words.
- Sentence case everywhere. No emoji. No em-dash asides: use a full stop, a
  comma or parentheses.
- No hype ("blazingly fast", "powerful", "simply", "just"). No filler openers.
- Be honest about trade-offs. This is not a "native is better" site. Where the
  web's choice is the better one, say so.
- Do not invent numbers. A figure appears only if you measured it here or it
  is a documented fact (and then say where it is documented).

## Accuracy: the rule that is not negotiable

**Every sample must be run, and every error, log, measurement and screenshot
must be pasted from a real run.** Never write an error message, a layout
number or a screenshot description from memory.

What counts as a real run, by kind of claim:

- **What a phone shows or does** (a red screen, a dropped frame, keyboard
  behaviour): a run on an iOS simulator and an Android emulator, with the
  screenshots saved under `public/shots/<part-id>/<chapter>/` and shown with
  `<Device>`. Until a device run exists, use `<Device pending="...">`, which
  says so on the page, and `node scripts/check-mdx.mjs` lists every one.
- **Layout numbers**: React Native's own Yoga, compiled from
  `snippets/_verify/node_modules/react-native/ReactCommon/yoga` and
  configured as the renderer configures it (see
  `snippets/basics/flexbox/rn-yoga/`). Web numbers: Chrome, through
  `playwright-core` (see `snippets/basics/flexbox/measure.mjs`).
- **What React Native's source says** (defaults, types, error strings): quote
  it from `snippets/_verify/node_modules/react-native`, name the file, and
  say when you trimmed it.
- **What the docs say**: quote them and name the page
  (reactnative.dev/docs/...). If two pages disagree, say so.
- **Code samples**: every `.tsx` sample type-checks against React Native's
  own types with `tsc -p .` in its snippets folder. Samples that are *meant*
  to fail are kept too, named so that is obvious, and their real error is
  what the chapter shows.

Versions: source quotes and type checks use React Native 0.89.1 and React 19.3.1;
web runs use Chrome 159; device runs use Expo Go (Expo SDK 58.1.4, React Native
0.88.2), plus packages installed into `snippets/_device` with `npx expo install`
(`@shopify/flash-list` 2.3.3, mirrored in `_verify` for type checks). When a chapter quotes 0.89.1 source and shows a 0.88.2 run, check the
quoted code is the same in `snippets/_device/node_modules/react-native` and say so.

### Device runs

Android: an emulator named `otd` (Android 15, Pixel 7 profile) is installed under
`~/Library/Android/sdk`. Start it with
`~/Library/Android/sdk/emulator/emulator -avd otd -no-window -no-audio -no-boot-anim -gpu swiftshader_indirect`,
then run a sample with `sh snippets/_device/run.sh <path to .tsx>`. Tap with
`adb shell input tap`, find positions with `adb exec-out uiautomator dump /dev/tty`,
and take screenshots with `adb exec-out screencap -p`. Keep the shots, the Metro
log and a notes file under `snippets/<part-id>/<chapter>/runs/`.

- Stop Metro with `pkill -f "expo start --android"`. Never kill whatever holds
  port 8081: the emulator holds a connection there and dies with it.
- The emulator draws in software. Frame rates from it are not a phone's; only
  compare readings taken on it with each other, and always include a control run.
- A claim that something does *not* happen (a handler never fires) needs a
  control in the same run that shows the log path works.

- After a cold boot the emulator's Wi-Fi can come up late, and Expo Go then shows
  "Something went wrong". Check `adb shell ping <dev machine IP>` and rerun.
  Wrap long runs as `perl -e 'alarm 200; exec @ARGV' sh run.sh ...` (macOS has
  no `timeout`).
- Before any run whose numbers go in a chapter, check the screen. After hours of
  heavy runs the emulator showed "Process system isn't responding" and its
  measurements were useless; cold-restart it (`adb emu kill`, start again,
  `sh snippets/_device/wait-boot.sh`).
- Expo Go keeps downloaded images in a disk cache across runs. A run that
  counts requests needs URLs that are new each run (a token in the query).
- Stop a background script by its exact command line (`pkill -f "sh measure.sh"`)
  and check with `pgrep -fl` that nothing is left before starting another.
- `snippets/_device/app.json` sets `"scheme": "otd"` (added for the deep-links
  chapter). Expo Go 58.0.7 on the emulator reports `executionEnvironment: bare`,
  so expo-linking builds `otd://` URLs; links that Expo Go can open use
  `exp://<host>:8081/--/<path>`. Redact the host IP from any output.
- A loop started with `adb shell '...'` keeps running on the device after the
  host side is killed. Stop it on the device (`adb shell ps -A`, then `kill`).
  Android's `sh` does 32-bit arithmetic: never do maths on `date +%s%N`.
- A sample's images go in a `sample-assets` folder next to it; `run.sh` copies it.
- Screenshots and logs can contain the dev machine's LAN address or home path
  (red error screens do). Crop or redact them before anything goes in `public/`.

iOS: needs Xcode, which is not installed on the test machine. Use `ios="pending"`.
The computer the samples were run on is called **the test machine** (an Intel
Mac). Never write "this machine" or "here" for it: the reader is on their own
computer and phone. Say "on the test machine" for anything specific to it.

If something you expected turns out differently when you run it, the run
wins. Rewrite the prose to match what happened. If you cannot verify a claim,
cut it or say plainly that it is unverified.

## MDX rules that bite

- In prose, `{` and `<` start code. Keep them inside backticks or fences.
  Output and anything with braces goes in a fenced block.
- Component props that hold text with braces must be JS strings.
- Import components with relative paths:
  `import Says from '../../../components/Says.astro';`
- Leave a blank line between a component and following Markdown.
- Check your files before you finish:
  `node scripts/check-mdx.mjs src/content/lessons/<part-id>/*.mdx`

## Components

All in `src/components/`. Use them; do not restyle them. If a chapter needs a
figure none of them can draw, add a new component built on `src/lib/sketch.ts`,
`Ink.astro` and the colour variables in `src/styles/global.css`, in the same
hand-drawn style.

### Code fences

Plain fences are highlighted. A complete single-file React Native app can
offer an Expo Snack link by adding `run` after the language (`tsx run`).
Only for samples that you have run.

### `<Compare>`: the same thing on the web and in React Native

```
<Compare webSays="a row" nativeSays="a column">
<Fragment slot="web">
```css
...
```
</Fragment>
<Fragment slot="native">
```tsx
...
```
</Fragment>
</Compare>
```

### `<Verdict>`: what a tool really printed

```
<Verdict side="tool" command="node measure.mjs" outcome="output">
```text
...
```
</Verdict>
```

`side`: `web` (anything run in a browser) | `native` (React Native and its
tooling) | `tool` (anything else). `outcome`: `works` | `error` | `warning` | `output`.

### `<Says>`: the two voices

```
<Says who="tab">I set position absolute. Why is it inside the card?</Says>
<Says who="phone">Every view here is already position relative.</Says>
```

The tab voices the reader's web instinct or objection. The phone answers for
the platform and React Native: firm, friendly, never smug. One or two
exchanges per chapter, each line one or two sentences.

### `<Aside title="...">`: a sticky note

For caveats, reassurance and "this is true but incomplete". At most two per chapter.

### `<Layout>`: the same layout in Chrome and in React Native, to scale

Props: `frame` (`{ w, h, label? }`, the area things should fit in), `web` and
`native` (arrays of `{ label, x, y, w, h, look? }`, page coordinates, from a
real measurement), and optional `webNote`, `nativeNote`, `caption`.
`look`: `sun` (the box to look at) | `outline` (a container, no fill).

### `<Threads>`: step through the JavaScript and UI threads

Props: `frames` (how many frame slots to draw), optional `code` (lines, the
current one highlighted per step), and `steps`. Each step has `say` (HTML),
optional `line`, `js` and `ui` (blocks `{ from, to, label, look? }` in frame
units, `look`: `sun` | `warn`), optional `dropped` (0-based frame slots with
nothing new on screen), `hands` (`{ from: 'js' | 'ui', at, arrive?, label? }`,
an arrow between the threads) and `scribble`. Three to five steps. It is a
schematic: say so in the prose, and never imply the blocks are measured durations.

### `<Flow>`: stages joined by arrows

`stages`: `{ title, note?, code?, tone? }`, tone `web` | `native` | `js` | `ui` |
`sun` | `plain`. Three to five stages.

### `<Device>`: real screenshots, iOS and Android

`ios` and `android` are paths under `/shots/...`, from a real simulator or
emulator run. `pending="..."` instead, until that run exists.

### `<Snack>`: a broken sample the reader fixes

`code` (the whole `App.js`) and `task` (HTML). The Snack must break exactly the
way the chapter says it does: run it before publishing.

### `<Quiz>`

Three options, exactly one `correct`. Every `why` teaches something. Questions
test understanding of the mechanism, not recall of a term.

## Colour

Colour has fixed meanings: violet is web React, tangerine is React Native,
yellow marks the one thing to look at, sky is the JavaScript thread, mint is
the UI thread, red is a problem (an error, a dropped frame). Do not use these
for anything else.

## Finishing a chapter

1. Every sample run (or type-checked, or failing as shown), sources saved under `snippets/`.
2. Every output, number and screenshot pasted from a real run.
3. `node scripts/check-mdx.mjs` passes for the file, and any pending device figure is deliberate.
4. Front matter title matches `curriculum.ts` exactly.

- uiautomator dump fails on a screen that never goes idle (a ticking clock, a running animation). Tap by position instead, and have the app log each tap so the script can confirm it landed.
- PerformanceObserver callbacks may not run while the JS thread is saturated; read pending entries with `takeRecords()` before reporting.
- Expo SDK 58 replaces global fetch with expo/fetch; `EXPO_PUBLIC_USE_RN_FETCH=1 sh run.sh …` restores React Native's polyfill (it worked without clearing Metro's cache).
- When a test takes the network down, read logs with `adb logcat -d -s ReactNativeJS:V` (the Metro connection drops). Emulator reaches the Mac's 127.0.0.1 as 10.0.2.2, which keeps the LAN IP out of logs.
- A Chrome page on a made-up host (page.route) had every request to 127.0.0.1 fail, even no-cors ones; serving the page from a real local port fixed it.
- Permission resets: `pm reset-permissions -p host.exp.exponent` (pm cannot clear the ONE_TIME flag). Expo keeps its own asked/blocked record (expo.modules.permissions.asked), which survives a reset, so the first check afterwards is not "undetermined".

- A `pm grant` on a permission still flagged ONE_TIME is taken back when `run.sh` force-stops Expo Go. Answer the dialog instead (`snippets/device/camera-and-location/lib.sh`).
- An unanswered system dialog (Google's "turn on device location", for example) survives a force-stop and keeps the next app from opening. If a run never bundles, look at the screen first.
- If playwright-core asks for a newer browser, set `CHROME_PATH` to the installed Chrome for Testing 159 rather than changing the version the chapters quote.
- Changing an emulator overlay (`cmd overlay enable ...`) restarts the app, so set the phone's shape before launching. The first time it was done, the status bar went from 28.2 to 51.8 dp (the `pixel_7` overlay's camera cutout took effect) and stayed there with the overlays back as they were. Screenshots from before the safe-areas chapter have the shorter bar.
- `measureInWindow` counts from below the status bar on Android; use `measure` (its `pageY`) for a position on the screen.
- In a release build, an uncaught JavaScript error can take up to about 12 seconds to end the process, or can leave an empty screen with the process alive. Wait at least 14 seconds, and look at the screen, before saying that an app survived.
- Run only one device script at a time. Two at once share the emulator and spoil each other's results.
- `expo prebuild` wrote `android/` again and dropped a hand edit even without `--clean`.
