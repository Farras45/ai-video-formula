import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `LOCK v1 milo.lock.json: seed 90210, ref milo_ref.png, voice MiloWarm-01, Pixar 3D. [LOCK] verbatim every prompt; frozen, change=v2.
[LOCK] Milo, small orange tabby, big green eyes, blue knitted scarf; Pixar 3D, 9:16, 24fps, soft warm light; seed 90210; ref milo_ref.png.
CHARACTER: front/side/3 expr., ref/scene.
SOUND: ElevenLabs, 1 voice/char (Milo=MiloWarm-01); rain -18dB, piano -22dB, meow -6dB, master -14 LUFS; 1 motif, brighter/scene.
QUALITY: 1080x1920 24fps, Pixar look; motion+cam/scene.
FLOW: sheet>LOCK>stills>anim 5s>sound>grade>QC. Midjourney>Runway>DaVinci.
SCENES 'Milo and the Rain Lantern': S1 alone in rain, lantern out; push-in; rain -18dB. S2 lantern lights gold, rain→sparkles; close-up; piano up. S3 shares light w/ friends, 1 umbrella; crane up; meow -6dB.
CARRY-OVER: last frame = next 1st frame. DRIFT: frame 1 vs ref — scarf blue, eyes green; drift: re-render from LOCK, max 3 rerolls, never reword LOCK.
NEGATIVE: morphing, extra limbs, flicker, text, style change.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
