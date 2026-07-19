import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'App Store Publishing — DevLearnVault',
  description:
    'Shipping to the App Store and Google Play: developer accounts, Google’s tester requirement, TestFlight and testing tracks, review guidelines, common rejections, and release strategy.',
}

export default function AppStorePublishingPage() {
  return (
    <>
      <p className="text-xs uppercase tracking-[0.2em] text-white/40">
        App Dev · Shipping · Est. reading time ~25 min
      </p>
      <h1>App Store Publishing</h1>
      <p className="text-white/60">
        The distance between &ldquo;app works on my phone&rdquo; and
        &ldquo;app is live in two stores&rdquo; is mostly process
        knowledge. This page front-loads it so nothing surprises you the
        week you want to launch.
      </p>

      <hr />

      <h2>1. Accounts — start these before you need them</h2>
      <ul>
        <li>
          <strong>Apple Developer Program</strong> — $99/year. Individual
          enrollment is fine to start (your legal name shows as seller;
          you can migrate to a company later). Verification usually takes
          a day or two.
        </li>
        <li>
          <strong>Google Play Console</strong> — $25, one-time.
          Identity verification required.
        </li>
        <li>
          <strong>The Google catch for new individual accounts:</strong>{' '}
          before you can publish publicly, Google requires a{' '}
          <strong>closed test with at least 12&ndash;20 testers opted in
          for 14 continuous days</strong> (the exact number has shifted;
          check current policy). Practically: create your Play Console
          account and start a closed test with friends/communities{' '}
          <em>weeks before</em> your intended launch, or Android will
          lag iOS by a month. r/AndroidClosedTesting and similar
          communities exist precisely to trade tester slots.
        </li>
      </ul>

      <h2>2. What a &ldquo;release&rdquo; physically is</h2>
      <ul>
        <li>
          <strong>iOS</strong> — an <code>.ipa</code> uploaded to{' '}
          <strong>App Store Connect</strong>, attached to a version,
          submitted for review.
        </li>
        <li>
          <strong>Android</strong> — an <code>.aab</code> (App Bundle)
          uploaded to a <strong>Play Console</strong> track.
        </li>
        <li>
          <strong>Signing</strong> — every binary is cryptographically
          signed. EAS manages your Apple certificates and Android
          keystore, and <code>eas submit</code> does the uploads. What
          took native devs days is two commands for you — but know the
          vocabulary, because store dashboards use it.
        </li>
        <li>
          <strong>Versioning</strong> — user-facing version
          (&ldquo;1.2.0&rdquo;, in <code>app.json</code>) and an
          ever-increasing build number. Let EAS auto-increment build
          numbers (<code>autoIncrement</code> in <code>eas.json</code>).
        </li>
      </ul>

      <hr />

      <h2>3. Beta testing</h2>
      <ul>
        <li>
          <strong>TestFlight (iOS)</strong> — internal testers (your
          team, instant) and external testers (up to 10&thinsp;000, needs a
          light beta review). Testers install via a public link. This is
          also the easiest way to demo the app to anyone.
        </li>
        <li>
          <strong>Play testing tracks (Android)</strong> — internal
          (up to 100, instant), closed (email lists — this is where the
          14-day requirement lives), open (anyone). Promote the same
          build from track to track.
        </li>
        <li>
          <strong>What to actually test</strong> — cold start, offline
          behavior, notifications, purchases in sandbox mode, restore
          purchases, account deletion, small/large screen sizes, and a
          genuinely old Android device.
        </li>
      </ul>

      <h2>4. Store listings — the metadata that sells</h2>
      <p>Required for both stores (full ASO depth on the marketing page):</p>
      <ul>
        <li>
          <strong>Name / title</strong> (30 chars), <strong>subtitle</strong>{' '}
          (iOS, 30) / <strong>short description</strong> (Android, 80),
          long description, keywords field (iOS, 100 chars, hidden).
        </li>
        <li>
          <strong>Screenshots</strong> — the highest-leverage asset on
          the page. Required sizes: iPhone 6.9&Prime; and 6.5&Prime;
          class on iOS; phone + 7&Prime;/10&Prime; tablet on Play. Design
          them as marketing panels with captions, not raw screen grabs.
        </li>
        <li>
          <strong>App icon</strong> — 1024×1024, no transparency (iOS),
          512×512 (Play). It appears in search results; contrast beats
          detail.
        </li>
        <li>
          <strong>Privacy declarations</strong> — Apple&rsquo;s privacy
          &ldquo;nutrition label&rdquo; questionnaire and Google&rsquo;s
          Data Safety form. Answer honestly and match your privacy
          policy — mismatches are a rejection/removal trigger. You need a{' '}
          <strong>privacy policy URL</strong> on both stores (generators +
          a free static page are fine to start).
        </li>
        <li>
          <strong>Age rating questionnaire</strong>, category, support
          URL/email.
        </li>
      </ul>

      <hr />

      <h2>5. App review — how it works and how to pass</h2>
      <p>
        Apple reviews are typically 24&ndash;48h (a human opens your app);
        Google is a mix of automated and human review, hours to a few
        days. First submissions get the most scrutiny.
      </p>
      <h3>The rejections indies actually hit</h3>
      <ul>
        <li>
          <strong>Crashes &amp; incomplete apps (Apple 2.1)</strong> —
          reviewer hit a bug or a dead end. Test the exact production
          build, and fill in the review notes: demo account credentials,
          steps to reach gated features.
        </li>
        <li>
          <strong>Minimum functionality (4.2)</strong> — the app is a
          thin wrapper around a website or does too little. Native
          features (notifications, offline, widgets) are the antidote.
        </li>
        <li>
          <strong>Spam / template apps (4.3)</strong> — looks like a
          hundred other apps. Differentiated design and copy matter even
          for review.
        </li>
        <li>
          <strong>Payments (3.1.1)</strong> — digital goods/features{' '}
          <em>must</em> use in-app purchase; hinting at external payment
          for digital goods is the classic instant rejection. (Physical
          goods and some reader/external-link cases differ — and US
          rules on external purchase links have been in flux since 2025.
          When in doubt: IAP.)
        </li>
        <li>
          <strong>Sign in with Apple missing</strong> — required the
          moment you offer Google/Facebook login.
        </li>
        <li>
          <strong>Account deletion missing</strong> — required if users
          can create accounts.
        </li>
        <li>
          <strong>Privacy mismatches</strong> — tracking without App
          Tracking Transparency prompt, or SDKs collecting data you
          didn&rsquo;t declare.
        </li>
      </ul>
      <p>
        Rejection is routine, not failure: fix, reply in Resolution
        Center, resubmit. Reviewers are usually specific about what
        clause you tripped.
      </p>

      <hr />

      <h2>6. Release strategy</h2>
      <ul>
        <li>
          <strong>Manual release after approval</strong> — decouple
          &ldquo;approved&rdquo; from &ldquo;live&rdquo; so you control
          launch timing.
        </li>
        <li>
          <strong>Phased / staged rollout</strong> — Play supports
          percentage rollouts (1% → 10% → 100%); Apple has 7-day phased
          release for updates. Use them once you have real users — a
          crash caught at 5% is an incident, at 100% it&rsquo;s a
          one-star flood.
        </li>
        <li>
          <strong>Monitor from day one</strong> — Sentry for
          crashes/errors, plus the stores&rsquo; own vitals dashboards
          (Play punishes bad ANR/crash rates with reduced visibility).
        </li>
        <li>
          <strong>Respond to reviews</strong> — replies are public and
          influence conversion; both stores let you reply from the
          console.
        </li>
        <li>
          <strong>Cadence</strong> — small updates every 2&ndash;4 weeks
          beat rare big-bangs: faster feedback, healthier store signals,
          and EAS Update covers the JS-only fixes in between.
        </li>
      </ul>

      <h2>7. Pre-submission checklist</h2>
      <pre><code>{`[ ] Production build tested on real iOS + Android hardware
[ ] Onboarding → core flow → paywall → restore purchases all work
[ ] Offline launch doesn't crash
[ ] Account deletion works (if accounts exist)
[ ] Sign in with Apple present (if any social login)
[ ] Privacy policy URL live; nutrition label / Data Safety match reality
[ ] Screenshots for all required sizes; icon final
[ ] Demo account + notes for the reviewer
[ ] Sandbox/test purchases verified on both stores
[ ] Sentry (or similar) wired to the production build
[ ] Google closed test ticking since weeks ago (new accounts)`}</code></pre>

      <hr />

      <h2>Sources &amp; further reading</h2>
      <ul>
        <li>
          <a
            href="https://developer.apple.com/app-store/review/guidelines/"
            target="_blank"
            rel="noreferrer"
          >
            App Store Review Guidelines
          </a>{' '}
          — skim all of it once; read 2.1, 3.1, 4.x, 5.1 carefully.
        </li>
        <li>
          <a
            href="https://play.google.com/console/about/guides/releasewithconfidence/"
            target="_blank"
            rel="noreferrer"
          >
            Play Console release guides
          </a>{' '}
          and{' '}
          <a
            href="https://support.google.com/googleplay/android-developer/answer/9859348"
            target="_blank"
            rel="noreferrer"
          >
            Play policy center
          </a>
        </li>
        <li>
          <a
            href="https://docs.expo.dev/submit/introduction/"
            target="_blank"
            rel="noreferrer"
          >
            EAS Submit docs
          </a>{' '}
          and{' '}
          <a
            href="https://docs.expo.dev/distribution/app-stores/"
            target="_blank"
            rel="noreferrer"
          >
            Expo — App store best practices
          </a>
        </li>
        <li>
          <a
            href="https://developer.apple.com/design/human-interface-guidelines/"
            target="_blank"
            rel="noreferrer"
          >
            Apple HIG
          </a>{' '}
          — reviewers implicitly grade against it.
        </li>
      </ul>

      <hr />

      <p className="text-white/50 text-sm">
        Being live is the starting line, not the finish. The marketing
        &amp; ASO page covers how anyone actually finds the thing.
      </p>
    </>
  )
}
