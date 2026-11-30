# reanimate — Bundled References


---
<!-- source: references/analysis.md -->

# Reading frames and writing the motion spec

The spec turns "I watched it" into rows you can check. Write it before building; update it when verification teaches you something; it is the first thing to show the user when they ask "does it match?".

## spec.md template

```markdown
# <name> motion spec

Target: <url + selector | file + time range>   Viewport: 1440x900   Fps: 25
Destination: <path/Component.tsx> (<stack: React + Framer Motion | CSS | GSAP …>)
Fidelity: motion-faithful | pixel-faithful | mixed (additions: …)
Reference capture: .reanimate/<name>/ref  (command: …)

## Structure (static)
| element | role / selector (ref → clone) | box at rest (x,y,w,h) | notes (overflow, z-index, origin, clip) |

## Timeline (t=0 is the trigger)
| # | element | property | from → to | start ms | duration ms | easing | stagger / repeat | source |
| 1 | h1 | opacity | 0 → 1 | 200 | 700 | cubic-bezier(.16,1,.3,1) | – | inspect.json |
| 2 | h1 | translateY | 40px → 0 | 200 | 700 | same | – | inspect.json |
| 2b | canvas card | three:Card.rotation.x | 0 → 0.26 rad | 30 | 630 | ease-in-out (lag 0.004/ms) | follows pointer | gl-track.json + easing.ts --channel |
| 3 | p | opacity, translateY | 0→1, 30px→0 | 400 | 700 | same | +200 ms after h1 | track.json + easing.ts |
| 4 | .cta | opacity, translateY | 0→1, 24px→0 | 600 | 600 | same | +200 ms | frames #15–#30 |

Trigger: load | enters viewport (threshold ~25 %) | hover | click | scroll-linked (0–600px) | loop every N ms
Total length: <ms>   Last visible change: <ms>

## Style facts needed for the motion (and everything, if pixel-faithful)
fonts, sizes, colours, radii, shadows, gaps, assets (with URLs or where copied)

## Additions (mixed only)
what is new, where it lives, how it is kept out of the compared region or why it does not affect timing
```

## Where the numbers come from

1. **`inspect.json › animations`** (websites with CSS/WAAPI motion): `timing.delay`, `timing.duration`, per-keyframe `easing`, `iterations`, `direction`. Transitions show up as `CSSTransition` with `transitionProperty`. Copy them.
2. **`track.json` + `easing.ts`** (websites, any technology): per element and property, prints delay, visible duration, overshoot and the best-fitting named easing with its fitted duration. Run it for every moving element and property (`translateY`, `opacity`, `scale`, `x`, `w`…). Overshoot > 2 % means a spring or a back easing; note the overshoot percentage and the settle time, the implementation notes say how to map them.
3. **`gl-track.json` + `easing.ts --channel`** (canvas, WebGL, 3D, captured with `--gl`): uniforms and scene-graph values (camera, object transforms, material uniforms) per rendered frame. `gl.ts summary` lists the animated ones by kind (`clock`, `transition`, `there-and-back`, `oscillation`, `steps`) with their change windows, and the fixed uniforms are constants to copy as they are. See `references/webgl.md`.
4. **Frames** (videos, gifs, and canvas when there is no trace): for each element find the first frame where it changes and the last frame where it changes; `start = first/fps`, `duration = (last − first + 1)/fps`. Judge the easing from where the midpoint lands: if the element has covered more than half of its distance at a third of the duration it is an ease-out; less than a quarter, an ease-in; symmetric, ease-in-out; constant steps, linear. Overshoot past the final position then return: back/spring. `compare.ts` prints an activity curve per set that shows these shapes as bars even without a track.
5. **Staggers**: the gap between the start frames of siblings. Note whether it is a constant (each +80 ms), grows (ease on the stagger), or is per-character/per-word (text reveals).

## Patterns worth recognising

Most landing-page motion is one of these; naming it saves rounds.

| Pattern | Tell-tale frames | Typical numbers |
|---|---|---|
| fade-up stagger | siblings rise 16–48 px while fading, each one slightly later | 500–800 ms, ease-out-expo/quint, stagger 60–150 ms |
| text reveal (lines, words, chars) | pieces appear in order, often clipped by their line box (`overflow: hidden` wrapper) | 600–1000 ms, per-piece stagger 20–50 ms |
| clip/mask reveal | content uncovers along an edge, no fade | 800–1200 ms, ease-in-out, `clip-path: inset()` |
| scale-in (modal, menu, card) | grows from 0.9–0.96 with a fade, transform-origin at the anchor | 150–250 ms, ease-out |
| hover lift | card moves up 2–8 px, shadow grows | 150–300 ms, ease-out; reverse uses a shorter or same time |
| marquee | continuous translateX of a duplicated row | linear, period 10–40 s, loops; measure the period, not the easing |
| scroll-linked | changes only while scrolling, stops when you stop | ties to `scrollY` ranges; read `track.json` scrollY vs value |
| pinned section | element stays fixed while the page scrolls past | track `y` stays constant for a scroll range |
| parallax | layers move at different fractions of the scroll delta | ratios like 0.2 / 0.5 / 1 |
| count-up / typewriter | numbers or characters change per frame | duration plus easing on the value |
| spring | overshoots then settles, sometimes twice | stiffness/damping; see implementation notes |
| loader / skeleton pulse | opacity or gradient position oscillates | period 1–2 s, ease-in-out, infinite alternate |
| page transition | old view exits, new view enters, often with a shared element | 300–600 ms, exit shorter than enter |
| shader clock | a canvas that never rests; a `clock` channel such as `u_time` | its rate (+1000/s = ms, +1/s = seconds) and the shader that uses it |
| uniform tween | a `transition` channel on a uniform (`u_hover`, `u_progress`) | duration and easing like any tween; the shader maps 0→1 to pixels |
| pointer lag (WebGL) | a value chasing the pointer, slower for longer moves | per-frame or per-ms rate `k`; `x += (target − x)·k` |
| keyframed model (glTF) | an `AnimationMixer` in `gl.ts summary` | clip name, duration, loop, timeScale: play the same clip |

## How to read a sheet

- Go row by row with the timestamp labels. Write down, per element, the frame it first moves and the frame it rests. Do this for every element, not just the biggest one.
- Compare consecutive frames: a big jump early then small changes = ease-out; small then big = ease-in.
- Look for things that are easy to miss: a backdrop that fades, a shadow that grows, letter-spacing that tightens, a blur that clears, a border that appears, an icon that rotates. They are part of the motion.
- Note what does **not** move. A clone that animates an element the reference keeps still fails just as much.

---
<!-- source: references/capture.md -->

# Capturing a reference

Goal: a numbered set of PNG frames of exactly the thing to clone, at a known fps, starting a little before the motion begins, plus whatever ground truth the source can give you (declared animations, tracked element positions). The same capture, later run on the clone, is the verification.

## Live website

```bash
bun <skill>/scripts/capture.ts --url https://example.com --out .reanimate/<name>/ref \
  --viewport 1440x900 --selector "section.hero" --trigger load --duration 3000 \
  --track "section.hero h1, section.hero p, section.hero .cta"
```

Find the selector first: `capture.ts --no-video --selector body` dumps `inspect.json` with every node under the target, its rect and styles. Or open the page in any browser tool your agent has (a Playwright or Chrome DevTools MCP, the host app's preview) and read the accessibility tree. Prefer selectors by role or stable class names; generated class names (`css-1x2y3z`) change between loads on some sites, so pick a parent with a semantic tag or `id`.

Triggers:

| Motion starts when… | `--trigger` | Notes |
|---|---|---|
| the page loads | `load` | window starts at navigation; nothing else is needed |
| the section scrolls into view | `scroll` | starts just below the fold and wheels the section in over `--scroll-ms` in `--scroll-steps` steps; same values on the clone |
| the page reaches a scroll position | `scroll --scroll-to 1800` | scroll-linked (parallax, pinned) motion; compare by `scrollY` in `track.json` |
| the pointer enters an element | `hover --target ".card"` | `--selector` is the crop, `--target` the element hovered; `--hover-at 0.2,0.8` picks the spot |
| the pointer leaves (hover-out) | `leave --pre-hover ".card"` | hovers first for `--pre-hover-ms`, then moves to `--leave-to` |
| something follows the pointer (glow, tilt, spotlight) | `move --target ".card" --path "0.1,0.1;0.9,0.1;0.9,0.9"` | `--path-ms` per leg; same path on the clone |
| something is dragged (globe, carousel, slider, inertia/fling) | `drag --target ".globe" --path "0.3,0.5;0.7,0.5"` | button down at the first point, glide each leg in `--path-ms`, released while moving so fling velocity is non-zero |
| something is clicked (menu, tab, accordion, toggle) | `click --target "button[aria-label=Menu]"` | add `--pre-js` to reach the state before the click |
| never, it loops (marquee, idle loader, background) | `none` | capture 2 to 3 loop periods and measure the period from the activity curve |

Useful options:

- `--pre-js "document.querySelector('.cookie button')?.click()"` dismisses overlays or opens the state you need before the trigger.
- `--playback-rate 0.25` slows CSS animations and transitions 4x (CDP). The frames then have 4x the time resolution (`--fps 100` works). JS-driven motion ignores it; use `--clock virtual` for that.
- `--clock virtual` runs the page on a clock the capturer advances frame by frame, so every frame is exact (any `--fps`, for CSS and JS motion alike) and repeated captures are identical. `--seed N` seeds `Math.random`. Use both for canvas, WebGL, particles, and anything random or heavy; see `references/webgl.md`.
- `--reduced-motion reduce` shows what the site does for users who turn motion off; clone that path too when the project cares about accessibility.
- `--color-scheme dark` when the reference is dark-mode.
- `--clip x,y,w,h` when the element grows or moves outside its initial box; measure the box on `final.png`.
- `--pad 24` keeps shadows and overshoot inside the crop.

What you get and what each is for:

| File | Use |
|---|---|
| `inspect.json › animations` | every CSS animation, transition and Web Animations API animation that ran under the target: `timing.duration/delay/easing`, keyframes with per-keyframe easing. When present this is the spec; copy numbers from here. |
| `inspect.json › keyframes` | `@keyframes` rules found in reachable stylesheets (cross-origin sheets are listed as unreadable). |
| `inspect.json › nodes` | rect and the motion-relevant computed styles of up to 150 nodes under the target: fonts, colours, radii, shadows, overflow, transforms. The static side of the spec. |
| `inspect.json › libs` | gsap, framer-motion, lottie, webgl, lenis, webflow, scroll-driven CSS… tells you where the motion is defined and which capture limits apply. |
| `inspect.json › canvases` | every canvas with its context type (`webgl2`, `2d`, `webgpu`), drawing-buffer size and CSS box. |
| `track.json` | one sample per animation frame (≈16 ms) per tracked selector: `x y w h opacity transform`. Feed it to `easing.ts`. |
| `frames/` + `frames.json` | the pictures; `triggerFrame` is where t=0 of the motion sits. |
| `gl/`, `gl-track.json`, `three/` (`--gl`) | shaders, programs, draw calls, passes, textures, scene graphs and every animated uniform or scene value as a channel; `bun gl.ts summary <out>` reads it. See `references/webgl.md`. |
| `assets/` (`--assets`) | the page's models, scene files, shader files, sampled textures and scripts. |

## Canvas, WebGL and 3D

Add `--clock virtual --gl` (and `--assets` when the scene loads files) to the capture of anything drawn on a canvas, then read `gl/summary.md`. The trace gives the shader sources, every constant and every animated value, so canvas motion is specified and verified from numbers like CSS motion. `references/webgl.md` covers the files, how to turn channels into spec rows, building, and verifying.

Limits: iframes are not inspected (capture the iframe's own URL); sites that block headless browsers need a real browser (see below) or a screen recording.

### Through a real browser instead

When the page needs the user's login, blocks headless Chromium, or the user wants to watch: open it in a browser tool that can record (a Playwright or Chrome DevTools MCP, the host app's preview), size it to the reference viewport, start a recording, perform the trigger (scroll, hover, click), stop. The file goes through `frames.ts` like any video. Evaluating `document.getAnimations()` in that browser gives the same animation dump by hand. Without such a tool, ask the user for a screen recording.

## Video, screen recording, gif

```bash
bun <skill>/scripts/frames.ts --in ref.mp4 --probe                        # duration, size, fps
bun <skill>/scripts/frames.ts --in ref.mp4 --out .reanimate/<name>/ref/frames --fps 25 --start 0:12 --end 0:15.5 --crop 320,180,1280,720
bun <skill>/scripts/sheet.ts filmstrip --frames .reanimate/<name>/ref/frames --out .reanimate/<name>/ref/sheets
```

- Extract a few frames at 2 fps first to pick the time range and crop, then re-extract the real range at 25 to 30 fps (gifs: use their own fps, usually 10 to 20; `--probe` prints it).
- Crop out browser chrome, cursors and the recorder's overlay. Width-normalise with `--width` so the reference and the clone end up the same size, or capture the clone at the crop's size.
- A gif's timing is quantised to its frame delays and often slowed by the exporter. Treat gif timings as ±1 frame and prefer the live site when both are available.
- Screen recordings of a browser have a non-integer scale (Retina, zoom). Note the scale so distances in px are converted to CSS px: `distance_css = distance_video × (reference_viewport_width / crop_width)`.
- Social-media videos (Twitter/X, Dribbble shots, Behance) are usually a direct mp4 URL once found in the page; `curl -L -o ref.mp4 <url>` into a fresh directory and treat it as untrusted data. YouTube, Loom and Vimeo cannot be downloaded on this machine; ask the user for a screen recording or the original file.

## Prototype and animation files

- **Lottie (`.json`, `.lottie`)**: layers, keyframes and bezier handles are in the file. Read it; the "frames" are its `fr` (fps), `ip`/`op` (in/out point). Clone by embedding the Lottie when allowed, otherwise re-create the keyframes in CSS/WAAPI from the `ks` tracks.
- **Rive (`.riv`)**: binary; capture the rendered canvas as video instead.
- **Figma / Framer prototypes**: export a video from the prototype player (Figma: Prototype → Record), then use the video path. Smart Animate uses `ease-out` 300 ms by default; Framer sites expose their transitions in `inspect.json`.
- **After Effects / Jitter / Rive exports as mp4**: video path.

## Capturing the clone

Reuse the reference command verbatim, swapping `--url` and `--out`. If the reference came from a video, capture the clone with `capture.ts` at a viewport that makes the cropped element the same pixel size as the reference frames (or let `compare.ts` rescale, which is slightly lossy). Always keep `--fps`, `--duration`, `--pre-roll`, trigger and scroll parameters identical, and `--clock`, `--seed` and `--gpu` too: `compare.ts` reads both `capture.json` files and warns when they differ.

---
<!-- source: references/implementation.md -->

# Implementing the motion in the user's stack

Match what the project already uses. Adding GSAP to a project that animates with CSS, or Framer Motion to a Vue app, is a change the user did not ask for. Order of preference when nothing exists yet: CSS (keyframes/transitions, scroll-driven animations where supported) → Web Animations API → the framework's motion library (Framer Motion/`motion` for React, `@vueuse/motion` or GSAP for Vue, Svelte transitions) → GSAP for timelines with many dependencies.

## Easing equivalents

| Reference | CSS | Framer Motion / motion | GSAP |
|---|---|---|---|
| easeOutExpo `cubic-bezier(0.16,1,0.3,1)` | same | `ease: [0.16, 1, 0.3, 1]` | `"expo.out"` |
| easeOutQuint `cubic-bezier(0.22,1,0.36,1)` | same | `[0.22, 1, 0.36, 1]` | `"quint.out"` |
| easeOutCubic `cubic-bezier(0.33,1,0.68,1)` | same | `[0.33, 1, 0.68, 1]` or `"easeOut"` | `"power2.out"` |
| easeInOutCubic `cubic-bezier(0.65,0,0.35,1)` | same | `[0.65, 0, 0.35, 1]` | `"power2.inOut"` |
| material standard `cubic-bezier(0.4,0,0.2,1)` | same | `[0.4, 0, 0.2, 1]` | `"power1.inOut"` ≈ |
| easeOutBack `cubic-bezier(0.34,1.56,0.64,1)` | same | `[0.34, 1.56, 0.64, 1]` | `"back.out(1.7)"` |
| spring, overshoot ~10 %, settles in ~600 ms | `linear(...)` sampled curve, or WAAPI with sampled keyframes | `type: "spring", stiffness: 300, damping: 20` (less damping → more overshoot; lower stiffness → slower) | `"elastic.out(1, 0.5)"` or `gsap` + physics plugin |
| linear | `linear` | `"linear"` | `"none"` |

Spring tuning from measurements: overshoot ≈ `exp(−π ζ / sqrt(1 − ζ²))` where `ζ = damping / (2·sqrt(stiffness·mass))`. 10 % overshoot → ζ ≈ 0.59; 5 % → 0.69; 20 % → 0.46. Settle time ≈ `4 / (ζ·ω)` with `ω = sqrt(stiffness/mass)`. Start from `mass: 1`, pick ζ from the overshoot, then stiffness from the settle time, then verify with `easing.ts`.

## Patterns

**Fade-up stagger (CSS)**
```css
.item { opacity: 0; transform: translateY(32px); animation: up 700ms cubic-bezier(.16,1,.3,1) forwards; animation-delay: calc(var(--i) * 90ms + 200ms); }
@keyframes up { to { opacity: 1; transform: none; } }
```
Set `--i` per child (`style="--i: 2"`), or `:nth-child` rules. Keep `forwards` so the end state holds.

**Framer Motion stagger**
```tsx
const parent = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } } };
const child = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } };
<motion.ul variants={parent} initial="hidden" animate="show">{items.map(i => <motion.li key={i} variants={child} />)}</motion.ul>
```

**Enter-viewport trigger**: Framer `whileInView` + `viewport={{ once: true, amount: 0.25 }}`; plain JS `IntersectionObserver` with `threshold` set to the fraction visible when the reference starts (read `track.json`: the `y` of the element at the first moving sample over the viewport height). CSS scroll-driven: `animation-timeline: view(); animation-range: entry 0% entry 40%` where supported.

**Scroll-linked**: CSS `animation-timeline: scroll()` with `animation-range`, GSAP ScrollTrigger `scrub: true`, or Framer `useScroll` + `useTransform([0, 600], [0, -120])`. The mapping is scroll px → value, take the two endpoints from the track.

**Text reveal by line/word**: split into spans with an `overflow: hidden` wrapper per line, animate `translateY(110%) → 0`. Keep accessible text intact (`aria-label` on the container, `aria-hidden` on the spans).

**Hover lift**: `transition: transform 220ms cubic-bezier(.2,.8,.2,1), box-shadow 220ms` on the card; animate `transform`, not `top`. Reverse often uses the same timing; check the reference's hover-out frames too.

**Marquee**: duplicate the content once, `animation: scroll Ns linear infinite` from `translateX(0)` to `translateX(-50%)`. `N` is the measured period. Pause on hover only if the reference does.

**Clip/mask reveal**: `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)`, or `mask-image` with an animated gradient position.

**Loops and idle**: `animation-iteration-count: infinite; animation-direction: alternate` for pulses; measure one period from the activity curve.

**Canvas, WebGL, 3D**: rebuild from the trace, not from the pixels (`references/webgl.md › Building`). Use the same engine and version, renderer settings and context attributes, port the user-authored shaders with their fixed uniforms, map the traced blend state to the material, and drive each animated uniform with the timing and easing its channel showed. A per-frame lag `x += (target − x) · k` stays frame-rate independent as `x += (target − x) · (1 − (1 − k) ** (dt / 16.67))`.

## Details that make or break the match

- `transform-origin`: scale-ins grow from the anchor (a menu from its button corner, a modal from centre). Read `nodes › transform-origin` in `inspect.json` if it was non-default.
- `will-change: transform` or `translateZ(0)` on elements the reference composites, to avoid jank in the comparison video.
- `overflow: hidden` wrappers decide whether a sliding element is clipped or visible outside its box; copy them.
- Order of transforms: `translate() scale()` ≠ `scale() translate()`. Use individual properties (`translate`, `scale`, `rotate`) when the stack allows it.
- Fill mode and initial state: render the pre-motion state in CSS (opacity 0 etc.) so the first frame already matches; avoid a flash of the final state before JS runs.
- `prefers-reduced-motion`: wrap non-essential motion in `@media (prefers-reduced-motion: no-preference)` or Framer `useReducedMotion()`; if the reference ignores it, still add it unless the user says not to, and mention it.
- Fonts (pixel-faithful): load the same family and weights listed in `inspect.json › fonts` before capturing the clone (`document.fonts.ready`), otherwise every frame mismatches.

---
<!-- source: references/verify.md -->

# Verifying the clone

A round is: capture the clone the same way as the reference → `compare.ts` → `sheet.ts compare` → `easing.ts --compare-track` for each tracked element → read everything → fix one cause → next round. Keep every round's directory (`clone-1`, `compare-1`, `clone-2`, …) so the report can show progress.

## What compare.ts tells you

`report.md` / `report.json`:

- **offset**: the clone frame matched to reference frame 0 (auto-aligned on the first ten frames). A large offset means the clone starts late or early; fix the trigger timing or `--wait-before`, do not rely on alignment to hide it.
- **mean mismatch** and **worst frames**: fraction of pixels that differ per frame. Pixel-faithful work reads this directly. Motion-faithful work reads it as a trend: it should be low at rest and spike only where the two differ in state.
- **motion window**: first/last frame with visible change, and the peak, for both sets. The **timing error** is the difference, in seconds, of start, end, duration and peak. This is the main motion metric, independent of colours and copy.
- **activity curve**: bars of change per frame. Same shape = same easing and stagger; a clone whose bars are front-loaded against a reference whose bars are even is using a stronger ease-out, and so on.
- `diff/NNNN.png`: red where pixels differ. `sheet.ts compare --diff` puts reference, clone and diff side by side with the mismatch per row.

`easing.ts --compare-track other.json` prints `maxAbsDiff` / `meanAbsDiff` of the property over time between the two tracks (in CSS px or opacity units) and the best-fit easing of the clone, to compare with the reference's.

## Pass criteria

Motion-faithful (per spec row):

- start and end timing error ≤ 0.08 s (two frames at 25 fps); duration error ≤ 0.08 s
- easing: same best-fit family (out / in / in-out / linear / spring) and RMSE of the reference's best fit applied to the clone's track ≤ 0.05, or `meanAbsDiff` ≤ 5 % of the travel distance
- stagger order and gaps within 0.04 s
- travel distance within 10 % of the reference relative to the element size, same direction
- nothing moves in the clone that is still in the reference, and vice versa
- compare sheets: the same visual state at the same timestamp, allowing for different copy/colours

Pixel-faithful adds:

- mean mismatch ≤ 2 %, no frame above 5 % (set `--threshold 0.02`); at rest frames ≤ 0.5 %
- fonts loaded and identical (check `inspect.json › fonts` on both captures), colours and sizes equal in `nodes`
- same assets at the same size

Mixed: the cloned region passes one of the above with `--region` limited to it; the additions are shown on a sheet and described.

Canvas, WebGL, 3D (captured with `--clock virtual --gl`, see `references/webgl.md`):

- `gl.ts compare --ref ref --clone clone-N`: every animated channel in the reference has a clone channel of the same kind, start and end within 0.08 s, mean error ≤ 5 % of the reference's range (`--map` when names differ); canvas attributes, renderer settings and draw structure (primitive, vertex count, blend state, cadence) the same, or the difference explained
- the clock rate of every `clock` channel the same (`gl.ts channels`)
- pixels as above. If the clone ports the reference's generator, the seeded random gives the same particles and the sharp mismatch applies. If not, judge with `compare.ts --blur 4` and report the sharp number next to it

## Reading failures → usual fix

| Symptom | Usual cause | Fix |
|---|---|---|
| everything shifted by the same offset, shape identical | trigger latency or missing delay | add/adjust the initial delay; check `--wait-before` |
| clone shorter and front-loaded | easing too aggressive (expo vs quint), or duration from visible window instead of declared | use `easing.ts` fitted `durationMs`, set the declared duration |
| clone ends on time but starts late | delay too long, duration too short | fix both together |
| bars spread evenly in clone, spiky in reference | linear or ease-in-out where the reference is ease-out | change easing family |
| mismatch high at rest frames | layout/style differences, font fallback, crop differs | fix capture crop; for pixel-faithful load the font, fix sizes |
| reference overshoots, clone does not | spring vs bezier | use a spring (Framer `type: "spring"`, GSAP `back.out`/`elastic`, CSS `linear()` with sampled spring) |
| stagger gaps differ | per-item delay math | `delay = base + index × step`; check index source |
| activity in clone where reference is still | an element animates that should not, or a hover state is triggered by the mouse position | move the mouse out, remove the stray transition |
| only the last frames differ | fill-mode or end state (`forwards` missing), or final value rounds differently | set `animation-fill-mode: forwards` / `fill: "forwards"` |
| scroll trigger: clone starts earlier/later | IntersectionObserver threshold / rootMargin differ | match threshold to the reference's entry point in `track.json` (`y` where motion begins) |

## When to stop

- Stop when every spec row passes its criteria and the latest sheets look the same state-by-state. Say so with the numbers.
- Stop after 5 rounds without progress on a row, or when the remaining difference is outside your control (font licence, a shader or model the user may not copy, third-party embed, physics you approximated). Report the row, its last numbers, and the reason. Never relax thresholds silently; if you think the user would accept a looser bar, say which and why.
- If the reference itself is inconsistent between captures (randomised content, A/B variants, network-dependent lazy loading), capture it with `--clock virtual` (same seed) first: that removes timing and randomness, and two captures come out identical. Whatever still differs (A/B variants, server-side randomness) is the noise floor; measure it by comparing the reference against itself before judging the clone.

| Symptom (canvas) | Usual cause | Fix |
|---|---|---|
| same shapes, colours slightly off everywhere | colour management: `outputColorSpace`, texture colour space, tone mapping, three.js revision | copy the renderer settings from `gl.ts summary`; same revision |
| edges harder or softer | `antialias`, pixel ratio, `premultipliedAlpha` | copy the context attributes and pixel ratio |
| motion matches but looks steppier or smoother | render cadence (reference draws every other frame) or per-frame lag at a different rate | compare draws per frame in `gl.ts compare`; match cadence and `k` |
| particles in different places, same density | different random order or seed | port the generator's call order, or verify with `--blur` |
| channel missing in the clone | value baked into the shader, or a different uniform name | `--map ref=clone`, or expose it as a uniform |

## Report block

```markdown
## Verification (round N of M)
| element / property | timing err (start/end/dur) | easing (ref → clone) | mismatch mean / worst | result |
| h1 translateY+opacity | +0.00 / −0.04 / −0.04 s | easeOutExpo 700 → easeOutExpo 700 | 0.3 % / 1.1 % | pass |
Sheets: .reanimate/<name>/compare-N/sheets/compare-01.png …
Residuals: <none | row, numbers, reason>
```

---
<!-- source: references/webgl.md -->

# Canvas, WebGL and 3D

A canvas only shows pixels, but everything that made them went through a few hundred API calls: shader sources, uniform values, draw calls, textures, a scene graph. `capture.ts --gl` records those calls, and `--clock virtual` makes the recording repeatable frame for frame. Together they turn a WebGL scene into the same kind of evidence a CSS animation gives you: exact constants to copy, curves to fit, and a comparison that can fail.

## Capture

```bash
bun <skill>/scripts/capture.ts --url https://example.com --out .reanimate/<name>/ref \
  --viewport 1440x900 --selector ".hero" --trigger move --target ".hero canvas" --path "0.5,0.5;0.2,0.3;0.8,0.7" \
  --duration 3000 --clock virtual --gl --assets
bun <skill>/scripts/gl.ts summary .reanimate/<name>/ref
```

| Flag | What it does | When |
|---|---|---|
| `--clock virtual` | The page runs on a clock the capturer advances: `performance.now`, `Date`, timers, `requestAnimationFrame` (a steady 60 Hz, `--raf-hz`), CSS / WAAPI animations, `<video>`, `Event.timeStamp`. Each frame is screenshotted at exactly t = k/fps however long it took to render, the network and workers look instant, and two captures of the same page are byte-identical. | Always, for canvas and WebGL. It also helps any JS-driven motion. |
| `--seed N` | Seeds `Math.random` in the page and its workers (default 1 with the virtual clock). The same seed gives the same particles, arcs and noise. | Random content. Use the same seed for reference and clone. |
| `--gl` | Traces WebGL 1/2, WebGPU, canvas 2D and the scene graphs of three.js, Pixi, PlayCanvas, Babylon and OGL, including OffscreenCanvas in workers. | Any canvas. |
| `--gl-buffers 16` | Also dumps vertex and index buffers (first upload, up to 16 MB). | Particles and point clouds whose positions you want exactly. |
| `--assets` | Saves models (glb, gltf, hdr, ktx2, drc, usdz, splat…), Spline, Rive, Lottie and Unicorn Studio files, shader files, the textures the GPU sampled (by URL) and every script. | Scenes built from files; finding the code that drives a channel. |
| `--gpu hardware` | Real GPU instead of SwiftShader (macOS: ANGLE/Metal, about 10× faster; Linux: Vulkan, needs drivers, untested here) and WebGPU enabled. | WebGPU pages, heavy scenes. Capture reference and clone with the same mode; `compare.ts` warns otherwise. |

Without `--clock virtual`, a heavy scene in software GL drops frames and its timing drifts. Random content then differs on every load, so you can only judge it against a second recording of the reference.

## What you get

| File | Read it for |
|---|---|
| `gl/summary.md` | Start here. Canvases (size, CSS size, pixel ratio, `antialias` / `alpha` / `premultipliedAlpha`), engine and version, renderer settings, scene tree, every drawn program with its fixed and animated uniforms and attributes, one frame's passes per canvas, textures, and animated channels. |
| `gl/shaders/` | The GLSL of every program as compiled (`p3-<label>.vert/.frag`) and WGSL modules (`m12-….wgsl`). For three.js these include three's injected prefix (`#define`s, built-in uniforms and attributes); the clean `vertexShader` / `fragmentShader` are in `three/scene-N.json`. |
| `gl/gl.json` | Everything in the summary in full: uniform types and final values, attribute layouts (buffer, size, type, stride, divisor), blend / depth / cull state, textures with source URL, framebuffers and the textures they write, three.js renderer settings, `AnimationMixer` clips with keyframes, loader URLs, the canvas 2D files. `constants` holds every uniform and scene value that never changed. |
| `gl-track.json` | One sample per rendered frame with every value that changed: uniforms (`p3:ShaderMaterial.u_progress`, vectors as `.x .y .z .w`, matrices as `[i]`), scene graph values (`three:s0/Card#12.rotation.x`, `three:s0/mat:ShaderMaterial#8.u_hover`, `pixi:…`, `babylon:…`, `playcanvas:…`, `ogl:…`) and WebGPU uniform buffer floats (`gpu:gb3@0[4]`). `channels` gives each one's kind, range and change window. |
| `gl/draws.json` | Every draw call of every frame: program, primitive, count, instances, target framebuffer, bound textures, state. Use it to see render cadence (every frame or every other frame) and pass order. |
| `three/scene-N.json` | The whole three.js scene in three's JSON format, with geometry, materials (ShaderMaterial source and uniforms) and embedded images. `new THREE.ObjectLoader().parse(json)` loads it back. |
| `gl/buffers/`, `gl/textures/` | Buffer dumps (`b7.Float32.bin`) and canvas-generated textures as PNG. |
| `gl/canvas2d-c1.txt` | Canvas 2D: the full call list of every 15th frame (`arc(172.3, 132.5, 8, 0, 6.283)`, `fillStyle=(hsl(30 80% 60%))`), with call counts per frame in `draws.json`. |
| `assets/` + `assets.json` | The files above, named by URL hash. |

## Reading the trace into the spec

Spec rows come from channels the same way DOM rows come from `track.json`:

| Channel kind | Means | Spec row |
|---|---|---|
| `clock` | Moves at a constant rate the whole time, e.g. `u_time` +1000/s or a rotation +0.3 rad/s | "drive `u_time` with elapsed ms" plus the rate; nothing to ease |
| `transition` | Goes from one rest value to another | from → to, start, duration, easing: `easing.ts --track gl-track.json --channel <key>` |
| `there-and-back` | Rises and falls once, as on hover in and out or a pointer pass | split at the turn and fit each half with `--from-ms` / `--to-ms` |
| `oscillation` | Repeats, with `periodMs` | period, amplitude, waveform (read the shader or script) |
| `steps` | A few jumps | the values and when they happen (state machines, timelines) |

- **Fixed uniforms are constants to copy, not guess**: `u_twistFrequencyX=0.059`, `u_glowAmount=3.86`, and `u_resolution` (which tells you the drawing-buffer size the shader expects).
- **Find the code that drives a channel**: `grep -l u_scatterPower assets/scripts/*` and read around it. Bundled code keeps uniform names and constants even when everything else is minified.
- **Pointer-follow motion** in WebGL is usually a lag, `x += (target − x) · k` per frame or `1 − exp(−rate·dt)` per ms. It looks like an ease-out whose length depends on how far the pointer moved. Fit it with `easing.ts` over a single pointer leg. If `k` is per frame, the motion depends on frame rate, which `--raf-hz` controls.
- **Render cadence**: a program at 0.5 draws per frame renders every other frame. Copy it, because it changes how lagged and stepped motion looks.
- **Passes**: `framebuffer f4 → texture t5` followed by a screen pass sampling `t5` is a post-processing chain. Rebuild it as render targets, or as an `EffectComposer` / pass chain in the stack you use.
- **Glb / gltf scenes with an `AnimationMixer`**: the clip is the spec, as with Lottie. Load the same file from `assets/models/` and play the clip names, `timeScale`, loop mode and weights shown in the summary.
- **Spline, Rive, Unicorn Studio and Lottie on canvas**: the scene file is the spec. Embed the runtime when the licence allows. Otherwise rebuild from the file.

## Building

- **Same engine and version** when the user's stack allows (`three.js r178` in the summary). three.js changed colour management in r152 (`outputColorSpace`, sRGB textures) and lighting units in r155, so a different revision changes colours even with identical shaders. Copy `outputColorSpace`, `toneMapping`, `toneMappingExposure`, clear colour and alpha, and `autoClear` from the summary.
- **Canvas setup**: copy the context attributes (`antialias`, `alpha`, `premultipliedAlpha`) and the pixel ratio. A ratio of 1 on a 2x screen means the site caps it (`setPixelRatio(Math.min(devicePixelRatio, …))`).
- **Shaders**: port the user-authored part. For three.js that is `vertexShader` / `fragmentShader` in `three/scene-N.json`. For raw WebGL, regl or OGL it is the source in `gl/shaders/` as it is. Keep uniform names unless the project has a convention, since `gl.ts compare` matches channels by name (`--map` otherwise).
- **Blend state → three.js material**:

  | traced state | three.js |
  |---|---|
  | `blend SRC_ALPHA,ONE_MINUS_SRC_ALPHA,ONE,ONE_MINUS_SRC_ALPHA` | `NormalBlending` (default, `transparent: true`) |
  | `blend ONE,ONE_MINUS_SRC_ALPHA,ONE,ONE_MINUS_SRC_ALPHA` | `NormalBlending` with `premultipliedAlpha: true` |
  | `blend SRC_ALPHA,ONE,ONE,ONE` / `blend ONE,ONE` | `AdditiveBlending` (straight / premultiplied) |
  | `blend DST_COLOR,ONE_MINUS_SRC_ALPHA,ZERO,ONE` | `MultiplyBlending` with `premultipliedAlpha: true` |
  | anything else | `CustomBlending` with `blendSrc` / `blendDst` / `blendSrcAlpha` / `blendDstAlpha` / `blendEquation` |
  | `no-blend`, `no-depth-write`, `cull` | `transparent: false` or `NoBlending`, `depthWrite: false`, `side: FrontSide` |

- **Geometry**: `PlaneGeometry{…}` and `SphereGeometry{radius, widthSegments…}` give constructor parameters. Custom `BufferGeometry` gives its attribute names and vertex count; dump it with `--gl-buffers` when it is data (point clouds) rather than code.
- **Randomness**: port the generator with its calls in the same order and both pages see the same seeded `Math.random`, so particles land in the same places. When that isn't possible, load the dumped buffer for verification only, or judge with `compare.ts --blur`.
- **Frame-rate independence**: when the reference lerps per frame, keep the per-frame constant at 60 Hz, or convert it to `1 − (1 − k)^(dt / 16.67)` and say so in the report.

## Verifying

Capture the clone with the reference command, changing only `--url` and `--out`, then:

```bash
bun <skill>/scripts/compare.ts --ref ref/frames --clone clone-1/frames --out compare-1           # pixels and timing
bun <skill>/scripts/gl.ts compare --ref ref --clone clone-1 --grep "<canvas or scene filter>"    # canvas settings, draw structure, every channel
bun <skill>/scripts/easing.ts --track clone-1/gl-track.json --channel u_hover --compare-track ref/gl-track.json
```

- With `--clock virtual` the reference's noise floor is 0 %: two captures are identical, so every mismatch is the clone's.
- `gl.ts compare` fails a channel when its start or end is more than 80 ms off, its kind differs, or its mean error is over 5 % of the reference's range. It also lists canvas attribute, renderer setting and draw-structure differences: a missing pass, a different primitive count, a blend mode, a render cadence.
- When the content is stochastic and you did not port the generator, `compare.ts --blur 4` compares density, colour and motion, not dot positions. Report both numbers, sharp and blurred.

## Limits that remain

- Workers are seeded and traced (OffscreenCanvas included), but their clocks run in real time and workers started by workers are not reached. Main-thread waits on worker replies are still made deterministic.
- Canvases inside iframes are recorded in their frame but not exported. Capture the iframe's URL directly.
- WebGPU uniforms are raw buffer floats (`gpu:gb3@0[4]`) without names. Match them to WGSL struct fields by offset.
- Compute passes and GPU-side simulation (particles advanced in a shader) show up as their inputs only (uniforms and buffers). The motion lives in the shader you copy.
- Spector.js (`captureCanvas()` returns a JSON of one frame with full state per call) complements this for single-frame deep dives. The trace here is built for motion over time.
- Shaders, models and textures belong to their authors, like fonts and images. Read them to understand the effect, and copy them only when the user may.