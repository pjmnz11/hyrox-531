# HYROX 531

A single-file, offline-first training app that runs Wendler's 5/3/1 linear strength progression alongside HYROX race conditioning.

Built for the gym floor: load it once on wifi, add it to your phone's home screen, and it works with no signal at all. All training data lives in `localStorage` on the device — nothing is uploaded anywhere.

## What's in it

**Strength** — 5/3/1 on four main lifts (back squat, bench press, deadlift, overhead press). Three-week waves (5s / 3s / 5-3-1) plus a deload, computed from a Training Max at 90% of your 1RM. Training maxes auto-increase by cycle (+5 kg lower body, +2.5 kg upper body). AMRAP sets feed an estimated 1RM curve.

**Every weight is shown in kg and lb** — set loads, plate combinations, training maxes, warm-ups, race station loads. Weights are entered and stored in kg; the lb value is always displayed beside it.

**Plate loading** — every set shows a barbell diagram and the exact plate combination per side. Two plate sets are supported and switchable in Setup:

| System | Plates available | Default bar | Rounding |
|---|---|---|---|
| Kilograms | 25 · 20 · 15 · 10 · 5 · 2.5 · 1.25 · 0.5 kg | 20 kg | 2.5 kg |
| Pounds | 45 · 35 · 25 · 10 · 5 · 2.5 lb | 45 lb | 5 lb |

Pounds is a full-unit mode, not a display conversion: training maxes, set weights, rounding and cycle increments (+10 lb lower body, +5 lb upper) all run in pounds, so every prescribed weight lands on a plate combination you can actually load. Storage stays canonical in kg underneath.

**Race model** — your logged benchmarks feed the race prediction automatically. A standalone station time is scaled by a fatigue multiplier (×1.08 at the front of the race through ×1.19 at the back, where you are five kilometres deep). Type over any split to override it; clear the overrides to fall back to benchmarks.

**Conditioning** — a six-day HYROX template: Squat + Sled Push / Engine (ergs + aerobic) / Bench / Deadlift + Carry / Press + Wall Balls / Long session. Station work is programmed at the official Men's Open loads.

**Periodisation** — a rolling 24-week arc. Cycles 1–2 are Base, 3–4 Build, 5+ Peak. Each phase swaps the Tuesday and Saturday sessions for harder, more specific work. No race date required; add one anytime and the countdown appears.

## Official Men's Open loads

| Station | Distance | Load |
|---|---|---|
| SkiErg | 1,000 m | bodyweight |
| Sled Push | 50 m | 152 kg |
| Sled Pull | 50 m | 103 kg |
| Burpee Broad Jumps | 80 m | bodyweight |
| Row | 1,000 m | bodyweight |
| Farmers Carry | 200 m | 2 × 24 kg |
| Sandbag Lunges | 100 m | 20 kg |
| Wall Balls | 100 reps | 6 kg to 3.0 m |

8 × 1 km run, one before each station.

## Design rules baked in

- Hard lifting and hard conditioning never land on the same day.
- The Saturday long session is the priority session — never cut it.
- Deload week drops main lifts to 40/50/60% and halves conditioning volume.
- If recovery suffers: cut the Tuesday erg block to 3 rounds and skip the Wednesday optional run.

## Data ownership

Setup → Export backup writes a JSON file. Import restores it. Do this before switching phones.

## Deploying

Static files, no build step:

```bash
python3 -m http.server 8899   # local preview
```

Hosted via GitHub Pages. `sw.js` is network-first for the shell (so updates land on next load) and cache-first for assets (so it opens instantly offline).
