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
