import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'App Marketing & ASO — DevLearnVault',
  description:
    'How apps get users: App Store Optimization, screenshots that convert, ratings strategy, short-form video and build-in-public, paid acquisition basics, and the analytics loop.',
}

export default function AppMarketingAsoPage() {
  return (
    <>
      <p className="text-xs uppercase tracking-[0.2em] text-white/40">
        App Dev · Growth · Est. reading time ~30 min
      </p>
      <h1>App Marketing &amp; ASO</h1>
      <p className="text-white/60">
        &ldquo;Build it and they will come&rdquo; is the most expensive
        lie in app development. Distribution is half the product. The good
        news: as a solo dev you only need a few channels to work, and the
        foundational one — ASO — is free.
      </p>

      <hr />

      <h2>1. The only funnel that matters</h2>
      <pre><code>{`Impression → Product page view → Install → Activation
     → Retention → Referral / Revenue`}</code></pre>
      <p>
        Every marketing activity improves exactly one stage. Diagnose
        before acting: no impressions = discovery problem (ASO/content);
        views but no installs = conversion problem (screenshots, rating);
        installs but no day-7 users = retention problem — and{' '}
        <strong>no amount of marketing fixes retention</strong>. Fix the
        bucket before pouring water.
      </p>

      <h2>2. ASO — App Store Optimization</h2>
      <p>
        ASO is SEO for the stores, and for most indie apps it&rsquo;s the
        #1 sustained install source. Two levers: <strong>keyword
        ranking</strong> (being found) and <strong>conversion</strong>{' '}
        (being chosen).
      </p>

      <h3>Keyword research</h3>
      <ul>
        <li>
          Brainstorm what your user would type — problems
          (&ldquo;stop procrastinating&rdquo;), categories
          (&ldquo;habit tracker&rdquo;), competitors&rsquo; names.
        </li>
        <li>
          Use the stores&rsquo; own autocomplete as ground truth for real
          query phrasing; tools like AppFigures, Astro, or Sensor Tower
          estimate volume and difficulty.
        </li>
        <li>
          As a new app you cannot win &ldquo;fitness&rdquo;. Win{' '}
          <strong>long-tail, high-intent</strong> terms first
          (&ldquo;gym workout log for powerlifting&rdquo;) and climb.
        </li>
      </ul>

      <h3>Where keywords go</h3>
      <ul>
        <li>
          <strong>iOS</strong> — Title (30 chars, heaviest weight):
          brand + top keyword, e.g. &ldquo;Loop — Habit Tracker&rdquo;.
          Subtitle (30): next keywords as a benefit phrase. Keywords
          field (100, hidden): comma-separated, no spaces, no plurals or
          duplicates of title words — Apple combines them into phrases.
        </li>
        <li>
          <strong>Android</strong> — Title (30), short description (80),
          and the <em>long description is indexed</em> (unlike iOS):
          write naturally but work key phrases in several times.
        </li>
        <li>
          Iterate: change one element per release, watch keyword ranks
          and conversion for 2&ndash;4 weeks, keep what wins.
        </li>
      </ul>

      <h3>Conversion assets</h3>
      <ul>
        <li>
          <strong>Screenshots do the selling.</strong> The first 2&ndash;3
          are visible in search results — treat them as ads: device
          frame, bold caption stating a benefit (&ldquo;Never lose a
          workout&rdquo;), one idea per panel, readable at thumbnail
          size. Look at the top 10 apps in your category and match their
          production quality — that&rsquo;s the bar users calibrate on.
        </li>
        <li>
          <strong>Icon</strong> — simple, high-contrast, distinct within
          your category&rsquo;s search results grid.
        </li>
        <li>
          <strong>Ratings are a ranking and conversion factor.</strong>{' '}
          Ask via the native in-app review prompt
          (<code>expo-store-review</code>) at a <em>moment of
          success</em> — streak completed, task finished — never at
          launch or mid-task. Route unhappy users to a feedback form
          first (&ldquo;Enjoying the app?&rdquo; → yes → store prompt; no
          → email). This one pattern is worth half a star.
        </li>
      </ul>

      <hr />

      <h2>3. Organic channels that work for indies</h2>
      <ul>
        <li>
          <strong>Short-form video (TikTok / Reels / Shorts)</strong> —
          the highest-upside free channel of this era. Formats that
          repeatedly work: build-in-public devlogs (&ldquo;day 12 of
          building my app&rdquo;), problem-agitation demos
          (&ldquo;POV: you can never remember X&rdquo; → app solves it),
          before/after workflows. Volume beats polish: dozens of posts,
          screen recording + captions, one can pop and drive thousands
          of installs.
        </li>
        <li>
          <strong>Build in public (X/Twitter, Bluesky)</strong> — share
          progress, numbers, failures. Compounds into an audience that
          launches every future app you make. The indie hacker community
          actively reciprocates.
        </li>
        <li>
          <strong>Reddit &amp; niche communities</strong> — find where
          your users already complain about the problem. Participate
          genuinely, share the app when relevant, never spam — one good
          &ldquo;I built a thing for this exact problem&rdquo; post in
          the right subreddit outperforms weeks of ads. Read each
          sub&rsquo;s self-promo rules first.
        </li>
        <li>
          <strong>Launch platforms</strong> — Product Hunt still drives
          a real spike + backlinks; there are also app-specific
          directories and newsletters. A launch is repeatable content:
          v1.0, big features, and milestones each justify a post.
        </li>
        <li>
          <strong>A simple website</strong> — landing page with store
          badges, press kit, privacy policy, and an email capture. You
          own the email list; you rent everything else. (You already
          know Next.js — this is an afternoon.)
        </li>
      </ul>

      <h2>4. Paid acquisition — later, carefully</h2>
      <ul>
        <li>
          <strong>Apple Search Ads</strong> — the sanest starting point:
          you bid on store search keywords, intent is highest, and it
          doubles as keyword research (real conversion data per term).
          Small budgets work.
        </li>
        <li>
          <strong>Meta / TikTok ads</strong> — scale channels once a
          creative works organically. Broad targeting + many creatives is
          the modern meta; the creative <em>is</em> the targeting.
        </li>
        <li>
          <strong>The math that keeps you honest</strong> — paid only
          works if <strong>LTV {'>'} CAC</strong> (lifetime value per
          install exceeds cost per install, with margin). Until you know
          your trial→paid conversion and retention numbers, you
          can&rsquo;t know LTV, so: organic first, paid after
          product-market fit signals, never on a free app with no
          monetization.
        </li>
      </ul>

      <hr />

      <h2>5. Analytics — the loop that makes marketing compound</h2>
      <ul>
        <li>
          <strong>Instrument before launch</strong> — PostHog (generous
          free tier, session replay), Amplitude, or Firebase Analytics.
          Track a handful of meaningful events: onboarding steps, core
          action completed, paywall viewed, trial started, subscribed.
        </li>
        <li>
          <strong>Watch cohort retention</strong> — D1/D7/D30: of users
          who installed on a day, how many return? Rough consumer-app
          calibration: D1 ~25&ndash;40% is decent, D30 above ~10% is
          strong. Rising cohorts = product-market fit signal; flat-lining
          cohorts = fix product, not ads.
        </li>
        <li>
          <strong>Define activation</strong> — the moment a user first
          gets real value (first workout logged, first note synced).
          Optimize onboarding relentlessly toward it; it&rsquo;s the
          strongest predictor of retention.
        </li>
        <li>
          <strong>Store consoles</strong> — App Store Connect and Play
          Console show impressions → page views → installs per source
          and per keyword (Play), closing the ASO loop.
        </li>
        <li>
          <strong>iOS privacy reality</strong> — App Tracking
          Transparency means most users decline cross-app tracking;
          rely on first-party analytics and store-level attribution, and
          you avoid both the consent headache and the creep factor.
        </li>
      </ul>

      <h2>6. A realistic weekly cadence for a solo dev</h2>
      <pre><code>{`~1 day/week on growth, every week, forever:
- 2-3 short-form videos or build-in-public posts
- reply to every review and support email
- check funnel + cohorts; pick ONE metric to push this month
- one ASO experiment per release cycle
- one community post when you genuinely have something to share`}</code></pre>
      <p>
        Consistency beats intensity. An app that ships improvements and
        posts twice a week for a year almost always beats a perfect
        launch followed by silence.
      </p>

      <hr />

      <h2>Sources &amp; further reading</h2>
      <ul>
        <li>
          <a
            href="https://developer.apple.com/app-store/search/"
            target="_blank"
            rel="noreferrer"
          >
            Apple — App Store search &amp; product page docs
          </a>
        </li>
        <li>
          <a
            href="https://appfigures.com/resources/aso"
            target="_blank"
            rel="noreferrer"
          >
            AppFigures ASO guides
          </a>{' '}
          — practical, current, tool-agnostic reading.
        </li>
        <li>
          <a
            href="https://www.mobiledevmemo.com/"
            target="_blank"
            rel="noreferrer"
          >
            Mobile Dev Memo
          </a>{' '}
          — the industry blog on mobile UA economics.
        </li>
        <li>
          <a href="https://posthog.com/docs" target="_blank" rel="noreferrer">
            PostHog docs
          </a>{' '}
          (has an Expo/React Native SDK)
        </li>
        <li>
          <a
            href="https://www.indiehackers.com/"
            target="_blank"
            rel="noreferrer"
          >
            Indie Hackers
          </a>{' '}
          &amp; r/SideProject, r/iosapps — launch feedback and honest
          numbers.
        </li>
      </ul>

      <hr />

      <p className="text-white/50 text-sm">
        Users arriving is step one — turning them into revenue without
        killing retention is its own craft: the monetization page.
      </p>
    </>
  )
}
