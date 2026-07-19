import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mobile App Foundations — DevLearnVault',
  description:
    'The theory layer for app development: native vs cross-platform, how mobile differs from web, app architecture, platform design languages, and the indie roadmap from idea to shipped app.',
}

export default function MobileAppFoundationsPage() {
  return (
    <>
      <p className="text-xs uppercase tracking-[0.2em] text-white/40">
        App Dev · Foundations · Est. reading time ~30 min
      </p>
      <h1>Mobile App Foundations</h1>
      <p className="text-white/60">
        Read this page first. It&rsquo;s the theory layer under everything
        else in the app-dev track: what your options are, how mobile is
        genuinely different from the web, how apps are structured, and the
        realistic road from idea to a shipped app that earns money.
      </p>

      <hr />

      <h2>1. The landscape: how apps get built in 2026</h2>
      <p>There are four serious ways to ship a mobile app today:</p>
      <ul>
        <li>
          <strong>Native iOS</strong> — Swift + SwiftUI (UIKit for legacy),
          Xcode, Apple-only. Best possible platform integration, but you
          need a second codebase for Android.
        </li>
        <li>
          <strong>Native Android</strong> — Kotlin + Jetpack Compose,
          Android Studio. Same story mirrored.
        </li>
        <li>
          <strong>React Native</strong> — write React/TypeScript, render{' '}
          <em>real native UI components</em> on both platforms from one
          codebase. Used by Discord, Shopify, Coinbase, Bluesky, Microsoft
          (Office, Outlook pieces). This is the track this vault follows,
          almost always via <strong>Expo</strong>.
        </li>
        <li>
          <strong>Flutter</strong> — Dart, Google&rsquo;s framework. Draws
          every pixel itself with its own renderer (Impeller) instead of
          using native widgets. Excellent performance and consistency;
          tradeoff is Dart (a you-only-use-it-here language) and
          non-native look unless you work at it.
        </li>
      </ul>
      <p>
        Honorable mentions: <strong>Kotlin Multiplatform</strong> (share
        business logic, keep native UIs — growing fast in bigger teams),
        and <strong>PWAs / web wrappers</strong> (Capacitor) — fine for
        content apps, weak for anything that needs deep device integration
        or store credibility.
      </p>

      <h3>Why React Native + Expo for an indie</h3>
      <ul>
        <li>
          <strong>One codebase, two stores</strong> — as a solo dev your
          scarcest resource is time.
        </li>
        <li>
          <strong>You already know React</strong> — components, hooks,
          props, state all transfer directly. The delta is the native
          layer, not the programming model.
        </li>
        <li>
          <strong>The ecosystem is indie-shaped</strong> — Expo handles
          builds and store submission from the cloud, RevenueCat handles
          payments, over-the-air updates let you fix bugs without a store
          review.
        </li>
        <li>
          <strong>Hiring/asking for help is easy</strong> — the largest
          talent and answer pool of any cross-platform option.
        </li>
      </ul>
      <p>
        When native wins instead: heavy 3D/AR, audio/video processing
        pipelines, widgets-first products, watchOS-first products, or when
        you only ever care about one platform and want zero abstraction
        tax.
      </p>

      <hr />

      <h2>2. How mobile is different from the web</h2>
      <p>
        Most of the painful surprises for web developers going mobile are
        in this list. Internalize it early:
      </p>
      <ul>
        <li>
          <strong>You don&rsquo;t control deployment.</strong> Every binary
          release goes through <em>app review</em> (hours to days). No
          &ldquo;push to prod 10× a day&rdquo;. OTA updates (Expo Updates)
          soften this for JS-only changes, but native changes always need a
          store release.
        </li>
        <li>
          <strong>Users update slowly.</strong> Old versions of your app
          live for months or years. Your API must stay
          backwards-compatible, and you need a forced-upgrade mechanism for
          emergencies.
        </li>
        <li>
          <strong>The app lifecycle is real.</strong> Apps get
          backgrounded, suspended, and killed by the OS at any time. State
          you didn&rsquo;t persist is gone. There is no
          &ldquo;refresh&rdquo; button for the user to save you.
        </li>
        <li>
          <strong>Offline is a state, not an error.</strong> Elevators,
          flights, dead zones. Good apps treat connectivity as
          intermittent: cache aggressively, queue writes, sync when back
          online.
        </li>
        <li>
          <strong>Permissions are explicit and fragile.</strong> Camera,
          location, notifications, contacts — each needs a runtime prompt,
          a usage-string explanation, and a graceful denied-path. Asking at
          the wrong moment permanently costs you opt-ins.
        </li>
        <li>
          <strong>Resources are constrained.</strong> Battery, memory, and
          thermal budgets matter. A 60fps animation that drops frames is
          instantly felt; a background task that drains battery gets you
          uninstalled and one-starred.
        </li>
        <li>
          <strong>Touch is the input.</strong> Minimum ~44pt touch
          targets, gestures (swipe back, pull-to-refresh, long-press),
          keyboard avoidance, safe areas around notches and home
          indicators.
        </li>
      </ul>

      <h3>Platform design languages</h3>
      <p>
        Each platform has a canonical design system, and users subconsciously
        expect apps to respect it:
      </p>
      <ul>
        <li>
          <strong>Apple Human Interface Guidelines (HIG)</strong> —
          navigation stacks with swipe-back, tab bars at the bottom, SF
          Symbols, modals that slide up, system-standard alerts.
        </li>
        <li>
          <strong>Material Design 3</strong> — Google&rsquo;s system:
          dynamic color, FABs, navigation bars, different ripple/feedback
          conventions.
        </li>
      </ul>
      <p>
        As an indie you don&rsquo;t need pixel-perfect platform divergence.
        The pragmatic rule: <strong>respect platform navigation and
        gestures</strong> (these feel broken when wrong), and let your
        visual branding be consistent across both. React Navigation / Expo
        Router give you correct platform navigation behavior for free.
      </p>

      <hr />

      <h2>3. Anatomy of a mobile app</h2>
      <p>
        Almost every app you&rsquo;ll build decomposes into the same
        layers. Naming them now makes every later page in this track click:
      </p>
      <pre><code>{`UI layer          screens + components (React Native)
Navigation        stacks, tabs, modals, deep links (Expo Router)
State             client state (Zustand) + server cache (TanStack Query)
Data layer        API client, local DB/storage, sync logic
Services          auth, push notifications, analytics, payments
Native layer      platform APIs, permissions (mostly via Expo modules)`}</code></pre>
      <ul>
        <li>
          <strong>Screens vs components</strong> — screens map 1:1 to
          routes; components are reusable pieces. Keep screens thin: they
          wire data to components.
        </li>
        <li>
          <strong>Client state vs server state</strong> — the single most
          useful architectural distinction in modern app dev. UI state
          (theme, form input, modal open) belongs in local state or a tiny
          store like Zustand. Anything fetched from a server belongs in a{' '}
          <strong>server-cache library</strong> (TanStack Query) that
          handles caching, refetching, retries, and optimistic updates for
          you. Most &ldquo;state management pain&rdquo; disappears when you
          stop putting server data in client state.
        </li>
        <li>
          <strong>Local persistence</strong> — key-value (MMKV) for
          settings and tokens, SQLite for structured data, secure storage
          for secrets. Covered in depth on the backend &amp; data page.
        </li>
        <li>
          <strong>Deep links</strong> — URLs that open specific screens
          (password resets, shared content, marketing campaigns). Design
          your navigation around them from day one; retrofitting is
          painful.
        </li>
      </ul>

      <h3>The app lifecycle states</h3>
      <pre><code>{`not running → active → inactive/background → suspended → killed
                ↑__________________________________|
                        (user returns)`}</code></pre>
      <p>
        Practical consequences: save critical state when the app
        backgrounds, re-validate data when it foregrounds (TanStack
        Query&rsquo;s <code>refetchOnAppFocus</code> style behavior),
        assume any in-memory state can vanish between sessions.
      </p>

      <hr />

      <h2>4. The performance mental model</h2>
      <ul>
        <li>
          <strong>Startup time</strong> — users abandon slow-launching
          apps. Lazy-load screens, defer non-critical initialization, keep
          your JS bundle lean.
        </li>
        <li>
          <strong>The 16ms frame budget</strong> — 60fps means every frame
          renders in under 16ms. In React Native the classic frame-killers
          are: rendering huge lists without virtualization, doing heavy JS
          work during gestures/animations, and re-rendering large trees on
          every keystroke.
        </li>
        <li>
          <strong>Lists are the boss fight</strong> — nearly every app is
          lists. Use <code>FlashList</code>/<code>FlatList</code>{' '}
          (virtualized), give items stable keys and fixed sizes where
          possible, never map a 1000-item array into a{' '}
          <code>ScrollView</code>.
        </li>
        <li>
          <strong>Images</strong> — size them server-side, cache them
          (<code>expo-image</code>), use placeholders/blurhash.
        </li>
        <li>
          <strong>Measure before optimizing</strong> — React DevTools
          profiler, Perf monitor, and real low-end Android hardware. Your
          iPhone 16 Pro lies to you about your users&rsquo; experience.
        </li>
      </ul>

      <hr />

      <h2>5. Security &amp; privacy basics you can&rsquo;t skip</h2>
      <ul>
        <li>
          <strong>Never ship secrets in the app.</strong> Anything in the
          binary can be extracted. API keys that must stay secret live on
          a server you control; the app talks to that server.
        </li>
        <li>
          <strong>Tokens go in secure storage</strong> — Keychain (iOS) /
          Keystore (Android), via <code>expo-secure-store</code>. Not in
          AsyncStorage.
        </li>
        <li>
          <strong>Validate on the server.</strong> The client is enemy
          territory: purchases, permissions, and quotas are enforced
          server-side, always.
        </li>
        <li>
          <strong>Privacy is now product work</strong> — Apple privacy
          &ldquo;nutrition labels&rdquo;, Google Data Safety forms, GDPR
          (you&rsquo;re in the EU — this applies to you), App Tracking
          Transparency prompts. Collect the minimum, disclose everything,
          and both store reviews get easier.
        </li>
      </ul>

      <hr />

      <h2>6. The realistic indie roadmap</h2>
      <p>
        The sequence that actually works, as a checklist. Each step has its
        own vault page where depth is needed:
      </p>
      <ol>
        <li>
          <strong>Pick a small, sharp idea</strong> — one job, done well,
          for a nameable audience. &ldquo;Habit tracker for climbers&rdquo;
          beats &ldquo;productivity app&rdquo;. You are hunting for a
          niche you can win, not a category.
        </li>
        <li>
          <strong>Validate cheaply</strong> — search the stores: existing
          apps with bad reviews + real downloads = demand with an opening.
          Zero competitors usually means zero demand.
        </li>
        <li>
          <strong>Learn the stack</strong> — React Native core, then Expo
          workflow (both have dedicated pages here).
        </li>
        <li>
          <strong>Build the MVP in weeks, not months</strong> — one core
          flow polished, everything else cut. Auth, paywall, and settings
          are commodity parts; don&rsquo;t hand-craft them.
        </li>
        <li>
          <strong>Wire the business layer early</strong> — analytics and
          the paywall go in <em>before</em> launch, not after. You
          can&rsquo;t improve what you didn&rsquo;t measure, and free
          users rarely convert retroactively.
        </li>
        <li>
          <strong>Ship to both stores</strong> — see the publishing page;
          Google&rsquo;s tester requirements mean you start that process
          earlier than you think.
        </li>
        <li>
          <strong>Market continuously</strong> — ASO + short-form video +
          build-in-public. Launch day is a milestone, not a strategy.
        </li>
        <li>
          <strong>Iterate on retention, then monetization</strong> — in
          that order. A leaky bucket doesn&rsquo;t need more water.
        </li>
      </ol>
      <p>
        Expectation-setting: most apps earn very little, and the ones that
        earn well usually got there through several launches&rsquo; worth
        of learning. Treat app #1 as tuition. Speed of iteration — enabled
        by keeping scope small — is the single biggest predictor of
        eventually landing one that works.
      </p>

      <hr />

      <h2>Sources &amp; further reading</h2>
      <ul>
        <li>
          <a
            href="https://developer.apple.com/design/human-interface-guidelines/"
            target="_blank"
            rel="noreferrer"
          >
            Apple Human Interface Guidelines
          </a>
        </li>
        <li>
          <a href="https://m3.material.io/" target="_blank" rel="noreferrer">
            Material Design 3
          </a>
        </li>
        <li>
          <a
            href="https://reactnative.dev/docs/getting-started"
            target="_blank"
            rel="noreferrer"
          >
            React Native docs
          </a>{' '}
          — the architecture overview section explains how RN actually
          renders native UI.
        </li>
        <li>
          <a href="https://docs.expo.dev/" target="_blank" rel="noreferrer">
            Expo docs
          </a>
        </li>
        <li>
          <a
            href="https://www.indiehackers.com/"
            target="_blank"
            rel="noreferrer"
          >
            Indie Hackers
          </a>{' '}
          — post-mortems and revenue reports from solo app builders;
          calibrates expectations better than success-story Twitter.
        </li>
      </ul>

      <hr />

      <p className="text-white/50 text-sm">
        Next stops in this track: React Native Core for the framework
        itself, then Expo in Practice for the toolchain you&rsquo;ll
        actually ship with.
      </p>
    </>
  )
}
