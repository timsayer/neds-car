# Withywindle • The House of Tom Bombadil · v4

A playable, standalone single-player study of [stage 04](https://github.com/timsayer/neds-car/blob/f175b2e99fd3c2782984fada976b563f9391deab/design/lotr/master-storyboard.md#stage-04-bombadil) for Ned’s Car. Only the garden section is included. Start in the forest, follow the river, take the right hairpin and cross the ford. The finish is on the misty rise. The stage has its own per-device best time for each mode. It does not post race results to the main game.

## Play

Use landscape mode. Press Drive to start the countdown. Beginner follows the road automatically. Intermediate adds braking. Advanced requires the accelerator. The familiar tilt, buttons and arrows remain available. C changes cameras, R looks back, Escape pauses. Race Again restarts this section with no trip through earlier stages.

## Arrival

The garden gable has a timber window box with the householder’s name painted into its front plank. There is no board beside the hives. The location title waits until the kart has slowed on the garden bend. Its timing follows distance and speed in each driving mode, so a stop or replay cannot skip the cue.

The chase camera eases wider through the turn to keep the full name and the two hosts together on screen. The change is strongest on tablets. The map takes less space on short landscape displays. The car, track, steering, speed, performance, audio and ford are unchanged.

See the [water crossing notes](../../design/lotr/water-interaction.md) for the future Rivendell pass.

## Performance and staging

The original performers are Rowan, a red-coated musician in a green beret, and Iris, a river gardener in a teal dress. They stand in for the two hosts in the storyboard. No film footage, existing game art from another franchise or recorded dialogue is included. The countdown, engine and tyre effects use the normal driving audio. Filtered water noise rises at the ford. The stage plays no background music.

| Portion of route | Staging |
| --- | --- |
| 0–24% | Descend out of the trees. The brook runs alongside the lane, and the thatched cottage and hives appear ahead. |
| 24–45% | Turn onto the worn garden track. Rowan crosses the raised grass in skipping steps, waves and brings out a bouquet. Iris steps towards him. |
| 45–54% | Turn around the inside garden. Both arms reach for the same bouquet with a two-joint solution. Ownership transfers between the two grips. |
| 54–64% | Iris turns with the lilies. The petals fan out while both hosts move towards the far end of the bend. |
| 64–81% | Wave goodbye beneath the rose arbour. The track turns back to earth and the kart accelerates. |
| 81–100% | Cross the shallow stream with tyre spray and climb towards the standing stones. |

The 219 m spline uses the original game's vehicle, driving integrator, road frames, controls and HUD. The active bend sweeps about 171 degrees. There are no cutaways or scripted stops. All important actions use local route progress. Holding the brakes cannot skip the transfer. The sound cues and petals are cosmetic.

## Build and verification

Run `npm ci` then `npm run build` in cinematic/withywindle-v4. The native game modules resolve from ../../docs. Only dist is served at docs/withywindle-preview-04. The prebuilt models and textures are included.

Install Python Playwright and Chromium for `npm test`. Set CHROMIUM_PATH to override the browser binary. Five landscape layouts check the title below the driving display. Tests project the actual window box lettering and trace sight lines to its four corners from both edges and the middle of the lane. The full name must stay in frame and below the minimap for at least three seconds on each timed run in the chase view. The timed drive tests check the count, replay, tyre contact, race duration, steering and brakes. Visibility checks project both faces onto three landscape aspect ratios from the left, centre and right, and test the line of sight against the merged garden geometry. Capture test frames with `python tools/test_stage.py shots` and PREVIEW_URL pointing to a local server. The gaze check covers both waves at racing distance. Run tools/test_audio.py against PREVIEW_URL to verify all pitched cues end at the start signal. The smoke test starts the live game loop and switches graphics modes. Mobile sensor calibration and hardware rendering speed need a physical device.

To regenerate the two figures, place the CC0 MakeHuman base.obj at tools/assets/makehuman-base.obj, use Blender 4.3 in background mode with tools/build_pair.py, then run tools/optimise_models.sh. For a Rowan-only rebuild set ROWAN_ONLY=1 when starting Blender and pass public/models/rowan.glb to the optimiser. The stock game supplies the kart, fonts and driving audio. The grass, wood, stone, dirt and sky use existing Poly Haven textures from Trial 05. See THIRD-PARTY-NOTICES.txt for credits.
