# EVQ page, plan v2: the page plays the product

Planner: Fable. Coder: Opus (the only one editing `src/` and `index.html`). This replaces plan v1.

## Why v2

The client's verdict on v1: "it looks so boring". Three asks, in their words:

1. "make it more motion interactive", "add more animation and ilustration content"
2. "focusing on the product overview and remove all UI technical details"
3. "remove request demo"

v1 explained how the screens were designed. v2 shows what the product does, and it is already
running when the page opens. The one decisive move: **the queue is live from the first screen and
the visitor can drive it.** Everything else stays quiet. Do not add effects, cursors, tilt, parallax
or scroll reveals to make up for it.

## Rules that have not changed

- Never edit anything under `public/assets` (the kit). No new dependencies.
- taste-skill 2.5.1 house rules: `main > section`, one `.wrap`, h2 first, `--h: 1` or `2` at
  1440×900, equal edges, no captions under visuals, no scroll reveals, no tilt, no carousels, no
  timed tabs. Nothing moves because the page scrolled, except inside the dealt `pinned-chapters`
  section.
- Checks only through the skill's scripts, Chrome profile `.taste-skill/chrome-exec`, one at a time,
  never a build while a check runs.
- The EVQ design system's motion rule: illustration motion follows real events only (energy along
  the cable, cars arriving, charging and leaving, the queue moving up, live values ticking). No
  bouncing, no springy overshoot. State changes take 120 to 200 ms. Under reduced motion everything
  rests on its finished frame.
- Animate `transform` and `opacity` only, plus `stroke-dashoffset` for the cable. Loops live inside
  the kit's `[data-m-loop]` on `var(--m-cycle)`.
- Nothing invented. Every product fact and every string inside a mock comes from the design system
  files saved at
  `/private/tmp/claude-501/s/886646290897/scratchpad/claude-0/a/00000000-0000-0000-0000-000000000000/scratchpad/artifact-files/6187ac94-2d46-4558-898a-89b07fe1c5c4/project/`
  (`README.md`, `design-system.json`, `components/`). New illustrations use that kit's own parts
  (side-view car, charger pillar, top-down car, canopy, skyline, road with lane dashes, readout
  chips with dotted leaders). Energy green is the only accent in a scene.
- Responsive is still a priority: 320×700, 390×844, 768×1024, 820×1180, 1024×768, 1280×800,
  1440×900.

## The deal (line 2 of the page comment; update the comment in `src/App.jsx`)

kind software · hero **collage** (was triptych; re-dealt on the client's feedback) · hero ground
**dots** (dealt from topglow|dots|ruled) · lit ground sky · display ground bg-dusk · effect
grain-gradient on the display frame · moments **liquid-type** on the #sync headline and
**pinned-chapters** on #journey · nav-mega · close-word · footer-statement · surface-pairs · tonal
buttons · stack mark · client palette through `start.mjs brand`, Manrope for the page, Inter inside
product UI.

Read before building: `assets/layout/hero-collage.html` and its row in `references/layout-v4.md`;
`assets/moments/_demo/in-page-service.html` (the pinned-chapters section is copied from there) and
`assets/moments/pinned-chapters/moment.js`; `references/diagrams.md` for the `hub` layout;
`references/motion.md` for card loops.

## The live queue (the decisive move)

- `src/store.js`: Auto-call starts **on** when `prefers-reduced-motion: no-preference`, and calls
  the next driver every 6 s (the design system's own Queue Display rhythm). It starts off under
  reduced motion. It stops while `document.hidden`.
- One state, shown wherever the queue is live: the Station App's existing Auto-call switch, and a
  small labelled pause control ("Pause the queue" / "Run the queue", `aria-pressed`) in the hero
  art. Add the same control to another section only if the checker's `loop-pause` asks for one
  there.
- Live values tick from the same clock, as the design system's previews do: the charging phone's
  battery %, kWh and cost every 2 s, the hold countdown every second. One interval in the store, not
  one per component.
- Extend the store's self-check (`node src/store.js`) to cover the auto default and the ticking
  values.

## Screens

Copy below is final. Keep it word for word unless a check fails on it; then report the change.

### 1. Hero, `hero hero--collage bg-dots`, `--h: 1`

- h1: **EV charging queue software**
- lead: Drivers join the queue from their phone. Operators call the next car from the Station App,
  and the Queue Display shows whose turn it is. One queue runs all three.
- actions: primary `<button>` **Call the next driver** (calls `callNext` on the store, so the art
  answers in place); secondary link **See the driver's side** → `#journey`.
- proof line: A called driver's charger is held for 5 minutes.
- art (span-6 start-7, lit frame, `[data-m-loop]`):
  - main piece: the live Station App window, cut by the frame's right and bottom edges, store-driven.
  - small card (300 px, over the lower left): the charging illustration (`ChargeScene`: car at the
    pillar, energy running along the cable) with three readout steps 0.7 s apart after a 1.8 s hold:
    "Plugged in", "108 kW", "64%". Finished frame first.
  - the pause control described above.
  - phone: the window alone, as the hero's spec says.
- Delete `src/ui/Collage.jsx` once nothing imports it.

### 2. `#journey`, pinned-chapters, `--h: 2` (replaces `#driver` and its tabs)

- h2: **A charge from queue ticket to receipt**
- four steps, each a title, two lines and one visual. Each visual is the phone screen for that step
  beside the session illustration at that step:
  1. **Join the queue from the phone** · See the wait before joining: 7 in queue, about 14 min. The
     ticket pairs a position with a time. · phone `join` + cars waiting in line.
  2. **Take the turn at a held charger** · The phone says when it is your turn. The charger is held
     for 5 minutes while you park. · phone `turn` + the car rolling into the bay, hold counting down.
  3. **Pay once, then charge** · Pay by QRIS, an e-wallet, a card or EVQ balance and see the cost
     first. The app notifies you at 80% and when the charge is done. · phone `charge` (values
     ticking) + energy along the cable.
  4. **Leave with the receipt** · The car stopped at its 85% limit, so Rp 3.454 went back to GoPay.
     Refunds are automatic and stated in Rupiah. · phone `receipt` + the car driving off.
- `SessionScene` takes a `step` prop instead of reading the old tabs through `:has()`.
- Still variant (phone, reduced motion) is the moment's own: static rows. Check it at 390 and 320.

### 3. `#station`, `--h: 1`: unchanged

h2 "The Station App runs the queue", the live Station App. Link stays "See the driver's side" →
`#journey`.

### 4. `#sync`, statement with liquid-type, `--h: 1`: unchanged

"One queue, three screens", `QueueScene`, `Trio`. Lead: Press Call next. The Station App, the Queue
Display and the driver's phone change in the same moment.

### 5. `#display`, `bg-dusk`, grain-gradient, `--h: 1`

- h2: **The Queue Display calls each driver by number**
- lead: The number being served, the charger to drive to and who is next, on one public screen. It
  calls the next driver when the nozzle is back in its holder.
- link: Call the next driver → `#sync`
- Remove "read from 10 m", "200 px", "1920 × 1080".

### 6. `#overview`, `--h: 2` (replaces `#system`)

- h2: **What a station gets with EVQ.** <muted>Every amount is shown before the driver pays.</muted>
- link under the head: See the driver's side → `#journey`
- six cards, three a row (span-4), each an h3, one line and a panel. Loops restart on hover (the
  kit's motion layer does this; do not override it).
  1. **Holds the charger for five minutes** · A called driver has time to park before the turn
     passes. · illustration: an empty bay under the canopy, held, with a readout chip counting down
     from 05:00.
  2. **Refunds the unused hold automatically** · Held Rp 98.680, charged Rp 95.226, Rp 3.454 back to
     GoPay. · receipt fragment, its three rows arriving 0.7 s apart.
  3. **Tells the driver at 80% and when it is done** · Nobody waits beside the car to see the
     battery. · illustration: the car charging, the battery filling to 80%, a notification chip.
  4. **Recovers a failed charger three ways** · Retry the session, guide the driver or refund the
     hold. · Station App fault alert fragment, strings from the design system, charger pillar with
     its fault state.
  5. **Confirms before charging stops** · The sheet states the energy, the cost and the refund
     first. · the existing stop sheet fragment.
  6. **Runs three apps on one queue** · Mobile App, Station App and Queue Display read the same
     tickets. · kit `hub` diagram, pulsing: one queue at the centre, the three apps round it.
- Delete: the status badges card, the units card, the contrast card, the timeline diagram, `STEPS`
  and `STATUSES`.

### 7. `#questions`, `--h: 1`

- Keep four: which apps, how a driver pays, what the Station App shows when a charger fails, can
  charging be stopped by mistake. Delete "Does the Queue Display have a light theme?".
- `RoadScene` at least 200 px tall at 1440, readout text at least 11 px rendered.

### 8. Close and footer

- h2: **One EVQ queue, from arrival to drive-off**
- lead: Go back up and call the next driver yourself.
- button: **Replay the live queue** → `#sync`
- Remove every "Request a demo", the `DEMO` mailto and the `#contact` id. The page has no contact
  action.
- Footer columns: Apps (Station, Drivers → `#journey`, Display) and Product (Overview → `#overview`,
  Questions).

### Nav

Links: Station, Drivers (`#journey`), Display, Overview, Questions. Mega menu column "Product":
Overview "What a station gets", Questions "Payment, faults, refunds". No button in `nav__actions`.

## Removed on purpose

Every sentence about how the UI is built: pixel sizes, canvas sizes, viewing distance, contrast
ratios, tabular figures, the icon-and-word status rule, light or dark theme.

## Order of work

1. Store: auto default, clock, self-check.
2. Hero collage.
3. `#journey` with pinned-chapters and `SessionScene` by step.
4. `#overview` with its four new illustrations and the hub diagram.
5. Copy changes in `#display`, `#questions`, close, footer, nav; delete dead code and CSS.
6. Responsive pass at the seven sizes; write `.taste-skill/responsive.json` (`ok`, per size).
7. Interactions; write `.taste-skill/interactions.json`. Assert at least: the hero button calls
   next and the hero window changes; the pause control stops and restarts the queue; Call next,
   Validate, Start session and the Auto-call switch; pinned-chapters shows each of the four steps on
   scroll at 1440 and static rows at 390; nav menus by pointer, keyboard and Escape; no console
   errors. Tests switch Auto-call off through the page's own control before asserting ticket numbers.
8. Re-arm and run the gate:
   `gate.mjs --start dist/index.html --root dist --kind software --category "EV charging queue software" --primary "Call the next driver"`,
   then `gate.mjs dist/index.html`, three rounds at most. New `share.jpg` from the hero tile.
9. Report: the `GATE:` line, waivers, every WARN, what changed, what was not verified.

## Known risks to settle while building

- The checker may want the hero's main action to be a link. If `fold-action` or `copy-actions` fails
  on a `<button>`, make it `<a href="#sync">` that also calls next, and report it.
- A queue that moves by itself can blur a tile shot mid-change. Keep each change under 450 ms.
- If pinned-chapters cannot hold HTML visuals (it is written for pictures), report before working
  round it. Do not write a pinning script of your own.
- The two v1 waivers may no longer apply (the timeline diagram goes). Remove a waiver whose target
  is gone.
