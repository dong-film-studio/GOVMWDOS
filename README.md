# MWD OS Government

The scientist's machine. Central Console plus one feed for each kind of data in the script.

## Deploy
Push to `main`, then Settings → Pages → `main` / root. The OS is at `/`.

## Feeds
| Feed | Script source |
|---|---|
| Night swarm | Scene 8, satellite concentration on the unlit hemisphere; UK status flips to DARK |
| Radar | Scene 8, signatures at increasing frequency, dormant objects on approach |
| Pod comparison | Scene 8, pod from orbit against the ground photo |
| Intel map | Scene 8, layers: military, missing, fatalities, reanimated |
| Casualty ledger | Scene 8, military losses by urban centre |
| Sightings | Scene 4, reports filling the map, uncertain trajectories |
| PCDI | Scenes 8 and 14, the index falling over the decade |
| Evolution | Scene 15, transit time against adaptation and attachment |
| Host transfer | Scene 8, click an infected host to neutralise it |
| Console | Speed 0.5× to 4×, replay all, Briefing and Everything layouts |

## Home
Press **MWD·GOV** (top left), the Home chip, or `Alt+H`. Tap a feed to launch it, or use its on/off switch to open or close the lane. Reorder with ↑ ↓. Layouts are presets plus "save current".

## URL params
`?noboot` `?nofull` `?nohome` `?open=swarm,radar`. F11 or tapping the boot screen goes fullscreen.

## Update (v0.3)
- **Night swarm** has two modes. **Live** is the film's present: the Americas are dark and swarmed, the UK is in daylight with a countdown to dusk. **Predicted** runs the same Earth fast, and the swarm keeps accumulating wherever it has been dark until the whole world, Britain included, is covered.
- **Radar, Intel map and Sightings** are now global: thousands of points, counted in millions and billions, heavily weighted to the dark side with only a few in daylight.
- **Maximise** any feed with ⤢ in its caption (or `max <feed>`). `Esc` restores.
- Home now uses icon tiles. Settings has themes, accent, text size, corners and lane count.

## v0.4
Every counter is now at full-invasion scale and keeps ticking: billions of entities, contacts, reports and recorded casualties, shown as full digits on the maps. Most points sit on the dark hemisphere, with a thin scatter in daylight.
Pod image: put `pod.png` in `assets/`. It is used in Pod comparison, as the dormant objects on Radar and in Evolution.

## v0.5: one world model
Every screen reads the same model, so the numbers always agree.
- 8.3 billion people. Each country is capped at 75% missing or dead.
- About 3.0 billion involved when the scientist calls (T+0), about 5.0 billion ten minutes later, then slowing toward the cap.
- The UK is still in daylight: a few hundred cases at T+0 (London is a handful of those). The US is in the tens of millions and growing fastest.
- Categories: missing 58%, fatalities 42%, reanimated is 30% of fatalities, military is 0.8% of fatalities.
- **Regional totals** lists every country. **Console** has a scenario clock with jumps to the start of the call, +5 min and +10 min, plus pause and speed.
- The LEO-OBS-7 lidar scan is in `assets/` and used in Pod comparison, with the cut-out as the dormant objects on Radar.
