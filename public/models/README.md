# 3D model

The site currently renders a **procedural Toyota AE86** built from Three.js
geometry (`src/components/three/AE86Model.tsx`). No model file is needed.

To use a licensed GLB instead:

1. Put the file here, e.g. `public/models/ae86.glb`.
2. Set `media.ae86Model` to `"/models/ae86.glb"` in `src/config/site.ts`.
3. Adjust `media.ae86ModelOptions` until it sits right (see the main README).

Only use a model you have the right to publish (bought, commissioned, or
released under a licence such as CC-BY, with attribution where required).
