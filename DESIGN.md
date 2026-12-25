# DESIGN.md — Tashika & Kaushal Wedding Invitation

*Design system & motion specification governed by the **Moonlit Inlay** philosophy ([`design/PHILOSOPHY.md`](./design/PHILOSOPHY.md)) and constrained strictly by [`PROJECT.md`](./PROJECT.md).*

---

## 1. Colour Tokens & Four Skies

Core architectural inks and surfaces are fixed from `PROJECT.md`. All body text maintains strict contrast: **pool on marble** (`#1F4A48` on `#F7F2E7`, contrast ≈ 8.9:1) or **marble on pool / moonlight** (`#F7F2E7` on `#1F4A48` / `#102E33`, contrast ≈ 8.9:1 to 13.6:1). Antique gold (`#A8843F`) is restricted exclusively to ornament, hairlines, and large display numerals/accents.

### Core Material Tokens
```css
:root {
  /* Core Palette (PROJECT.md) */
  --marble: #F7F2E7;        /* Carved Makrana marble ground */
  --jade: #A9C4BC;          /* Inlaid celadon / garden foliage */
  --pool: #1F4A48;          /* Primary ink & charbagh reflecting water */
  --lotus: #D9929B;         /* Blush lotus pigment & carnelian warmth */
  --gold: #A8843F;          /* Antique gold — ornament & large type ONLY */

  /* Supporting depth derivatives */
  --pool-deep: #153634;     /* Desktop backdrop edge */
  --gold-hairline: rgba(168, 132, 63, 0.44);
  --jade-inlay: rgba(169, 196, 188, 0.35);
}
```

### The Four Skies (Chronological Scroll Arc)
The entire invitation follows the literal passage of light on **Monday, 18 January 2027** — from dawn arrival to evening *Vidaai* and moonlit stillness:

| Sky | Token(s) | Hex Range | Assigned Scenes |
| :--- | :--- | :--- | :--- |
| **Dawn** | `--sky-dawn-top` → `--sky-dawn-bottom` | `#F7F2E7` → `#E9D5CB` | Hero Arch, Invocations V1–V3, Greeting |
| **Gold** | `--sky-gold` | `#F6E7C4` | Couple Lineage (Bride & Groom), Invitation, Morning/Midday Programme |
| **Dusk** | `--sky-dusk-top` → `--sky-dusk-bottom` | `#B87F86` → `#3C5C63` | Evening Vidaai pivot, Taj Khema Venue threshold |
| **Moonlight** | `--sky-moonlight` | `#102E33` | Eager to Welcome You, Awaiting Your Presence, Children's Wish, Special Request, Sign-Off |

```css
:root {
  /* Four Skies */
  --sky-dawn-top: #F7F2E7;
  --sky-dawn-bottom: #E9D5CB;
  --sky-gold: #F6E7C4;
  --sky-dusk-top: #B87F86;
  --sky-dusk-bottom: #3C5C63;
  --sky-moonlight: #102E33;
}
```

*Contrast guard on Dusk*: Any text seated in the transition between `#B87F86` and `#3C5C63` sits exclusively over the calmer `#3C5C63` lower water band in `--marble` (`#F7F2E7`, contrast ≈ 6.5:1) or over the lighter `#F7F2E7` marble inlay chamber in `--pool` (`#1F4A48`). Never render body prose directly across a mid-value rose-teal seam.

---

## 2. Typography Scale

Phone-first scale designed at `390×844`, fluidly clamped for `360×640` and `430×932`. Body never drops below `16px`.

| Role | Font Family | Weight | Size (clamp) | Line Height | Tracking | Colour Rule |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Couple Names (ONLY)** | `Imperial Script` | 400 | `3.65rem`–`4.85rem` (`58–77px`) | `1.0` | `0.01em` | `--pool` on Dawn/Gold; `--marble` on Moonlight |
| **Ceremonial Numerals / Ampersand** | `Italiana` | 400 | `1.55rem`–`2.6rem` | `1.05` | `0.06em` | `--gold` (large type only) |
| **Section Headings** | `Italiana` | 400 | `1.35rem`–`1.65rem` (`22–26px`) | `1.2` | `0.12em` | `--pool` (light skies) / `--marble` (dark skies) |
| **Date / Programme Times** | `Italiana` | 400 | `1.2rem`–`1.45rem` | `1.25` | `0.09em` | `--pool` (light) / `--gold` if ≥ `24px` / `--marble` (dark) |
| **Sanskrit Verses (V1–V3)** | `Tiro Devanagari Sanskrit` | 400 | `1.02rem`–`1.15rem` (`16.3–18.4px`) | `1.85` | `0.02em` | `--pool` on marble/dawn |
| **Body / Lineage / Addresses** | `Spectral` | 300 / 400 | `16px`–`17px` (min `16px`) | `1.68` | `0.01em` | `--pool` on light / `--marble` on dark |
| **Italic Whispers / Labels** | `Spectral` (italic) | 300 | `16px` (min `16px`) | `1.55` | `0.03em` | `--pool` (85% opacity) / `--marble` (85% opacity) |

Strict rule: `Imperial Script` appears **only** for `Tashika`, `Kaushal`, `Tashika Pandey`, and `Kaushal Tiwari`.

---

## 3. Spacing System

Based on a calm `8px` architectural module with generous courtyard breathing room:

- `--space-xs`: `8px` (between label and line)
- `--space-sm`: `16px` (between lineage lines / verses)
- `--space-md`: `28px` (gutter & micro-group separation)
- `--space-lg`: `48px` (within-scene breathing room)
- `--space-xl`: `80px` (scene-to-scene marble pause)
- `--space-2xl`: `112px` (sky transitions — dawn → gold → dusk → moonlight)
- **Phone column**: `width: 100%; max-width: 430px;` centred over desktop garden backdrop.
- **Horizontal gutter**: `clamp(24px, 7vw, 34px)`.
- **Target density**: No more than one conceptual voice per phone viewport height (`844px`).

---

## 4. Arch Shapes & Architectural Geometry

All arches are drawn from **Agra Mughal architecture** — rendered either in bespoke watercolour plates or crisp hairline SVG paths (never CSS border-radius hacks or cartoon domes).

1. **Multi-Cusped Jharokha (`mehrab`) — Hero & Closing Threshold**
   - 7-lobed scalloped intrados culminating in an ogee apex.
   - Spandrels hold restrained symmetrical jade (`#A9C4BC`) and lotus (`#D9929B`) *pietra dura* tendrils.
   - Single antique gold hairline rim (`1px`) mirroring the carved edge.

2. **Pointed Four-Centred Persian Arch — Venue Frame**
   - Softer, wider arch cradling the *Taj Khema* address, evoking the carved sandstone gateways leading into Tajganj gardens.

3. **Octagonal Chamfered Frame (*Baghdadi Octagon*) — Children's Wish Niche**
   - Echoes the chamfered *hasht-bihisht* corner plan of Mughal garden tombs. Hairline antique-gold corner mitres enclose the rhyming note from Yug, Saransh, and Rushika as an intimate carved *tāq* (wall niche).

4. **Charbagh Axial Line — Programme Timeline**
   - Not a boxed card list and not generic circles on a line. A single vertical inlaid **water-channel axis** (`1px` gold hairline flanked by subtle `4px` *pietra dura* diamond nodes) marking 11:30 AM, 1:00 PM, and evening.

---

## 5. Border & Divider Motifs (Mughal Inlay)

Strictly geometric/architectural hairline motifs inspired by *parchinkari* stone joinery — **zero** clip art, **zero** emoji, **zero** CSS flowers:

1. **Gold Lozenge Rule (*Shamsa* Hairline)**
   `────────── ◇ ──────────`
   A tapered `1px` antique gold rule (`linear-gradient` transparent → `#A8843F` → transparent) interrupted at centre by a single `5px` rotated hollow diamond.

2. **Stepped Marble Fillet (Corner Joinery)**
   Tiny inlaid double-hairline L-brackets (`1px` gold outer, `1px` jade inner, `3px` offset) marking the start and end of major poetic blocks without wrapping them in heavy boxes.

3. **Waterline Horizon Band**
   Instead of a harsh `<hr>` between sky transitions, a soft atmospheric feather (`96px` tall watercolour mist gradient + subtle hairline wave crest) mirrors the Taj rising above the Yamuna mist.

4. **Lotus Bud Finial (Watercolour Plate Accent)**
   Only bespoke painted botanical plates (`hero-garden.jpg` and companion section plates) render actual lotus blooms and leaves. HTML/CSS handles solely structure, inlay geometry, and typography.

---

## 6. Motion Language

> **Physics metaphor:** *A lotus petal drifting across cold reflecting water inside a marble courtyard.*
> **Allowed eases:** `power2.out` (`cubic-bezier(0.22, 1, 0.36, 1)`) for arrivals and settles; `sine.inOut` (`cubic-bezier(0.45, 0, 0.55, 1)`) for breathing, parallax drift, and sky transitions.
> **Strictly banned:** Bounce, elastic, spring overshoot, fast snaps, zooming pop-ins, or repeating the same `fade-up` on every section.

| Behaviour | Motion Signature | Easing & Duration |
| :--- | :--- | :--- |
| **Hero Unveil** | Arch watercolour settles from `scale: 1.04 → 1.0` while `V1` narrows gently in tracking (`0.1em → 0.03em`) | `power2.out`, `1.4s–1.6s` |
| **Sanskrit Verses (V2, V3)** | Horizontal ink-bleed clip reveal left-to-right per verse line — like inscription emerging under morning light (NOT fade-up) | `power2.out`, `1.2s`, staggered `0.28s` |
| **Gold Hairline Dividers** | `scaleX: 0 → 1` radiating outward from the centre diamond lozenge | `sine.inOut`, `1.0s` |
| **Lineage (Bride & Groom)** | Subtle opposing horizontal parallax settle (Bride drifts gently from `-10px`, Groom from `+10px`) representing two Agra households meeting at centre | `power2.out`, `1.1s` |
| **Programme Water Channel** | Scroll-scrubbed (`useScroll` + `useTransform`) antique-gold hairline drawing down the *charbagh* water channel as the guest scrolls through 11:30 AM → 1:00 PM → evening | Scroll-linked, linear progress mapped to `sine.inOut` feel |
| **Sky Crossfade** | Ambient background tone interpolates quietly between Dawn → Gold → Dusk → Moonlight tied to scroll position | `sine.inOut` |
| **Scroll Cue & Pool Ripple** | Tiny ivory pearl breathes gently downward above a tapered stem | `sine.inOut`, `3.2s` infinite |
| **Reduced Motion** | Under `prefers-reduced-motion: reduce`, all spatial transforms and infinite loops stop; content settles immediately at full opacity | Instant / `0s` |

---

## 7. ASCII Wireframes — Every Scene (390px Phone Column)

```text
+----------------------------------+  SCENE 1: HERO THRESHOLD
|  [Jade jharokha arch + bell]     |  Sky: Dawn (#F7F2E7 -> #E9D5CB)
|                                  |
|       ॥ श्री गणेशाय नमः ॥         |  (V1, Tiro Devanagari Sanskrit)
|           ---- ◇ ----            |
|                                  |
|             Tashika              |  (Imperial Script)
|                &                 |  (Italiana, Gold)
|             Kaushal              |  (Imperial Script)
|                                  |
|           ---- ◇ ----            |
|     Monday, 18 January 2027      |  (Italiana, Pool)
|        Taj Khema · Agra          |  (Spectral italic)
|                                  |
|     [Misty Taj Mahal dome]       |
|   ~~ [Pool + lotus edges] ~~     |
|                •                 |  (Breathing pearl scroll cue)
+----------------------------------+

+----------------------------------+  SCENE 2: INVOCATIONS & GREETING
|  Sky: Dawn (#F7F2E7 -> #E9D5CB)  |
|                                  |
|     मंगलम् भगवान विष्णुः ...       |  (V2 — 2 lines exact, ink reveal)
|     मंगलम् पुण्डरीकाक्षः ...       |
|                                  |
|              ◇                   |  (Gold lozenge pause)
|                                  |
|     वक्रतुण्ड महाकाय ...          |  (V3 — 2 lines exact, ink reveal)
|     निर्विघ्नं कुरु मे देव ...      |
|                                  |
|           ---- ◇ ----            |
|     Dear friends and family,     |  (Spectral italic)
|    With the boundless grace      |
|    of the Almighty and the       |
|   blessings of our ancestors     |
+----------------------------------+

+----------------------------------+  SCENE 3: BRIDE & GROOM LINEAGE
|  Sky: Gold mist (#F6E7C4)        |
|                                  |
|             BRIDE                |  (Italiana tracked label)
|         Tashika Pandey           |  (Imperial Script, drifts left->0)
|    Granddaughter of Smt. ...     |  (Spectral, 16px, exact lines)
|      Daughter of Smt. ...        |
|    Resident of Lohamandi, Agra   |
|                                  |
|         ---- ◇ ----              |
|                                  |
|             GROOM                |  (Italiana tracked label)
|         Kaushal Tiwari           |  (Imperial Script, drifts right->0)
|      Grandson of Late ...        |  (Spectral, 16px, exact lines)
|         Son of Smt. ...          |
|    Resident of Shahganj, Agra    |
|                                  |
|   [Invitation copy, verbatim]    |  (Centered quiet block)
+----------------------------------+

+----------------------------------+  SCENE 4: AUSPICIOUS PROGRAMME
|  Sky: Gold -> Dusk feather       |
|                                  |
|      AUSPICIOUS PROGRAMME        |  (Italiana)
|     Monday, 18 January 2027      |  (Spectral italic)
|                                  |
|        11:30 AM   |              |  (Scroll-drawn charbagh
|                   ◇  Welcoming   |   gold water-channel axis)
|                   |  the Baraat  |
|                   |              |
|         1:00 PM   |              |
|                   ◇  Wedding     |
|                   |  Feast       |
|                   |  (Preetibhoj)|
|         evening   |              |
|                   ◇  Vidaai, the |
|                   |  tearful     |
|                   |  farewell    |
+----------------------------------+

+----------------------------------+  SCENE 5: VENUE THRESHOLD
|  Sky: Dusk (#B87F86 -> #3C5C63)  |
|  [Watercolour dusk Taj arch]     |
|                                  |
|         ┌─  VENUE  ─┐            |  (Four-centred arch framing)
|         │  Taj Khema │           |  (Italiana large)
|         │ Near Taj   │           |  (Spectral exact address)
|         │ Mahal, ... │           |
|         └────────────┘           |
+----------------------------------+

+----------------------------------+  SCENE 6: FAMILIES & WISHES
|  Sky: Moonlight (#102E33)        |
|  Text: Marble (#F7F2E7)          |
|                                  |
|      EAGER TO WELCOME YOU        |  (Italiana)
|      Rekha Sharma & Sandeep...   |  (5 exact lines, generous air)
|      Ashwani Sharma & Charul...  |
|      Siddharth Sharma & Preeti...|
|      Abhimanyu Sharma            |
|      Shekhar Pandey & Aarti...   |
|                                  |
|           ---- ◇ ----            |
|                                  |
|     AWAITING YOUR PRESENCE       |  (Italiana)
|     Suryansh Pandey, Yashika...  |  (Exact text)
|                                  |
|   ┌─ Octagonal Tāq Niche ─┐      |  (Chamfered gold hairline niche)
|   │    CHILDREN'S WISH    │      |
|   │ (Yug, Saransh and...) │      |
|   │  "Don't forget the    │      |
|   │   wedding date, ...   │      |
|   │   for you we all      │      |
|   │   will wait!"         │      |
|   └───────────────────────┘      |
+----------------------------------+

+----------------------------------+  SCENE 7: SPECIAL REQUEST &
|  Sky: Deep Moonlight (#102E33)   |           SIGN-OFF
|                                  |
|        SPECIAL REQUEST           |  (Italiana)
|   "Our eyes are waiting, our     |  (Spectral italic)
|    hearts are eager. Honour      |
|    our invitation and do         |
|    join us."                     |
|                                  |
|           ---- ◇ ----            |
|                                  |
|   With warm regards, You and Us  |  (Spectral)
|                                  |
|  [Quiet moonlight lotus pool     |  (Closes the architectural circle
|   with faint gold ripples]       |   back to the opening horizon)
+----------------------------------+
```

---

## 8. Self-Critique: Replacing Anything Generic

After drafting the wireframe and motion spec above, five choices felt dangerously close to *"any other wedding website"*. Each has been caught and replaced below:

| Generic Choice Caught | Why It Felt Template-Like | Moonlit Inlay Replacement |
| :--- | :--- | :--- |
| **Vertical event timeline with glowing dots** | Every SaaS landing page and wedding template uses a vertical line with filled circle dots. | Replaced with a **charbagh water-channel axis**: a single hairline scroll-drawn gold conduit with rotated *pietra dura* diamond inlay nodes (`◇`) and asymmetrical right-left time/event typography anchored directly to the stone. |
| **Boxed "card" around Bride, Groom, or Venue** | Rectangular cards with shadows or frosted blur are strictly banned and scream web-template. | Replaced with **zero boxes**: lineage sits straight on warm gold marble with opposing hairline corner fillets; Venue rests inside a subtle pointed four-centred arch contour. |
| **Repeated `fade-up` reveal on every text block** | Makes scrolling feel mechanical and indistinguishable from a slide deck. | Replaced with **distinct physical reveals per role**: hero arch scale-settle, Sanskrit horizontal ink-bleed clip reveal, gold rules radiating from centre diamond, opposing horizontal household drift for Bride & Groom, and scroll-scrubbed channel draw for Programme. |
| **Abrupt colour-block bands between sections** | Stacking a white div, a beige div, and a dark-teal div looks like a website layout, not an Agra garden at changing light. | Replaced with **atmospheric four-sky watercolour transitions** (`dawn → gold → dusk → moonlight`) feathering slowly across tall vertical air zones like light moving off the Taj Mahal. |
| **Generic ornate divider SVG / stock floral flourishes** | Downloaded flourishes clash in line weight and instantly cheapen the page. | Replaced with **one disciplined pietra dura vocabulary**: `1px` antique-gold hairline, `5px` rotated diamond lozenge, chamfered octagonal *tāq* corners, and bespoke watercolour plates only. |
