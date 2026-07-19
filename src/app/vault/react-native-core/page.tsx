import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'React Native Core — DevLearnVault',
  description:
    'React Native for React developers: the New Architecture, core components, styling with Flexbox, navigation, lists, animations, and the modern library stack.',
}

export default function ReactNativeCorePage() {
  return (
    <>
      <p className="text-xs uppercase tracking-[0.2em] text-white/40">
        App Dev · Framework · Est. reading time ~35 min
      </p>
      <h1>React Native Core</h1>
      <p className="text-white/60">
        You know React — this page is the delta. What changes, what stays
        the same, how React Native actually talks to iOS and Android, and
        the modern library choices that have become de-facto standard.
      </p>

      <hr />

      <h2>1. What stays the same, what changes</h2>
      <p>
        <strong>Unchanged from web React:</strong> components, props,
        hooks, state, context, effects, the reconciliation model,
        TypeScript. Your mental model of &ldquo;UI is a function of
        state&rdquo; transfers 1:1.
      </p>
      <p><strong>Changed:</strong></p>
      <ul>
        <li>
          No DOM, no HTML tags. You compose <em>native primitives</em>:{' '}
          <code>&lt;View&gt;</code> instead of <code>&lt;div&gt;</code>,{' '}
          <code>&lt;Text&gt;</code> instead of <code>&lt;p&gt;</code>/
          <code>&lt;span&gt;</code>.
        </li>
        <li>
          No CSS files or cascade. Styles are JavaScript objects; a
          subset of CSS properties, Flexbox-only layout.
        </li>
        <li>
          Text must live inside <code>&lt;Text&gt;</code>. A raw string
          inside a <code>&lt;View&gt;</code> is a crash, not a warning.
        </li>
        <li>
          Scrolling, gestures, and navigation are explicit — nothing
          scrolls unless you put it in a scrollable container.
        </li>
        <li>
          There&rsquo;s a native layer: permissions, device APIs, build
          tooling. With Expo you mostly consume it through pre-built
          modules.
        </li>
      </ul>

      <h2>2. How it works under the hood</h2>
      <p>
        React Native runs your JavaScript in a JS engine —{' '}
        <strong>Hermes</strong>, Meta&rsquo;s engine optimized for mobile
        (fast startup via bytecode precompilation, low memory). Your React
        code produces a tree of instructions, and the framework renders{' '}
        <em>actual platform views</em> — a <code>UIView</code> on iOS, an{' '}
        <code>android.view.View</code> on Android. It is not a WebView.
      </p>
      <p>
        Since v0.76 (late 2024), the <strong>New Architecture</strong> is
        the default. Vocabulary you&rsquo;ll meet in docs and errors:
      </p>
      <ul>
        <li>
          <strong>JSI (JavaScript Interface)</strong> — direct, synchronous
          C++ bindings between JS and native. Replaced the old
          asynchronous, JSON-serializing &ldquo;bridge&rdquo; (the
          bottleneck behind old RN&rsquo;s reputation for jank).
        </li>
        <li>
          <strong>Fabric</strong> — the renderer. Supports synchronous
          layout measurement and concurrent React features (Suspense,
          transitions).
        </li>
        <li>
          <strong>TurboModules</strong> — lazily-loaded native modules
          bound through JSI.
        </li>
        <li>
          <strong>Codegen</strong> — generates type-safe native bindings
          from TypeScript specs.
        </li>
      </ul>
      <p>
        Practical takeaway: you rarely touch any of this directly, but
        library READMEs will say &ldquo;requires New Architecture&rdquo; —
        that&rsquo;s what they mean. The main performance rule survives
        the rewrite: <strong>keep heavy work off the JS thread during
        interactions</strong>, because your app logic still runs
        single-threaded JS.
      </p>

      <hr />

      <h2>3. Core components — the vocabulary</h2>
      <pre><code>{`Web                     React Native
---                     ------------
<div>                   <View>
<p>, <span>             <Text>
<img>                   <Image>  (prefer expo-image)
<input>                 <TextInput>
<button>, clickables    <Pressable>
overflow: scroll        <ScrollView>
long lists              <FlatList> / FlashList
a href                  <Link> (Expo Router)`}</code></pre>
      <ul>
        <li>
          <strong><code>View</code></strong> — the universal container.
          Layout, styling, touch handling.
        </li>
        <li>
          <strong><code>Text</code></strong> — all text. Nests (nested
          spans inherit styles), supports <code>numberOfLines</code>,
          <code>onPress</code>.
        </li>
        <li>
          <strong><code>Pressable</code></strong> — the modern touchable.
          Gives you pressed state for styling:{' '}
          <code>{`style={({pressed}) => [...]}`}</code>. (Older code uses{' '}
          <code>TouchableOpacity</code> — fine, but Pressable is the
          standard now.)
        </li>
        <li>
          <strong><code>TextInput</code></strong> — controlled or
          uncontrolled. Pair with{' '}
          <code>KeyboardAvoidingView</code> or a library like{' '}
          <code>react-native-keyboard-controller</code> — keyboard
          management is a rite of passage.
        </li>
        <li>
          <strong><code>ScrollView</code></strong> — renders{' '}
          <em>all</em> children immediately. Only for short, bounded
          content (a settings screen). Never for data lists.
        </li>
        <li>
          <strong><code>FlatList</code> / <code>FlashList</code></strong>{' '}
          — virtualized lists that only render what&rsquo;s visible.
          Shopify&rsquo;s FlashList is the community favorite for long
          feeds. Learn the props: <code>data</code>,{' '}
          <code>renderItem</code>, <code>keyExtractor</code>,{' '}
          <code>onEndReached</code> (infinite scroll),{' '}
          <code>refreshControl</code> (pull-to-refresh).
        </li>
      </ul>

      <h3>A complete tiny screen</h3>
      <pre><code>{`import { useState } from 'react'
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from 'react-native'

export default function TodoScreen() {
  const [items, setItems] = useState<string[]>([])
  const [draft, setDraft] = useState('')

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={draft}
        onChangeText={setDraft}
        placeholder="Add a task…"
        onSubmitEditing={() => {
          if (!draft.trim()) return
          setItems((prev) => [draft.trim(), ...prev])
          setDraft('')
        }}
      />
      <FlatList
        data={items}
        keyExtractor={(item, i) => item + i}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.row, pressed && { opacity: 0.6 }]}
            onPress={() => setItems((prev) => prev.filter((x) => x !== item))}
          >
            <Text style={styles.rowText}>{item}</Text>
          </Pressable>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
  row: { paddingVertical: 12, borderBottomWidth: 1, borderColor: '#eee' },
  rowText: { fontSize: 16 },
})`}</code></pre>

      <hr />

      <h2>4. Styling and layout</h2>
      <ul>
        <li>
          <strong>Everything is Flexbox</strong>, with one critical
          difference from web: <code>flexDirection</code> defaults to{' '}
          <code>column</code>, not <code>row</code>.
        </li>
        <li>
          <strong>Units are density-independent points</strong> — no px,
          em, rem. <code>fontSize: 16</code> just works across screen
          densities.
        </li>
        <li>
          <strong><code>flex: 1</code></strong> = &ldquo;fill available
          space&rdquo;. The root of nearly every screen is{' '}
          <code>{`{ flex: 1 }`}</code>.
        </li>
        <li>
          <strong><code>gap</code>, <code>rowGap</code>,{' '}
          <code>columnGap</code></strong> are supported — stop spacing
          with margins on children.
        </li>
        <li>
          <strong>Safe areas</strong> — notches and home indicators eat
          into the screen. Use <code>react-native-safe-area-context</code>{' '}
          (<code>SafeAreaView</code> or the <code>useSafeAreaInsets</code>{' '}
          hook). Expo Router integrates it.
        </li>
        <li>
          <strong>Platform divergence</strong> —{' '}
          <code>Platform.select({`{ ios: …, android: … }`})</code> for
          one-offs; <code>Component.ios.tsx</code> /{' '}
          <code>Component.android.tsx</code> file suffixes for bigger
          splits.
        </li>
        <li>
          <strong>NativeWind</strong> — Tailwind classes for React Native
          (<code>className=&quot;flex-1 p-4&quot;</code>). If you love
          Tailwind on web, this is the most popular way to bring it
          along. Plain <code>StyleSheet</code> is also completely fine —
          don&rsquo;t let styling-library choice block you.
        </li>
      </ul>

      <hr />

      <h2>5. Navigation</h2>
      <p>
        The web gives you URLs and history for free; in RN navigation is a
        library. The two options share a foundation:
      </p>
      <ul>
        <li>
          <strong>React Navigation</strong> — the underlying standard.
          You define stacks/tabs imperatively in code.
        </li>
        <li>
          <strong>Expo Router</strong> — file-based routing on top of
          React Navigation, exactly like Next.js App Router:{' '}
          <code>app/index.tsx</code> is <code>/</code>,{' '}
          <code>app/settings.tsx</code> is <code>/settings</code>,{' '}
          <code>app/post/[id].tsx</code> is dynamic.{' '}
          <strong>Use this</strong> — you get typed routes, deep links,
          and web support nearly free, and your Next.js instincts apply
          directly.
        </li>
      </ul>
      <p>The three navigation containers to understand:</p>
      <ul>
        <li>
          <strong>Stack</strong> — screens push on top of each other with
          platform-correct transitions and swipe-back. Your default.
        </li>
        <li>
          <strong>Tabs</strong> — bottom tab bar, each tab holding its own
          stack. The skeleton of 90% of apps.
        </li>
        <li>
          <strong>Modal</strong> — slides over everything for focused
          tasks (compose, paywall, filters).
        </li>
      </ul>
      <pre><code>{`app/
  _layout.tsx        ← root Stack (like Next's root layout)
  (tabs)/
    _layout.tsx      ← Tabs navigator
    index.tsx        ← Home tab
    profile.tsx      ← Profile tab
  post/[id].tsx      ← pushed detail screen
  paywall.tsx        ← presented as modal via Stack options`}</code></pre>

      <hr />

      <h2>6. Animations &amp; gestures</h2>
      <ul>
        <li>
          <strong>Reanimated</strong> — the standard. Animations run as
          &ldquo;worklets&rdquo; on the UI thread, so they stay at 60fps
          even when the JS thread is busy. Core API:{' '}
          <code>useSharedValue</code>, <code>useAnimatedStyle</code>,{' '}
          <code>withTiming</code>/<code>withSpring</code>. Also gives you{' '}
          <code>entering</code>/<code>exiting</code> layout animations
          (<code>FadeIn</code>, <code>SlideInDown</code>) that cover most
          everyday needs in one prop.
        </li>
        <li>
          <strong>Gesture Handler</strong> — pan, pinch, long-press,
          swipe. Composes with Reanimated for drag-to-dismiss,
          swipe-to-delete, bottom sheets.
        </li>
        <li>
          <strong>Off-the-shelf beats hand-rolled</strong> —{' '}
          <code>@gorhom/bottom-sheet</code> for sheets, <code>Moti</code>{' '}
          for declarative one-liners, <code>Lottie</code> for
          designer-made vector animations.
        </li>
      </ul>

      <hr />

      <h2>7. The modern stack, one table</h2>
      <p>
        For each problem there&rsquo;s a boring, dominant answer in 2026.
        Take the defaults and spend your novelty budget on your product:
      </p>
      <pre><code>{`Problem              Default choice
-------              --------------
Toolchain            Expo
Routing              Expo Router
Server state         TanStack Query
Client state         Zustand (or just useState/context)
Forms                react-hook-form + zod
Styling              StyleSheet or NativeWind
Lists                FlashList
Images               expo-image
Animations           Reanimated (+ Gesture Handler)
Key-value storage    react-native-mmkv
Secure storage       expo-secure-store
Local database       expo-sqlite (+ Drizzle ORM)
Payments             RevenueCat
Testing              Jest + RN Testing Library; Maestro for E2E`}</code></pre>

      <hr />

      <h2>8. Debugging &amp; common gotchas</h2>
      <ul>
        <li>
          <strong>React Native DevTools</strong> (shipped with modern RN)
          — element inspector, console, profiler, breakpoints. Open with{' '}
          <code>j</code> in the Expo CLI.
        </li>
        <li>
          <strong>&ldquo;Text strings must be rendered within a
          &lt;Text&gt; component&rdquo;</strong> — you rendered a bare
          string (often a stray <code>{`{condition && 'x'}`}</code>)
          inside a View.
        </li>
        <li>
          <strong>Images need explicit dimensions</strong> — remote images
          don&rsquo;t size themselves like on the web.
        </li>
        <li>
          <strong>Everything overlaps at the top of the screen</strong> —
          you forgot safe area insets.
        </li>
        <li>
          <strong>Slow list = missing virtualization or unstable
          renderItem</strong> — memoize item components, stable{' '}
          <code>keyExtractor</code>, avoid inline lambdas allocating per
          render in hot lists.
        </li>
        <li>
          <strong>It works on iOS but not Android (or vice versa)</strong>{' '}
          — shadows, elevation, text alignment, and keyboard behavior are
          the usual suspects. Always run both platforms before calling a
          feature done.
        </li>
      </ul>

      <hr />

      <h2>Sources &amp; further reading</h2>
      <ul>
        <li>
          <a
            href="https://reactnative.dev/docs/components-and-apis"
            target="_blank"
            rel="noreferrer"
          >
            React Native — Core Components and APIs
          </a>
        </li>
        <li>
          <a
            href="https://reactnative.dev/architecture/overview"
            target="_blank"
            rel="noreferrer"
          >
            React Native — Architecture (Fabric, TurboModules, JSI)
          </a>
        </li>
        <li>
          <a
            href="https://docs.expo.dev/router/introduction/"
            target="_blank"
            rel="noreferrer"
          >
            Expo Router docs
          </a>
        </li>
        <li>
          <a
            href="https://docs.swmansion.com/react-native-reanimated/"
            target="_blank"
            rel="noreferrer"
          >
            Reanimated docs
          </a>
        </li>
        <li>
          <a
            href="https://tanstack.com/query/latest"
            target="_blank"
            rel="noreferrer"
          >
            TanStack Query docs
          </a>
        </li>
        <li>
          <a
            href="https://shopify.github.io/flash-list/"
            target="_blank"
            rel="noreferrer"
          >
            FlashList docs
          </a>
        </li>
      </ul>

      <hr />

      <p className="text-white/50 text-sm">
        Best way to make this stick: rebuild a small app you already made
        for web (todo, notes, tracker) as a React Native app inside Expo —
        the next page covers that toolchain.
      </p>
    </>
  )
}
