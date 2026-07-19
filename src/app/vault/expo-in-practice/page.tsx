import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Expo in Practice — DevLearnVault',
  description:
    'The Expo toolchain end to end: Expo Go vs development builds, the SDK, config plugins and prebuild, EAS Build/Submit/Update, and the workflow from npx create-expo-app to the stores.',
}

export default function ExpoInPracticePage() {
  return (
    <>
      <p className="text-xs uppercase tracking-[0.2em] text-white/40">
        App Dev · Toolchain · Est. reading time ~25 min
      </p>
      <h1>Expo in Practice</h1>
      <p className="text-white/60">
        Expo is the framework and cloud toolchain that makes React Native
        shippable by one person: it owns the native projects, the builds,
        the store submission, and over-the-air updates. This page is the
        workflow, in the order you&rsquo;ll meet it.
      </p>

      <hr />

      <h2>1. What Expo actually is</h2>
      <p>Three things wearing one name:</p>
      <ul>
        <li>
          <strong>The framework &amp; SDK</strong> — <code>expo</code> the
          npm package plus ~80 first-party modules (
          <code>expo-camera</code>, <code>expo-notifications</code>,{' '}
          <code>expo-sqlite</code>, <code>expo-image</code>…) with
          consistent APIs across iOS/Android, plus Expo Router. A new SDK
          version ships a few times a year, tracking React Native
          releases.
        </li>
        <li>
          <strong>The local tooling</strong> — <code>npx expo start</code>{' '}
          (dev server), <code>npx expo prebuild</code> (generates native
          projects), <code>npx expo-doctor</code> (dependency health).
        </li>
        <li>
          <strong>EAS (Expo Application Services)</strong> — the paid/free
          cloud: <strong>Build</strong> (compiles your app on their Macs
          and Linux boxes), <strong>Submit</strong> (uploads to App
          Store/Play Console), <strong>Update</strong> (over-the-air JS
          updates). The free tier is enough to ship your first app.
        </li>
      </ul>
      <p>
        The old &ldquo;managed vs bare workflow&rdquo; split is gone in
        practice. The modern model is{' '}
        <strong>CNG — Continuous Native Generation</strong>: your repo
        contains no <code>ios/</code> or <code>android/</code> folders;
        they&rsquo;re generated on demand from <code>app.json</code> +
        config plugins, like <code>node_modules</code> or a lockfile. You
        keep the full power of native modules without maintaining native
        projects by hand.
      </p>

      <h2>2. Expo Go vs development builds</h2>
      <ul>
        <li>
          <strong>Expo Go</strong> — a sandbox app from the store that
          runs your JS instantly. Perfect for the first week of learning.
          Limitation: only the modules baked into it — no custom native
          code, no RevenueCat, no notifications config.
        </li>
        <li>
          <strong>Development build</strong> — <em>your own app</em>{' '}
          compiled with <code>expo-dev-client</code>: your icon, your
          native modules, plus the dev menu and fast refresh. This is the
          real workflow. Build it once with EAS, install on device or
          simulator, then iterate on JS all day without rebuilding.
        </li>
      </ul>
      <p>
        Rule of thumb: start in Expo Go, switch to a development build the
        moment you add your first native dependency — and don&rsquo;t
        fight the switch, everyone makes it.
      </p>

      <hr />

      <h2>3. Project setup, the 2026 way</h2>
      <pre><code>{`npx create-expo-app@latest my-app     # TypeScript + Expo Router template
cd my-app
npx expo start                        # dev server; press i / a for simulators

# add packages the Expo way (picks SDK-compatible versions):
npx expo install expo-image expo-secure-store

npx expo-doctor                       # verify dependency compatibility`}</code></pre>
      <p>Key files:</p>
      <ul>
        <li>
          <strong><code>app.json</code> / <code>app.config.ts</code></strong>{' '}
          — the single source of truth for native config: app name,{' '}
          <code>slug</code>, <code>bundleIdentifier</code> (iOS) /{' '}
          <code>package</code> (Android), icon, splash screen,
          permissions strings, deep-link scheme. Use{' '}
          <code>app.config.ts</code> when you need environment-dependent
          values.
        </li>
        <li>
          <strong><code>app/</code></strong> — your Expo Router routes
          (file-based, like Next.js).
        </li>
        <li>
          <strong><code>eas.json</code></strong> — build profiles
          (development / preview / production), added by{' '}
          <code>eas build:configure</code>.
        </li>
      </ul>

      <h3>Config plugins</h3>
      <p>
        When a library needs native project changes (Info.plist entries,
        Gradle tweaks), it ships a <strong>config plugin</strong> — a
        function listed in <code>app.json</code> under{' '}
        <code>plugins</code> that applies those changes during prebuild.
        This is the mechanism that lets you use almost any native library
        without ever opening Xcode or Android Studio.
      </p>

      <hr />

      <h2>4. EAS Build &amp; Submit — getting on devices and into stores</h2>
      <pre><code>{`npm i -g eas-cli && eas login
eas build:configure

# development build for your device / simulator
eas build --profile development --platform ios
eas build --profile development --platform android

# production builds
eas build --profile production --platform all

# upload to App Store Connect / Play Console
eas submit --platform ios
eas submit --platform android`}</code></pre>
      <ul>
        <li>
          <strong>Code signing is handled for you</strong> — EAS creates
          and stores your iOS certificates/provisioning profiles and your
          Android keystore. This alone saves days of classic native
          suffering. You still need the developer accounts (Apple $99/yr,
          Google $25 once — details on the publishing page).
        </li>
        <li>
          <strong>iOS device installs need registered devices</strong> —{' '}
          <code>eas device:create</code> gives you a link that registers
          your iPhone for ad-hoc dev builds.
        </li>
        <li>
          <strong>Preview builds</strong> — the <code>preview</code>{' '}
          profile makes installable builds for testers (Android APK /
          iOS ad-hoc or TestFlight) before you go to production.
        </li>
        <li>
          <strong>Local escape hatch</strong> —{' '}
          <code>npx expo run:ios</code> / <code>run:android</code> builds
          locally if you have Xcode/Android Studio; useful for debugging
          native issues, optional otherwise.
        </li>
      </ul>

      <h2>5. EAS Update — shipping fixes without app review</h2>
      <p>
        Because your app logic is JavaScript, Expo can download a new JS
        bundle at launch and apply it — an <strong>over-the-air (OTA)
        update</strong>. A typo, a broken screen, a pricing copy change:
        fixed in minutes instead of a store review cycle.
      </p>
      <pre><code>{`eas update --channel production --message "fix: paywall crash on restore"`}</code></pre>
      <ul>
        <li>
          <strong>JS-only</strong> — anything touching native code (new
          native module, permission, icon) still requires a full store
          release. Plan native-dependency changes in batches.
        </li>
        <li>
          <strong>Channels map to build profiles</strong> — production
          builds subscribe to the production channel; you can push to
          preview builds independently.
        </li>
        <li>
          <strong>Runtime versions</strong> — an update only applies to
          builds with a compatible <code>runtimeVersion</code>; bump it
          whenever native dependencies change, or ship a broken
          mismatch.
        </li>
        <li>
          <strong>Store policy</strong> — both stores allow OTA updates
          for bug fixes and content within the app&rsquo;s approved
          purpose. Don&rsquo;t use it to change what your app
          fundamentally is or to unlock hidden features post-review.
        </li>
      </ul>

      <hr />

      <h2>6. The everyday loop, assembled</h2>
      <ol>
        <li>
          <code>npx expo start</code> — dev server with fast refresh;
          your development build on device/simulator connects to it.
        </li>
        <li>
          Build UI and logic all day in TypeScript. No native rebuilds.
        </li>
        <li>
          Added a native module? <code>npx expo install</code> it, add
          its config plugin if any, rebuild the dev client once with{' '}
          <code>eas build --profile development</code>.
        </li>
        <li>
          Ready for testers? <code>eas build --profile preview</code>,
          send links / TestFlight.
        </li>
        <li>
          Release: bump version in <code>app.json</code>,{' '}
          <code>eas build --profile production</code>,{' '}
          <code>eas submit</code>.
        </li>
        <li>
          Hotfix later with <code>eas update</code>.
        </li>
      </ol>

      <h2>7. Gotchas that cost beginners days</h2>
      <ul>
        <li>
          <strong>Version mismatches</strong> — always{' '}
          <code>npx expo install</code>, never bare <code>npm install</code>,
          for anything native-adjacent; it resolves versions matched to
          your SDK. <code>npx expo-doctor</code> when things get weird.
        </li>
        <li>
          <strong>&ldquo;Works in Expo Go, crashes in build&rdquo;</strong>{' '}
          — you used a module Expo Go doesn&rsquo;t contain, or forgot a
          config plugin. Move to a development build.
        </li>
        <li>
          <strong>Environment variables</strong> — only{' '}
          <code>EXPO_PUBLIC_*</code> vars are inlined into the app, and
          they are <em>public</em> (extractable from the binary). Real
          secrets live on your server; build-time secrets live in EAS
          environment variables.
        </li>
        <li>
          <strong>SDK upgrades</strong> — upgrade one SDK version at a
          time with <code>npx expo install expo@latest</code> then{' '}
          <code>npx expo install --fix</code>; read the SDK changelog
          first. Don&rsquo;t upgrade mid-release-week.
        </li>
        <li>
          <strong>Slow queue on free tier</strong> — free EAS builds can
          queue. Batch native changes so you rebuild rarely; JS iteration
          never needs the queue.
        </li>
      </ul>

      <hr />

      <h2>Sources &amp; further reading</h2>
      <ul>
        <li>
          <a href="https://docs.expo.dev/" target="_blank" rel="noreferrer">
            Expo documentation
          </a>{' '}
          — genuinely excellent; the &ldquo;Develop → Build → Submit →
          Update&rdquo; sections mirror this page with depth.
        </li>
        <li>
          <a
            href="https://docs.expo.dev/workflow/continuous-native-generation/"
            target="_blank"
            rel="noreferrer"
          >
            Continuous Native Generation
          </a>
        </li>
        <li>
          <a
            href="https://docs.expo.dev/eas-update/introduction/"
            target="_blank"
            rel="noreferrer"
          >
            EAS Update docs
          </a>
        </li>
        <li>
          <a
            href="https://expo.dev/changelog"
            target="_blank"
            rel="noreferrer"
          >
            Expo changelog
          </a>{' '}
          — read before every SDK upgrade.
        </li>
        <li>
          <a
            href="https://galaxies.dev/"
            target="_blank"
            rel="noreferrer"
          >
            Galaxies.dev (Simon Grimm)
          </a>{' '}
          — high-quality practical Expo/RN video courses and tutorials.
        </li>
      </ul>

      <hr />

      <p className="text-white/50 text-sm">
        With the toolchain in hand, the next questions are where your data
        lives and how you get paid — the backend &amp; data page and the
        monetization page pick up from here.
      </p>
    </>
  )
}
