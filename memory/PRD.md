# Astro Mantra — UI Phase

Premium "Royal Purple + Gold" astrology mobile app for React Native (Expo Router, TypeScript). UI-only — no backend, auth, or payments yet (to be added in next phases).

## Tech
- Expo SDK 54 + Expo Router (file-based) + TypeScript
- Theme: PlayfairDisplay + Manrope, `#0A0512` velvet bg, `#D4AF37` matte gold
- `@expo/vector-icons` (Ionicons, MaterialCommunityIcons)
- `expo-linear-gradient`, `expo-image`, `react-native-safe-area-context`
- Reusable component library at `src/components/` (Button, Card, Input, ChipRow, AstrologerCard, BottomTabBar, ScreenHeader, ZodiacBadge, SectionHeader, EmptyState)
- Centralised dummy data at `src/data/` (zodiac, services, astrologers, reports, festivals, chats, transactions)
- Theme tokens at `src/theme/index.ts`

## Screens (file-based routes)
1. `/` — Splash (animated cosmic ring + Astro Mantra brand, auto-redirects to `/onboarding`)
2. `/onboarding` — 3-slide carousel with parallax mystical imagery + CTA
3. `/login` — Bottom-sheet phone-number input with social CTAs (UI only)
4. `/home` — Sticky header with wallet, daily horoscope card + zodiac selector, Bento services grid, live astrologers carousel, top-rated astrologers list, festival cards
5. `/call` — Astrologer list with search, category chip row, sort, full astrologer cards
6. `/chat` — Chat threads + call history toggle with unread badges
7. `/reports` — Two-column reports grid with tags, pricing, buy CTA
8. `/profile` — User card, stats, grouped settings menu
9. `/kundali` — Birth chart form (name, gender, DOB, ToB, PoB) with preview chart
10. `/match-making` — Two-person Ashtakoot form with bar-chart compatibility preview
11. `/astrologer/[id]` — Parallax avatar profile, tags, reviews, sticky chat/call CTAs
12. `/wallet` — Balance card, quick recharge presets, transaction list

## Navigation
- `_layout.tsx` is a Stack with all routes
- Custom `BottomTabBar` mounted on tab screens (Home, Live, Chat, Reports, Profile), gold-active, kebab-case `testID`s

## Next Phases (not yet built)
1. Backend (FastAPI + Mongo) with auth (OTP / Emergent Google)
2. Real astrology engine (kundali generation, Ashtakoot)
3. Wallet payment integration (Stripe / Razorpay)
4. Chat + call (Socket.io / Twilio / WebRTC)
5. Real reports PDF generation

## Mocked
The entire app is currently mocked — all data is sourced from `src/data/*`. Wallet, chat, calls, kundali, reports are visual-only with no real API calls.
