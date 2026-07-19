import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'App Backend & Data — DevLearnVault',
  description:
    'The data layer for mobile apps: choosing a backend (Supabase, Firebase, custom), auth, local storage from MMKV to SQLite, offline-first sync, and push notifications.',
}

export default function AppBackendAndDataPage() {
  return (
    <>
      <p className="text-xs uppercase tracking-[0.2em] text-white/40">
        App Dev · Backend &amp; Data · Est. reading time ~30 min
      </p>
      <h1>App Backend &amp; Data</h1>
      <p className="text-white/60">
        Every app answers four questions: where does data live on the
        server, where does it live on the device, how do users prove who
        they are, and how do you reach users when the app is closed. This
        page gives you a defensible default for each.
      </p>

      <hr />

      <h2>1. Do you even need a backend?</h2>
      <p>
        Cheapest backend is none. A surprising number of successful indie
        apps are <strong>local-first, single-device</strong>: data in
        SQLite on the phone, no accounts, no servers, no GDPR data-processor
        headaches, works offline by construction. Habit trackers,
        calculators, journals, timers can all ship this way — add
        cloud sync later as a paid feature.
      </p>
      <p>You need a backend when you need any of:</p>
      <ul>
        <li>accounts and multi-device sync</li>
        <li>social/shared data between users</li>
        <li>server-side logic or secrets (calling AI APIs, webhooks)</li>
        <li>content you update without app releases</li>
      </ul>

      <h2>2. Backend-as-a-Service: the indie default</h2>
      <p>
        Running your own API + database + auth is a second full-time job.
        BaaS platforms package it:
      </p>
      <ul>
        <li>
          <strong>Supabase</strong> — hosted <strong>Postgres</strong>{' '}
          with auto-generated APIs, auth, realtime subscriptions, file
          storage, and edge functions. You keep real SQL and can take your
          database anywhere later. <em>Recommended default</em> for
          relational-shaped data (most apps).
        </li>
        <li>
          <strong>Firebase</strong> — Google&rsquo;s suite: Firestore
          (NoSQL document DB), Auth, Cloud Functions, and FCM (the push
          backbone everyone uses anyway). Superb realtime and offline
          cache; the cost is NoSQL data modeling, which punishes
          relational data and makes migrations awkward.
        </li>
        <li>
          <strong>Convex</strong> — newer, TypeScript-end-to-end reactive
          backend; queries are typed server functions that live-update the
          client. Wonderful DX for realtime-heavy apps.
        </li>
        <li>
          <strong>Your own API</strong> — a Next.js/Hono/Fastify service
          + Postgres. Maximum control; do it when you have server-side
          product logic anyway (e.g. an AI backend), or defer it.
        </li>
      </ul>
      <p>
        Decision shortcut: relational data or unsure →{' '}
        <strong>Supabase</strong>. Chat-like realtime everything →{' '}
        <strong>Convex</strong> or Firestore. Already deep in Google
        ecosystem → Firebase.
      </p>

      <h3>Talking to it: TanStack Query owns the wire</h3>
      <p>
        Whatever the backend, put every server read/write behind{' '}
        <strong>TanStack Query</strong>. It gives you caching, loading and
        error states, retries, pagination, pull-to-refresh integration,
        refetch-on-app-focus, and optimistic updates — the exact
        boilerplate you&rsquo;d otherwise hand-write badly.
      </p>
      <pre><code>{`const { data, isPending, refetch } = useQuery({
  queryKey: ['habits', userId],
  queryFn: () => supabase.from('habits').select('*').eq('user_id', userId)
    .then(({ data, error }) => { if (error) throw error; return data }),
})

const addHabit = useMutation({
  mutationFn: (h: NewHabit) => supabase.from('habits').insert(h),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['habits', userId] }),
})`}</code></pre>

      <hr />

      <h2>3. Auth without tears</h2>
      <ul>
        <li>
          <strong>Use your BaaS&rsquo;s auth</strong> — Supabase Auth /
          Firebase Auth handle passwords, magic links, OAuth, and token
          refresh. Never hand-roll password storage.
        </li>
        <li>
          <strong>Offer Apple + Google sign-in</strong> — one-tap native
          sheets convert far better than email forms on mobile. Apple
          rule that bites people: if you offer any third-party login
          (Google), you <em>must</em> also offer Sign in with Apple.
        </li>
        <li>
          <strong>Store tokens in secure storage</strong> —{' '}
          <code>expo-secure-store</code> (Keychain/Keystore), not
          AsyncStorage. Supabase&rsquo;s client accepts a custom storage
          adapter for exactly this.
        </li>
        <li>
          <strong>Delay the signup wall</strong> — let users experience
          the app first; ask for an account when there&rsquo;s something
          to save. Also: Apple requires <strong>account deletion</strong>{' '}
          inside the app if you offer account creation — build it before
          review, not after rejection.
        </li>
        <li>
          <strong>Authorize on the server</strong> — Supabase&rsquo;s{' '}
          <strong>Row Level Security</strong> policies (or your API&rsquo;s
          middleware) are the real gate. Client-side checks are UI sugar.
        </li>
      </ul>

      <hr />

      <h2>4. On-device storage: the four tiers</h2>
      <pre><code>{`Need                          Tool
----                          ----
Small key-value (settings,    react-native-mmkv  (sync, ~30x faster
  flags, cache markers)         than AsyncStorage)
Secrets (tokens, keys)        expo-secure-store
Structured/queryable data     expo-sqlite + Drizzle ORM
Big reactive offline dataset  WatermelonDB / Realm (heavier, rarely
                                needed at indie scale)`}</code></pre>
      <ul>
        <li>
          <strong>MMKV</strong> — synchronous reads mean no loading
          flicker for settings/theme on startup. Zustand has a persist
          middleware that plugs into it in three lines.
        </li>
        <li>
          <strong>SQLite</strong> — the workhorse of local-first apps.{' '}
          <code>expo-sqlite</code> plus <strong>Drizzle ORM</strong> gets
          you typed queries and migrations; there&rsquo;s a Drizzle Studio
          plugin to inspect the DB on-device during development.
        </li>
        <li>
          <strong>AsyncStorage</strong> — the legacy default you&rsquo;ll
          see in old tutorials. Fine, but MMKV is better in every axis;
          new projects shouldn&rsquo;t start on it.
        </li>
      </ul>

      <h2>5. Offline-first &amp; sync</h2>
      <p>
        Design rule: <strong>render from local, sync in background.</strong>{' '}
        The app reads its own local store (SQLite or the TanStack Query
        cache) and never blocks the UI on the network.
      </p>
      <ul>
        <li>
          <strong>Tier 1 — cached reads</strong>: TanStack Query +
          persister (storing its cache in MMKV) makes previously-seen data
          available offline for free. This alone covers content apps.
        </li>
        <li>
          <strong>Tier 2 — queued writes</strong>: writes go to the local
          store immediately (optimistic), a mutation queue drains when
          connectivity returns (<code>onlineManager</code> +{' '}
          <code>@react-native-community/netinfo</code>).
        </li>
        <li>
          <strong>Tier 3 — real sync engines</strong>: conflict
          resolution across devices is genuinely hard (last-write-wins vs
          CRDTs). If your product is collaborative-offline, reach for
          purpose-built tech — WatermelonDB sync, PowerSync,
          ElectricSQL — instead of inventing your own.
        </li>
      </ul>
      <p>
        Honest advice: most indie apps only need tiers 1–2. Don&rsquo;t
        build a sync engine for a habit tracker.
      </p>

      <hr />

      <h2>6. Push notifications</h2>
      <p>
        The only channel that reaches users when the app is closed — and
        the fastest way to get uninstalled when abused.
      </p>
      <ul>
        <li>
          <strong>Plumbing</strong> — Apple&rsquo;s APNs and
          Google&rsquo;s FCM deliver the messages.{' '}
          <strong>expo-notifications</strong> + Expo&rsquo;s push service
          wraps both behind one API and one token type; you send pushes
          with a single HTTP call or from your backend.
        </li>
        <li>
          <strong>Two kinds</strong> — <em>remote</em> (from your server:
          &ldquo;your order shipped&rdquo;) and <em>local/scheduled</em>{' '}
          (on-device: &ldquo;daily reminder at 8am&rdquo; — no server
          needed, great for local-first apps).
        </li>
        <li>
          <strong>Ask at the right moment</strong> — never on first
          launch. Ask after the user does the thing notifications would
          enhance (&ldquo;Want a reminder for this habit?&rdquo;), ideally
          with your own pre-prompt before burning the one real OS prompt.
          iOS opt-in rates hover ~50% and each prompt is precious.
        </li>
        <li>
          <strong>Deep-link every notification</strong> — tapping it
          should land on the relevant screen, not the home screen. Expo
          Router&rsquo;s linking handles this.
        </li>
      </ul>

      <hr />

      <h2>7. Reference architectures</h2>
      <h3>Local-first utility (no backend)</h3>
      <pre><code>{`UI → Zustand (persist→MMKV) + expo-sqlite/Drizzle
   → local scheduled notifications
   → RevenueCat for the paywall
Ships in weeks. Zero server cost. Sync = later, paid feature.`}</code></pre>
      <h3>Synced product (accounts + multi-device)</h3>
      <pre><code>{`UI → TanStack Query (persisted cache) → Supabase
        auth: Supabase Auth (Apple/Google) → expo-secure-store
        authz: Row Level Security
        push: expo-notifications ← Supabase Edge Function triggers
        payments: RevenueCat (webhook → Supabase to store entitlement)`}</code></pre>

      <hr />

      <h2>Sources &amp; further reading</h2>
      <ul>
        <li>
          <a
            href="https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native"
            target="_blank"
            rel="noreferrer"
          >
            Supabase — Expo React Native quickstart
          </a>
        </li>
        <li>
          <a
            href="https://tanstack.com/query/latest/docs/framework/react/react-native"
            target="_blank"
            rel="noreferrer"
          >
            TanStack Query — React Native guide
          </a>{' '}
          (app-focus refetching, online manager, persister)
        </li>
        <li>
          <a
            href="https://docs.expo.dev/versions/latest/sdk/sqlite/"
            target="_blank"
            rel="noreferrer"
          >
            expo-sqlite docs
          </a>{' '}
          and{' '}
          <a
            href="https://orm.drizzle.team/docs/connect-expo-sqlite"
            target="_blank"
            rel="noreferrer"
          >
            Drizzle + Expo
          </a>
        </li>
        <li>
          <a
            href="https://docs.expo.dev/push-notifications/overview/"
            target="_blank"
            rel="noreferrer"
          >
            Expo push notifications overview
          </a>
        </li>
        <li>
          <a
            href="https://github.com/mrousavy/react-native-mmkv"
            target="_blank"
            rel="noreferrer"
          >
            react-native-mmkv
          </a>
        </li>
      </ul>

      <hr />

      <p className="text-white/50 text-sm">
        Data layer sorted — next comes the part nobody warns you about:
        actually getting the thing into the App Store and Play Store.
      </p>
    </>
  )
}
