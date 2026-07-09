import type { RecommendedInput, ReviewInput } from "@/api/pwas";

export const PREVIEW_DEFAULT_APP_NAME = "Example";
export const PREVIEW_DEFAULT_PUBLISHER = "PWA Constructor";
export const PREVIEW_DEFAULT_AGE_RATING = "18+";
export const PREVIEW_DEFAULT_CATEGORY = "Games";
export const PREVIEW_DEFAULT_CATEGORY_POSITION = "№1";
export const PREVIEW_DEFAULT_RATING = 4.5;
export const PREVIEW_DEFAULT_RECOMMENDED_RATING = 4.8;
export const PREVIEW_DEFAULT_WHATS_NEW_VERSION = "1.0";
export const PREVIEW_DEFAULT_WHATS_NEW_RELEASE = "1w ago";
export const PREVIEW_DEFAULT_INSTALL_TAGLINE =
  "More than 8,000 games on your smartphone";

export function previewDefaultDescription(
  appName = PREVIEW_DEFAULT_APP_NAME,
): string {
  return `${appName} – more than 8000 games in your smartphone. The ${appName} mobile application offers everything for a bright game.`;
}

export function resolveRecommendedRating(
  app: Pick<RecommendedInput, "rating">,
): number {
  return app.rating ?? PREVIEW_DEFAULT_RECOMMENDED_RATING;
}

export function previewDefaultAndroidDescription(
  appName = PREVIEW_DEFAULT_APP_NAME,
): string {
  const brand = appName.toUpperCase();
  return `${brand} – more than 8000 games in your smartphone

The ${brand} mobile application offers everything for a bright game:
- Slots – from classics to modern 3D machines with bonuses.
- Live casino – roulette, blackjack, baccarat with live dealers.
- Table and fast games – poker, keno, craps and dynamic mini-games.

Bonuses and VIP program
Welcome package for 7 deposits, cashback, no-deposit bonuses and promo codes. Accumulate sevens, increase your level and receive gifts.

Replenishment and payments
Visa, MasterCard, Privat24, Monobank, Apple Pay, Google Pay. Turbo withdrawal – receive winnings to the card in 7 seconds – 10 minutes, 24/7.

License and security
${brand} operates under the KRAIL license, guarantees fair play and supports the principles of responsible gambling (21+).

24/7 Support
Chat, email or hotline – we are always in touch.`;
}

export const PREVIEW_DEFAULT_DEMO_REVIEW: ReviewInput = {
  author_name: "Dmitry Sydorenko",
  avatar_url: "",
  review_date: "02.03.26",
  rating: 5,
  title: "Nice app",
  text: "I have been using this app for several months. I like everything, but there is one problem — sometimes payments are not processed the first time.",
  helpful_count: 0,
  likes_count: 0,
  reply_author: "",
  reply_date: "",
  reply_text: "",
  sort_order: 0,
};

export const DEFAULT_ANDROID_REVIEWS: ReviewInput[] = [
  {
    author_name: "Dmitry Sydorenko",
    avatar_url: "",
    review_date: "31.04.2026",
    rating: 4,
    title: "",
    text: "I have been using this app for several months. I like everything, but there is one problem — sometimes payments are not processed the first time.",
    helpful_count: 12,
    likes_count: 0,
    reply_author: "",
    reply_date: "",
    reply_text: "",
    sort_order: 0,
  },
  {
    author_name: "Dmitry Sydorenko",
    avatar_url: "",
    review_date: "31.04.2026",
    rating: 4,
    title: "",
    text: "The payment has not been processed for the third time. I contacted support, they promised to fix it, but the problem remains.",
    helpful_count: 8,
    likes_count: 0,
    reply_author: "",
    reply_date: "",
    reply_text: "",
    sort_order: 1,
  },
  {
    author_name: "Anna K.",
    avatar_url: "",
    review_date: "28.04.2026",
    rating: 5,
    title: "",
    text: "Wow. I just won 80,000 UAH. Everything works great, withdrawals are fast. Highly recommend!",
    helpful_count: 24,
    likes_count: 0,
    reply_author: "",
    reply_date: "",
    reply_text: "",
    sort_order: 2,
  },
];
