export const COLLECTIONS = {
  USERS: 'users',
  FRUITS: 'fruits',
  CATEGORIES: 'categories',
  COCKTAILS: 'cocktails',
  ORDERS: 'orders',
  CHATS: 'chats',
  CONVERSATIONS: 'conversations',
  SETTINGS: 'settings',
  KPAY_TRANSACTIONS: 'kpay_transactions',
  PROGRAMS: 'programs',
  USER_PROGRAMS: 'user_programs',
  EVENTS: 'events',
  CAPITAL_APPLICATIONS: 'fys_capital_applications',
} as const;

// Sous-collection profil santé, chemin: users/{uid}/profile/main
export const PROFILE_DOC_ID = 'main';

// ── Pricing defaults (XAF) — surchargés par settings/pricing en Firestore ─────
/** @deprecated Préférer PricingSettings.bottle500mlBase via getPricingSettings() */
export const BASE_COCKTAIL_PRICE = 1500;
/** @deprecated Préférer PricingSettings.deliveryFee via getPricingSettings() */
export const DELIVERY_FEE = 500;

