# Centry AI — Design spec (Nov 2026 redesign)

Source of truth: Figma file `9ZWyz6ZxFwfeE9qDYeOoG6` (Page 1)
- Landing Light: frame **"Centry AI Light"** `1338:33314`
- Landing Dark: frame **"Centry AI Dark New"** `1113:5767`
- App screens (Dark only): component set **"App / Home"** `1249:6100`
- Colour roles board: frame **"Centry AI — Colour roles"**

> The code in `src/styles/tokens.css` still holds the **old** system (indigo brand, navy dark, Geist,
> Instrument Serif). Replace it with the values below. Layouts of most sections are unchanged —
> update tokens first, then only the sections listed under "Sections that changed layout".

---

## 1. Global rules
- **Colour has one job each.** White (dark) / brand blue (light) = act · coral = zombie / warn · mint = success / money saved.
- **Brand gradient Sky → Azure** (`#7DD8FF → #2F7BFF`) only on the logo, splash and empty-state art in the app. On the landing page Light theme, brand blue is also the CTA colour.
- **No purple / indigo anywhere.**
- **No "AI slop":** no ALL-CAPS + wide letter-spacing eyebrows, no serif-italic accent words, no glows leaking outside cards, no star fields.
- Sample data must match between landing and app (see §7).

---

## 2. Colour

### Landing — Light (`.theme-light`)
| Token | Value |
|---|---|
| Page background | `#F6F6F7` |
| Card surface | `#FFFFFF`, border `#000000 @7%`, radius 16, shadow `0 1 2 rgba(0,0,0,.04), 0 12 32 rgba(0,0,0,.05)` |
| Ink (headings) | `#0A0A0C` · hero H1 = linear `#0A0A0C → #44474F` (top→bottom) |
| Ink 2 (body/lede) | `#5C5F69` |
| Ink 3 (muted / descriptions) | `#6E717B` |
| Eyebrow | `#8B8E97` |
| Fill (chips, subtle) | `#0A0A0C` at 3–8% |
| **Brand / primary CTA** | linear `#5AAEFF → #2F7BFF`, shadow `0 6 16 rgba(47,123,255,.28)`, inset `0 1 0 rgba(255,255,255,.28)`, text `#FFFFFF` |
| Zombie text | `#E5484D` (chip text) |
| Success | `#059669` |

### Landing — Dark (`.theme-dark`)
| Token | Value |
|---|---|
| Page background | `#060606` (app BG `#080808`) |
| Card surface | linear `#121317 (0–14%) → #0B0C0E`, border linear `#FFFFFF @16% → @4% → 0`, radius 10 |
| Ink (headings) | `#FFFFFF` · hero H1 = linear `#FFFFFF → #C7C9D1` |
| Ink 2 (lede) | `#ACAFB9` |
| Ink 3 / eyebrow | `#6E717B` |
| Fill (chips, subtle) | `#FFFFFF` at 2–14% |
| **Primary CTA** | `#FFFFFF`, text `#09090B` (no gradient) |
| Zombie | `#FF6B5A` |
| Success | `#34D399` (landing) / `#5EE0A8` (app) |

### App (Dark only) — from "Colour roles"
| Role | Value | Used for |
|---|---|---|
| Primary action | `#FFFFFF`, text `#0A0A0B` | Login, Add subscription, "Scan Gmail with AI", Next/Continue, Save |
| Secondary | `#FFFFFF @8%`, text `#F2F2F2` | Add manually, Cancel, Skip, chips, View all |
| Destructive / zombie | `#FF6B5A`, tint 12% | Cancel sub, Delete, zombie badge |
| Success / money saved | `#5EE0A8`, tint 12% | Saved $X, Paid |
| Brand moment | `#7DD8FF → #2F7BFF` | Logo, splash, empty state — **never on buttons** |
| Background / Surface / Elevated | `#0A0A0C` / `#141416` / `#1C1C1E` | |
| Text / Text 2 / Text 3 | `#F2F2F2` / `#8E8E93` / `#6E6E73` | |
| Divider | `#FFFFFF @6%` | |

---

## 3. Typography
Fonts: **Plus Jakarta Sans** (headings, big numbers) · **Inter** (UI + body) · **JetBrains Mono** (small figure labels only).
Remove Geist and Instrument Serif.

| Role | Font | Size / line-height | Tracking |
|---|---|---|---|
| Hero H1 | Plus Jakarta Sans SemiBold 600 | 64 / 68 | −3.5% |
| Section H2 | Plus Jakarta Sans SemiBold 600 | 48 / 50 | −2.5% |
| Stats H2 (inside panel) | Plus Jakarta Sans SemiBold 600 | 56 / 104% | −2.5% |
| Step / card H3 | Plus Jakarta Sans Medium 500 | 28 / 32 | −1.5% |
| Big stat number | Plus Jakarta Sans Medium 500 | 84 / 100% (hero stat $47: 176) | −3.5% (−4.5% at 176) |
| Step numeral (decor) | Plus Jakarta Sans Light 300 | 440 | −3.5%, gradient fade |
| Lede | Inter Regular 400 | 21 / 27 | 0 |
| Body | Inter Regular 400 | 16 / 150% | 0 |
| Eyebrow | Inter Medium 500 | 14 | 0 — sentence case, never uppercase |
| Labels / buttons | Inter Semi Bold 600 | 13–16 | −1% |
| Store badge label | Inter Semi Bold 600 | 21 | −0.2px |
| App screens | Inter | 13–17 UI, titles SemiBold 17 | −1% |

---

## 4. Components (landing)
- **Nav "Download app"**: h44, pill (999). Light = brand gradient (above). Dark = white, text `#09090B`.
- **Google Play badge**: h54, pill. Light = `#0A0A0C` + shadow `0 6 16 rgba(0,0,0,.12)` + inset top highlight 14%. Dark = `#FFFFFF`, text `#080808`.
- **App Store badge (coming soon)**: h54, pill. Light = `#000 @3%` + border `#000 @14%`. Dark = `#FFF @4%` + border `#FFF @30%`.
- **Chip**: h29, radius 14.5, Inter SemiBold 13. Light fill `#000 @5%`; Dark fill `#F5F5F5 @7%`. Zombie chip text = zombie colour. "+1 more" chip = neutral chip with Ink 3 text.
- **Price tag (zombie)**: coral pill, white text (e.g. `−$12.99`).
- **Brand icon tile**: 3D tile (thickness + face + gloss), 72px on CTA, 36px in inbox rows. Use the same tile art everywhere.

## 5. Glows (inside cards only — clipped by the card)
Each is a solid colour layer masked by a radial alpha gradient
`white 100% → 45% @35% → 12% @70% → 0 @100%`.
- **Cool** — Light: `#2F7BFF @22%` · Dark: `#DEE8FF @22%`
- **Warm** — both: `#FFBA70 @45%` (used behind zombie / money moments, e.g. $47)

## 6. App atmosphere (Dark app screens)
- Everyday screens (Home, Analytics, Calendar, Settings, Scan results): BG `#080808` + grain + **neutral top shade** — linear top→bottom `#202125 → #161719 @75% (35%) → #0D0D0E @30% (70%) → transparent`, ~380px tall. No stars, no blue glow.
- Signature screens (Welcome, Upgrade to Pro): **vortex** — soft blurred spiral of the card colours (sky `#7DD8FF`, teal `#14C2B3`, azure `#2F7BFF`, rose `#FF3D8C`, coral `#FF6B59`, amber `#FFB861`), blur ~48, soft dark core, eased fade to black before the headline.

---

## 7. Sample data (must match landing + app)
- 8 subscriptions, **$86.94/mo** · "Read 312 receipts from the last 12 months" · today = 24 Nov 2026
- Zombies (3): Headspace $12.99 (not opened 91 days, renews Nov 30) · Midjourney $10.00 (47 days) · Duolingo $6.99 (62 days) → **$359.76/yr** ($29.98/mo)
- Active (5): Netflix $15.49 (renews Nov 28) · YouTube Premium $13.99 · Disney+ · Spotify $10.99 (renews Dec 1) · iCloud+
- Free = 3 subscriptions, manual add only (inbox scan is Pro) · Pro = $7.99/mo or $59.99/yr, 7-day free trial
- Zombie definition: "A zombie is a subscription you stopped using but still pay for."

---

## 8. Sections that changed layout (do these after tokens)
| Section | Code file | Figma (Light / Dark) | What changed |
|---|---|---|---|
| Stats "Small leaks. Big savings." | `src/sections/Stats.astro` | Light `1469:13099` (container v2) / Dark: not yet | Heading moves inside the panel, left-aligned. Hero stat **$47** at 176px on the right with chips. Hairline divider, then 3 footnote stats (90+, 18, 0) at 60px in columns. |
| AI Inbox Scanner | `src/sections/InboxScanner.astro` | Light card `1380:9338` / Dark card `1158:5309` | Rows = Duolingo, Spotify (found, corners + price), **Headspace** (being read), Netflix + YouTube (raw, faded). Beam: crisp brand-blue line, glow band trailing **above** the line (eased fade, no hard edge, no glow below), twinkling 4-point sparkles, "Reading 3 of 5" solid-blue pill attached at the line start. |
| Get the app (CTA) | `src/sections/GetTheApp.astro` | card Light `1386:11355` / Dark `1170:5299` | Icons: left Netflix, Headspace (−$12.99), Spotify + "+1 more"; right Midjourney (−$10.00), Duolingo (−$6.99), YouTube Premium + "+1 more". Coral dotted lines to all 3 zombies. No HBO Max / Prime Video. |
| Footer | `src/sections/Footer.astro` | Light "Footer" | Receipt-printer concept (tap apps you pay for → bill prints → cut the zombies). |

### Scanner animation (from the reference video)
1. Beam moves down row by row; the row being read sits under the trailing glow band.
2. When a row is read its raw subject is replaced: receipt → "Subscription · renews <date>" + price tag + scan corners; non-receipts are never shown (we only read receipts).
3. The last zombie row turns coral ("Zombie · unused …", "Forgotten" tag).
4. Pill "Scanning receipts" → "3 subscriptions found"; toast "N receipts so far" counts up.
5. Sparkles twinkle (staggered opacity pulses), concentrated near the line.

## 9. Suggested order for Claude Code (keeps token use low)
1. Rewrite `src/styles/tokens.css` + fonts from §2–§3 (one session).
2. One section per session from §8, giving Claude the section screenshot + its Figma node id.
3. Animations last.

---

## 10. Section build queue (Figma node ids)
Work top to bottom, one section per Claude Code session. Paste the Light + Dark screenshots
(Figma: select the section → Shift+Cmd+C "Copy as PNG") into the chat with the prompt.

| # | Section | Code file | Figma Light | Figma Dark |
|---|---|---|---|---|
| 1 | Hero (+ phone screen, icon pile: no HBO Max / Prime Video) | `Hero.astro`, `HeroScene.astro` | `1338:33315` | `1113:5768` |
| 2 | Stats | `Stats.astro` | `1374:9324` | `1113:6404` (old layout — use Light layout with dark tokens) |
| 3 | How it works | `HowItWorks.astro` | `1375:9324` | `1113:6486` |
| 4 | Features (bento) | `Features.astro` | `1377:9324` | `1113:6551` |
| 5 | Inbox scanner + Zombie | `InboxScanner.astro`, `ZombieAlert.astro` | `1380:9324` | `1158:5299` |
| 6 | App preview | `AppPreview.astro` | `1381:9324` | `1113:7044` |
| 7 | Privacy | `Privacy.astro` | `1382:10663` | `1113:7304` |
| 8 | Pricing | `Pricing.astro` | `1383:10663` | `1113:7346` |
| 9 | FAQ | `FAQ.astro` | `1384:10663` | `1113:7489` |
| 10 | Get the app (CTA) | `GetTheApp.astro` | `1386:10663` | `1113:7548` |
| 11 | iPhone waitlist | `Waitlist.astro` (split email input style from App Store badge) | `1387:10663` | `1113:8229` |
| 12 | Footer (receipt printer) | `Footer.astro` | `1389:10663` | `1398:10663` |
| 13 | Animations (scanner, sparkles, scroll) | — | see §8 | |
