Zelda 3D (test): the EstebanPdN A Link to the Past 3DS port with a dialogue-box 3D experiment.

- `zelda3-3d-dialogue-stereo.patch` is applied to upstream commit `10ac582` by the workflow; no upstream source is stored here.
- The **Zelda 3D** workflow builds `zelda3-3d-v4.2.cia` and `zelda3-3d.3dsx` on every push to `Zelda3D/` and attaches them to a `zelda3d-ci-<n>` pre-release.
- Installs next to the regular app (own title ID `0x5A3D0`); shares `sdmc:/3ds/Zelda 3DS/` (ROM, saves, settings).
- Settings > Screen > 3D DEPTH (0-8) sets how far the dialogue box floats out; the console 3D slider scales it.
