import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'App Monetization — DevLearnVault',
  description:
    'Earning money with apps: business models compared, store fees, RevenueCat and in-app subscriptions, paywall design, pricing, ads, and the honest math of indie app income.',
}

export default function AppMonetizationPage() {
  return (
    <>
      <p className="text-xs uppercase tracking-[0.2em] text-white/40">
        App Dev · Business · Est. reading time ~30 min
      </p>
      <h1>App Monetization</h1>
      <p className="text-white/60">
        How apps actually make money, what the stores take, the tooling
        that makes payments a one-week job instead of a three-month one,
        and honest numbers so you can aim at &ldquo;extra income&rdquo;
        without falling for &ldquo;passive income&rdquo; fairy tales.
      </p>

      <hr />

      <h2>1. The business models</h2>
      <ul>
        <li>
          <strong>Subscriptions</strong> — the dominant model, and where
          most indie revenue lives. Recurring revenue compounds;
          weekly/monthly/annual tiers with a free trial is the standard
          shape. Requires the app to deliver <em>ongoing</em> value
          (content, sync, tracking, AI features) — a one-time-use tool
          on a subscription breeds refunds and angry reviews.
        </li>
        <li>
          <strong>Freemium + lifetime unlock</strong> — free core, one
          purchase unlocks Pro forever. Users love it, conversion is
          honest, but revenue doesn&rsquo;t compound. Popular hybrid:
          subscription <em>and</em> a pricey lifetime option
          (anchoring makes the annual look cheap, and lifetime buyers
          are your fans).
        </li>
        <li>
          <strong>Paid upfront</strong> — mostly dead outside niche
          pro/utility categories; the install wall kills discovery.
        </li>
        <li>
          <strong>Ads</strong> — only viable with big engaged volume.
          Rough banner eCPMs are ~$0.5&ndash;2 per 1000 impressions —
          10&thinsp;000 daily actives might make a few hundred €/month.
          Rewarded ads (watch to unlock) monetize best and annoy least.
          For a first paid-focused app: skip ads, they cheapen the
          product and complicate privacy declarations.
        </li>
        <li>
          <strong>Consumables</strong> — credits/tokens; the natural fit
          for AI-powered features with per-use costs.
        </li>
      </ul>
      <p>
        Default recommendation for your first earning app:{' '}
        <strong>freemium with a subscription (monthly + annual with
        trial) plus optional lifetime tier</strong>. It&rsquo;s what the
        tooling, the stores, and user expectations are all optimized for.
      </p>

      <h2>2. What the stores take</h2>
      <ul>
        <li>
          <strong>Headline rate: 30%</strong> of digital-goods revenue.
        </li>
        <li>
          <strong>What you&rsquo;ll actually pay: 15%.</strong> Apple&rsquo;s
          Small Business Program (under $1M/year — apply for it, it&rsquo;s
          not automatic) and Google&rsquo;s equivalent 15% on the first
          $1M. Apple subscriptions also drop to 15% after a
          subscriber&rsquo;s first year regardless.
        </li>
        <li>
          <strong>Digital goods must use IAP</strong> — you cannot take
          Stripe payments inside the app for app features. (US external
          purchase links opened up post-2025 court rulings; treat that as
          an optimization to study much later, not a starting plan.
          Physical goods and services were always exempt.)
        </li>
        <li>
          <strong>The stores are merchant of record</strong> — they
          handle payment processing, sales tax/VAT, refunds, and payout.
          For a solo dev this is genuinely valuable: no Stripe tax
          registrations across countries. You still owe income tax on
          your payouts — that part&rsquo;s on you (Austrian side:
          Gewerbe/Einkommensteuer — talk to a tax advisor once money is
          real).
        </li>
      </ul>

      <hr />

      <h2>3. RevenueCat — the standard implementation path</h2>
      <p>
        Raw StoreKit + Google Play Billing means duplicated purchase
        logic, receipt validation servers, and edge cases (refunds,
        grace periods, family sharing) that eat weeks.{' '}
        <strong>RevenueCat</strong> wraps both stores behind one SDK and
        dashboard, and is free until ~$2.5k/month tracked revenue — i.e.
        free until you have a real business.
      </p>
      <ul>
        <li>
          <strong>Entitlements model</strong> — you check one boolean
          (&ldquo;does this user have <code>pro</code>?&rdquo;) instead of
          juggling SKUs; server-side receipt validation included.
        </li>
        <li>
          <strong>Cross-platform</strong> — one purchase state across
          iOS/Android, restore handled, webhooks to your backend
          (e.g. write entitlement into Supabase).
        </li>
        <li>
          <strong>Paywall tooling</strong> — remotely configurable
          paywalls and A/B experiments without app updates.
        </li>
        <li>
          <strong>Analytics</strong> — MRR, churn, trial conversion,
          LTV out of the box.
        </li>
      </ul>
      <pre><code>{`import Purchases from 'react-native-purchases'

// once at startup
Purchases.configure({ apiKey: '<public_sdk_key>' })

// gate a feature
const info = await Purchases.getCustomerInfo()
const isPro = info.entitlements.active['pro'] !== undefined

// purchase from your paywall
const offerings = await Purchases.getOfferings()
await Purchases.purchasePackage(offerings.current!.availablePackages[0])`}</code></pre>
      <p>
        Setup checklist: create the subscription products in App Store
        Connect and Play Console (identical structure), connect both to
        RevenueCat, define the <code>pro</code> entitlement, test with
        sandbox accounts on both platforms, wire the{' '}
        <strong>Restore Purchases</strong> button (Apple requires it).
      </p>

      <h2>4. Paywall &amp; pricing craft</h2>
      <ul>
        <li>
          <strong>Show the paywall early</strong> — counterintuitive but
          repeatedly validated: most subscription revenue converts in the
          first session. Standard flow: onboarding → personalization
          questions (&ldquo;what&rsquo;s your goal?&rdquo;) → value
          promise → paywall with trial → app. Softly dismissible; shown
          again at natural friction points (hitting a free limit).
        </li>
        <li>
          <strong>Paywall anatomy</strong> — benefit-oriented bullets
          (outcomes, not features), annual pre-selected with
          &ldquo;save 50%+&rdquo; badge vs monthly, trial clearly
          labeled (&ldquo;7 days free, then €29.99/yr&rdquo;),
          restore + terms links, social proof.
        </li>
        <li>
          <strong>Price higher than feels comfortable</strong> — the
          classic indie mistake is €0.99. Users who pay are buying the
          outcome, not the code; €4&ndash;10/month or
          €20&ndash;50/year is normal for a focused utility. You can
          always discount; raising is harder.
        </li>
        <li>
          <strong>Trials</strong> — free trial on the annual plan is the
          standard conversion engine. Send a &ldquo;trial ends
          tomorrow&rdquo; notification — it reduces surprise-charge
          refunds and builds trust.
        </li>
        <li>
          <strong>Test one thing at a time</strong> — price, trial
          length, paywall placement. RevenueCat experiments make this
          safe. Small sample sizes lie; let tests run.
        </li>
      </ul>

      <hr />

      <h2>5. The honest math</h2>
      <p>Model any app idea in one line:</p>
      <pre><code>{`monthly revenue ≈ installs/mo × paywall view rate × trial start rate
                  × trial→paid rate × price × (1 − store cut)`}</code></pre>
      <p>Plugging in typical mid-range numbers:</p>
      <pre><code>{`3000 installs/mo × 60% see paywall × 8% start trial
  × 40% convert × €30/yr ≈ €1730/yr new ARR per month of installs
  → ~€145 MRR added per month, compounding minus churn`}</code></pre>
      <ul>
        <li>
          Benchmarks to sanity-check yourself (from RevenueCat&rsquo;s
          yearly State of Subscription Apps report): median
          install→paid conversion is low single digits; trial→paid
          ~30&ndash;45%; most apps churn heavily in month one. The
          median app makes very little — the top decile makes nearly
          all the money.
        </li>
        <li>
          Implication: <strong>installs and retention are the
          bottleneck, not the paywall</strong> — which is why the
          marketing page precedes this one.
        </li>
        <li>
          &ldquo;Extra money&rdquo; (€100&ndash;1000/month) is a very
          achievable outcome for a focused niche app sustained for a
          year. Life-changing money usually takes several attempts,
          a hit, or a portfolio. Plan runway and motivation
          accordingly.
        </li>
      </ul>

      <h2>6. Operating the money machine</h2>
      <ul>
        <li>
          <strong>Watch four numbers</strong> — MRR, trial→paid
          conversion, monthly churn, refund rate. Everything else is
          commentary.
        </li>
        <li>
          <strong>Reduce churn mechanically</strong> — win-back offers
          on cancel intent, pause instead of cancel, annual plans
          (churn is per-renewal, so fewer renewals = less churn),
          and above all: keep delivering value visibly (what did the
          user get this month?).
        </li>
        <li>
          <strong>Handle the sad paths</strong> — billing grace periods
          (card failures are ~10&ndash;20% of &ldquo;churn&rdquo;),
          restore purchases on reinstall, entitlement checks that fail
          open briefly rather than locking a paying user out offline.
        </li>
        <li>
          <strong>Don&rsquo;t dark-pattern</strong> — hidden
          auto-renewals and impossible cancels get refunds, one-stars,
          and increasingly, regulator attention (EU especially). Easy
          cancellation correlates with willingness to resubscribe.
        </li>
      </ul>

      <hr />

      <h2>Sources &amp; further reading</h2>
      <ul>
        <li>
          <a
            href="https://www.revenuecat.com/docs/getting-started/installation/reactnative"
            target="_blank"
            rel="noreferrer"
          >
            RevenueCat — React Native / Expo SDK docs
          </a>
        </li>
        <li>
          <a
            href="https://www.revenuecat.com/state-of-subscription-apps/"
            target="_blank"
            rel="noreferrer"
          >
            State of Subscription Apps report
          </a>{' '}
          — the benchmark dataset for every number in section 5.
        </li>
        <li>
          <a
            href="https://developer.apple.com/app-store/small-business-program/"
            target="_blank"
            rel="noreferrer"
          >
            Apple Small Business Program
          </a>{' '}
          (apply!) and{' '}
          <a
            href="https://support.google.com/googleplay/android-developer/answer/112622"
            target="_blank"
            rel="noreferrer"
          >
            Play service fees
          </a>
        </li>
        <li>
          <a
            href="https://developer.apple.com/in-app-purchase/"
            target="_blank"
            rel="noreferrer"
          >
            Apple In-App Purchase docs
          </a>{' '}
          — for the concepts even if RevenueCat does the work.
        </li>
        <li>
          <a
            href="https://www.subclub.com/"
            target="_blank"
            rel="noreferrer"
          >
            Sub Club podcast
          </a>{' '}
          — practitioners on subscription growth; the best ongoing
          education in this niche.
        </li>
      </ul>

      <hr />

      <p className="text-white/50 text-sm">
        Monetization is a system you tune for months, not a switch you
        flip at launch. Ship with the paywall in, measure, and iterate —
        the roadmap on the foundations page ties the whole loop together.
      </p>
    </>
  )
}
