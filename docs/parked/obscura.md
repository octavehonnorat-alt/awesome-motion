# Parked: Obscura, and the first round of M1 concepts

> Parked on 25 December 2026. The owner wants small elements and heroes built from them first; this is a room to move through, so it waits for the experiences batch.

Three concepts that differ in idea, not in styling. Each lists the one moment a
visitor will remember, the interaction, the light and the pacing.

## A. Obscura: a dark room that turns out to be a camera (parked)

You are in a dark room in the evening. The blind is down. You put a hole in it.

- **The moment.** The camera follows the needle of light round to the far wall,
  where the harbour outside is hanging upside down across the plaster, the
  chair and the bed. Then the *room* rolls over, the harbour comes upright, and
  the sign on the warehouse roof can be read: EVERY DARK ROOM IS A CAMERA.
- **The interaction.** Press the blind to pierce it. Hold to tear the hole wider:
  the picture gets brighter and softer. Pierce again and a second picture lands
  on top of the first. After eight, the picture has drowned in light, because
  a window is only a great many pinholes. Drag to turn the room.
- **The light.** One physical source, the evening outside, entering through holes
  a few millimetres wide. Everything visible in the room is lit by the picture:
  direct light, bounced light, dust, varnish.
- **The pacing.** Near-black and still (3 s). A sudden needle (0.3 s). A slow
  turn while your eyes adapt (3 s). A held breath. The roll (3 s). Then an
  evening that keeps falling for as long as you stay.

## B. Characteristic: the lighthouse you have to turn

Night, sea, a first-order Fresnel lens in close-up: brass and a cage of glass
prisms. The page is black except where the beam lands.

- **The moment.** The beam swings through the lens and straight across your eyes.
  The screen burns white, and the headline is left behind as an after-image.
- **The interaction.** Push the lens. It weighs four tonnes on a mercury bath, so it
  starts slowly and does not want to stop. What the beam touches is what you can read.
- **The light.** A single rotating source; glass caustics near, fog far.
- **The pacing.** Metronomic: every sea light has its own published rhythm.

## C. Nap: a headline brushed into velvet

A bolt of dark velvet fills the screen under one raking lamp. There is no
ink on it anywhere.

- **The moment.** You stroke the cloth, the pile lies down the other way, and you
  realise the smudges you were making were half of a sentence.
- **The interaction.** A hand on fabric: direction, pressure, and the urge to smooth it over again.
- **The light.** Grazing, warm, almost horizontal. Contrast comes from fibre angle alone.
- **The pacing.** The visitor's. Nothing moves until touched.

## Why A

1. **The idea and the interaction are the same thing.** In B the visitor aims a
   light and in C they rub a surface. In A they *build a camera*, and every
   gesture is an experiment whose result is physically right: hole size trades
   sharpness for brightness, and each new hole adds a displaced picture.
2. **It has a turn.** The roll changes what you believe you are looking at. B's
   flash and C's reveal are strong, but they do not change the meaning of the room.
3. **It explains its own headline.** The sentence is true, and the visitor has
   just proved it.
4. **It suits the machine.** A static room under changing light can carry
   path-traced bounce light in a few textures, so realism is not paid for in
   frame time.

B is a good candidate for a scroll piece and C for a material piece. Both stay in ROADMAP.md.

## The physics, and what it forces

- A pinhole image on an opaque wall, seen from inside the room, is upside down
  **and mirrored** once you turn it upright. So a normal sign would read
  backwards. The harbour sign therefore faces the town: from this window you only
  ever see the *back* of it. The dark room is the one place across the water
  where it reads correctly. The struts are visible for that reason.
- For a scene at infinity, moving the hole by Δ moves the picture by exactly Δ.
  That is why a click a little to the right gives a second picture a little to the right.
- A point outside becomes a disc the size of the hole, so blur in the texture is
  `hole diameter / distance`.
- Liberty taken: a real room this size needs minutes of exposure (Morell's
  photographs ran to hours). The eye here adapts in seconds, and exposure is
  roughly 10^4 times what it would be.

## What was found when looking for comparable work (searched 25 December 2026)

- [Abelardo Morell's *Camera Obscura* photographs](https://www.lensculture.com/articles/abelardo-morell-outside-in-upside-down-and-now-in-color):
  the visual reference for rooms wearing the landscape outside. Stills; no interaction, no roll.
- Teaching simulators: [pinhole-camera-3d](https://github.com/fkhsq/pinhole-camera-3d),
  [qemqemqem/pinhole](https://github.com/qemqemqem/pinhole),
  [fnordjes/pinhole-simulator](https://github.com/fnordjes/pinhole-simulator) and
  [physandbox](https://physandbox.com/optics/pinhole-camera). They
  show ray diagrams or a film plane, not an inhabited room, and none was found that lets you add holes.

The search was short, so the claim is limited to this: no room-scale, art-directed,
interactive version was found. That is not proof that none exists.

## Direction, fixed before production code

| | |
|---|---|
| **Place** | A rented room over a harbour. Plaster walls, varnished boards, iron bed, bentwood chair, enamel lamp. Every object is chosen to be read twice: upside down, the lamp becomes a beacon standing in the water. |
| **Camera** | 1.55 m eye height. Opens on the blind (fov 42°), turns 180° past the door while crossing the room, settles 4.9 m from the wall (fov 50°), then rolls 180° about the view axis. |
| **Light** | Low sun behind the town, so the roofs and the sign are silhouettes against the brightest part of the sky and the water carries the glitter towards you. It sets while you watch; then windows and sign come on. |
| **Palette** | Taken from the subject. Dark: umber and unlit plaster. Picture: brass sky, slate-green water, soot-blue facades. No colour is added that the evening does not supply. |
| **Type** | Jost, a libre revival of the 1920s geometric sans painted on and bolted to European harbour buildings. It is the sign outside and the caption inside. |
| **Timing** | Pierce 0.3 s; turn 3.2 s; eyes adapt with a 1.6 s time constant; hold 0.9 s; roll 3.0 s with weight, settling once. |
