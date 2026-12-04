Zelda 3D (test): the EstebanPdN A Link to the Past 3DS port with a layered stereoscopic 3D experiment.

- `zelda3-3d-dialogue-stereo.patch` is applied to upstream commit `10ac582` by the workflow; no upstream source is stored here.
- The **Zelda 3D** workflow builds `zelda3-3d-v4.2.cia` and `zelda3-3d.3dsx` on every push to `Zelda3D/` and attaches them to a `zelda3d-ci-<n>` pre-release.
- Installs next to the regular app (own title ID `0x5A3D0`); shares `sdmc:/3ds/Zelda 3DS/` (ROM, saves, settings).
- Settings > Screen > **3D SETTINGS**: **3D DEPTH** (0-8) scales every effect (the console 3D slider scales it further); **TEXT BACKDROP** sets a black sheet behind dialogue text (0-100%); **ADVANCED** has +/- for the lift of FLOOR, SCENERY, OVERLAY, ACTORS and TEXT (tenths of the depth; negative sinks), plus RESET.
- Settings > Gameplay > **DANGER FLASH**: red pulsing screen edges at low health (OFF/LOW/MEDIUM/HIGH), timed with the heart beep.
- **3D LAYERS** (in 3D SETTINGS):
  - TEXT: only the dialogue text and border float.
  - DIORAMA (default, safe): flat floor; sprites, the overlay layer (tree tops, arches) and text float.
  - DIORAMA+: also lifts solid scenery (walls, shrubs, pews, chests, rocks, signs), found from the game's collision tile data. Experimental.
- The software renderer records which layer drew each pixel; the presenter slices the finished frame into planes per eye. Old 3DS uses the CPU renderer while 3D is active (may cost frame rate).
