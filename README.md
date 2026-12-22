# Optical Lab VR 2

A browser and WebXR optics game. Align the laser, inspect the beam, image samples and escape through the wardrobe in Stores.

## Play

Serve the repository root over HTTPS for a headset. For desktop development run `python -m http.server 8080` and open [localhost](http://localhost:8080/?nointro). For the alignment challenge use [Reviewer 2](http://localhost:8080/?nointro#review). The app runs from index.html without a build step.

For GitHub Pages select **Settings → Pages → Deploy from a branch → main → / (root)** and save. After deployment the intended address is [Optical Lab VR 2](https://simy-p.github.io/optical-lab-vr-2/). Select **Enter VR** in a compatible headset browser.

Three.js r169 and its add-ons load from jsDelivr. The original optical-lab-vr Pages site still supplies recorded voices and safety videos. External radio, video and optional jukebox services need connectivity. Keep the original site online. The two sites share a browser origin and can share existing game preferences.

## Find the new features

The AFIG console sits beside the main level board. Use the mouse or controller ray and trigger. Walk with WASD or the movement thumbstick. Use the other stick to turn. Use the grip to pick up optics. Physical hand tracking depends on headset support.

| Console tab | Controls |
| --- | --- |
| Beam | Cycle the scope input, laser output and thermal meter. Switch between 5 and 10 seconds, hold the trace or clear it. The plotted signal is power over time, with a separate normalised Gaussian profile. |
| FLIM | Select the aligned microscope or the 1.2 ns and 3.8 ns calibration samples. Cycle exposure, sample and hold. Room 2.13 has its own microscope and console. |
| Alignment | Select a bench mirror and adjust yaw in 0.01°, 0.05° or 0.1° increments. The blue and brass screws work directly. Select the turret to change magnification and field width. |
| Lab | Cycle brightness, mute the hum, call a visitor or open the corridor outside a safety or lava challenge. An inspection can also occur during play. |

**Phone and tablet controls** — a touch D-pad appears after the title screen on devices with a coarse pointer. Hold ↑/↓ for forward/back and ←/→ to strafe; slide a thumb across the pad or hold two directions to move diagonally. Drag the scene to look around and tap or drag the equipment as usual. The D-pad disappears in immersive VR. For desktop testing, append `?touch=1` (or `&touch=1` to an existing query).

**Shortcuts** include L for lights, H for hum, O for objectives, J for Reviewer 2 and Shift+J for an inspection. V remains the IR viewer.

In Stores (2.17), open the wardrobe and walk through. Drag to look around on desktop. Walk towards the lamp and the gate or select the sign. Inside the hall select the plaque above the thrones. Walk back through the arches or press Escape to return to Stores. The lab timer pauses during this trip.

## FLIM laboratory (2.13)

Open the corridor from the Lab tab and enter 2.13, or [start at the bench](https://simy-p.github.io/optical-lab-vr-2/?v=66a5513&nointro&flim). Turn on Pilot. Steer M1 and M2 in yaw (Y) and pitch (P) to centre the near and far targets and minimise port angle. The front keys and wall display control the same instrument. There is a 0.01° fine step on the wall display. Cycle the sample and 20×/40×/60× objectives, adjust Z and start TCSPC once the beam is aligned and the sharpness exceeds 80%. Exposure changes photon counts. Hold pauses acquisition; changing the optics or sample clears the readout. The 2.5 ns bead standard and the cellular/spheroid textures are synthetic. The wall-mounted histogram is a noisy centre decay; the lifetime map is a model.

## Simulation limits

The scope is a low-rate power monitor. Beam widths are calculated from the traced Gaussian parameters. Light spill is a visual approximation. The six objective choices illustrate magnification and use a simplified resolution model. Existing alignment challenges keep their own numerical targets.

The FLIM display uses an illustrative synthetic field and a 128-bin, 12.8 ns decay for the centre. Photon counts use Poisson sampling with a Gaussian approximation for large bins. The estimator inverts the finite-window mean for a monoexponential decay. There is no instrument response correction or measured sample data. The map is modelled, not a pixelwise fit. This game does not replace laser safety training or calibrated instrumentation.

## Tests

Run `npm install` then `npm test` with Node 20 or later. The tests use the canvas package and Three.js r169. The test checks module syntax and exercises the console, lifetime statistics, mirror adjustments, visitors and winter transitions with simulated scene objects. A second test uses actual Three.js ray intersections to exercise the room 2.13 bench. A third test exercises mobile input, movement, multiple pointers, cancellation, keyboard compatibility and XR visibility. These tests do not launch WebXR.

Before release on a physical headset check both eye views, shutter and goggles, controller grip, trigger and haptics, headset audio, the portal return and frame rate with the room lights dimmed. Use the calibration standards to check acquisition without aligning the microscope first.
