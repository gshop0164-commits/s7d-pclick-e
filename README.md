# The Star Cartographer

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/gshop0164-commits/s7d-pclick-e/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/gshop0164-commits/s7d-pclick-e/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Selene, an astronomer alone in a copper-domed observatory on a mountain peak, must map the lost constellation — the Fox of the North — before a comet sweeps past tonight. A painted point and click adventure: a twinkling night sky, a brass telescope, a star chart waiting for its lines, and an orrery that sleeps until the sky is whole again.

## How to play

Selene carries two objects from the start: the **Star Lens** and the **Brass Compass**.

1. **Use the Star Lens on the Telescope** — the blurred stars sharpen, and the lost constellation shines clear.
2. **Use the Brass Compass on the Star Chart** — Selene inks the constellation's lines true, the orrery wakes and turns, and the sky is mapped.

Click a hotspot to use the carried object on it, or look at it for a hint from Selene. Click an object in the inventory strip to carry it instead.

## Controls

- **Mouse:** click a hotspot to use it, click an inventory object to carry it, click the Play again button on the win screen.
- **1 / 2 / 3:** select the Telescope, the Star Chart, or the Orrery.
- **Tab:** cycle through the hotspots.
- **Enter:** use the selected hotspot with the carried object.

## Details

- Painted 2D canvas art: a gradient night sky with nebulae, a twinkling star field, a comet, mountain ridges, a copper observatory dome, and Selene herself — robe rippling, arm raised to the stars.
- Synthesized WebAudio sound (clicks, a soft chime, a low cosmic rumble). No audio files, no network requests, no external fonts.
- Deterministic scenes: `?shot=start|play|end&seed=1` stages the opening, the mid-puzzle moment, and the win screen.
- Serve locally with `node serve.ts`, then open `http://localhost:8080`.
