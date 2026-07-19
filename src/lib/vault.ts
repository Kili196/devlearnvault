export interface VaultEntry {
  slug: string
  title: string
  description: string
  tags: string[]
  addedAt: string
}

export const vaultEntries: VaultEntry[] = [
  {
    slug: 'mobile-app-foundations',
    title: 'Mobile App Foundations',
    description:
      'The theory layer for app development: native vs cross-platform, how mobile differs from web, app architecture and lifecycle, performance and security basics, and the realistic indie roadmap.',
    tags: ['app-dev', 'mobile', 'architecture', 'foundations'],
    addedAt: '2026-07-19',
  },
  {
    slug: 'react-native-core',
    title: 'React Native Core',
    description:
      'React Native for React developers: the New Architecture (JSI, Fabric, Hermes), core components, Flexbox styling, Expo Router navigation, Reanimated, and the modern default library stack.',
    tags: ['app-dev', 'react-native', 'react', 'mobile'],
    addedAt: '2026-07-19',
  },
  {
    slug: 'expo-in-practice',
    title: 'Expo in Practice',
    description:
      'The Expo toolchain end to end: Expo Go vs development builds, config plugins and prebuild, EAS Build/Submit/Update, over-the-air updates, and the everyday workflow from create-expo-app to the stores.',
    tags: ['app-dev', 'expo', 'react-native', 'tooling'],
    addedAt: '2026-07-19',
  },
  {
    slug: 'app-backend-and-data',
    title: 'App Backend & Data',
    description:
      'The data layer for mobile apps: choosing Supabase/Firebase/none, auth done right, local storage from MMKV to SQLite, offline-first patterns, and push notifications.',
    tags: ['app-dev', 'backend', 'supabase', 'offline-first', 'data'],
    addedAt: '2026-07-19',
  },
  {
    slug: 'app-store-publishing',
    title: 'App Store Publishing',
    description:
      'Shipping to the App Store and Google Play: developer accounts, Google’s closed-testing requirement, TestFlight, review guidelines, the rejections indies actually hit, and release strategy.',
    tags: ['app-dev', 'shipping', 'app-store', 'google-play'],
    addedAt: '2026-07-19',
  },
  {
    slug: 'app-marketing-aso',
    title: 'App Marketing & ASO',
    description:
      'How apps get users: App Store Optimization, screenshots that convert, ratings strategy, short-form video and build-in-public, paid acquisition math, and the analytics loop.',
    tags: ['app-dev', 'marketing', 'aso', 'growth'],
    addedAt: '2026-07-19',
  },
  {
    slug: 'app-monetization',
    title: 'App Monetization',
    description:
      'Earning money with apps: business models compared, store fees, RevenueCat subscriptions, paywall and pricing craft, and the honest math of indie app income.',
    tags: ['app-dev', 'monetization', 'subscriptions', 'business'],
    addedAt: '2026-07-19',
  },
  {
    slug: 'ai-basics',
    title: 'AI Basics',
    description:
      'The full mental map of modern AI — from what "learning" actually means, through neural nets and transformers, to LLMs, prompting, alignment, and where to go next.',
    tags: ['ai', 'machine-learning', 'llm', 'foundations'],
    addedAt: '2026-07-05',
  },
]
