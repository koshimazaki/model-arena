// The Draw Control comparison: four scenes, five models each, one take per model per scene
// (the take marked inComparison in Draw Control's published/index.json, read 14 Dec 2026).
// Clips load from the R2 bucket under draw-control/takes/ (src), the same files as the Draw Control gallery;
// Cloudflare Pages ignores range requests, so clips served from a Pages site cannot be kept on one clock.
// The two guides are lighter copies (draw-control/takes/guide-ex1-web.mp4, guide-ex2-web.mp4) of the bucket's
// full/guide-ex1.mp4 and full/guide-ex2.mp4, so a first visit does not stall on them. Posters are in media/.
// take: the gallery's take label. res: the size asked for in the saved request, or, for an
// archive take, the size of the original file. cost: costUsd as the Runware API returned it
// (null: not recorded). secs: generation time, recorded for none of these takes (null).
// dur: the gallery's length in seconds. review: the gallery's written review, where there is one.
window.DRAW_CONTROL_CLIPS = [
  // guide
  {"scene": "guide", "role": "main", "id": "drawing-ex1", "input": true, "model": "draw-control-map", "label": "The drawing, played back in Draw Control", "dur": 14.04},
  {"scene": "guide", "role": "main", "id": "flyer-guide", "input": true, "model": "draw-control-guide", "label": "The guide, from Draw Control", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/guide-ex1-web.mp4", "poster": "media/guide-ex1.jpg"},
  {"scene": "guide", "role": "main", "id": "r2-flyer-flux-2", "model": "flux-3-1-video", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/r2-flyer-flux-2.mp4", "poster": "media/r2-flyer-flux-2.jpg", "take": "Retry 2 · 1080p", "res": "1920×1088 (request)", "cost": 1.61, "secs": null, "dur": 14.0, "review": "Selected for the comparison cut. The taillights stay in view through the bank at 5–8 s, then the camera rises over the car.", "prompt": "an unbranded flying car, sleek and low (the orange figure; white marks its nose), a futuristic city at night, neon signs on tall towers, light rain on empty streets, it flies down the avenue, turns left into a narrow gap between the towers and comes down to land between the buildings\n\nUse image 1 for the subject and image 2 for the setting. Video 1 controls the camera, direction of travel and timing. Preserve the exact music and rhythm of audio 1. A single car maintains forward flight. The white nose leads the direction of travel throughout. It makes one left turn and descends nose first. Keep its heading steady as the camera moves behind and above it. No spin or full rotation."},
  {"scene": "guide", "role": "main", "id": "archive-224d7eae", "model": "runware-kling-4", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/archive-224d7eae.mp4", "poster": "media/archive-224d7eae.jpg", "take": "Archive", "res": "1280×720 (file)", "cost": null, "secs": null, "dur": 14, "review": "Radek’s review: strongest match to the drawn movement.", "prompt": "an unbranded flying car, sleek and low (the orange figure; white marks its nose), a futuristic city at night, neon signs on tall towers, light rain on empty streets, it flies down the avenue, turns left into a narrow gap between the towers and comes down to land between the buildings"},
  {"scene": "guide", "role": "main", "id": "happywan-flyer", "model": "happywan", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/happywan-flyer.mp4", "poster": "media/happywan-flyer.jpg", "take": "Take 1 · 1080p", "res": "1920×1080 (request)", "cost": 5.8083, "secs": null, "dur": 14.0, "prompt": "an unbranded flying car, sleek and low (the orange figure; white marks its nose), a futuristic city at night, neon signs on tall towers, light rain on empty streets, it flies down the avenue, turns left into a narrow gap between the towers and comes down to land between the buildings\n\nUse image 1 for the subject and image 2 for the setting. Video 1 controls the camera, direction of travel and timing. Preserve the exact music and rhythm of audio 1. A single car maintains forward flight. The white nose leads the direction of travel throughout. It makes one left turn and descends nose first. Keep its heading steady as the camera moves behind and above it. No spin or full rotation."},
  {"scene": "guide", "role": "main", "id": "archive-febe9cb1", "model": "runware-seedance-2-5", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/archive-febe9cb1.mp4", "poster": "media/archive-febe9cb1.jpg", "take": "Archive", "res": "1280×720 (file)", "cost": null, "secs": null, "dur": 14, "review": "Radek’s review: the most natural, cinematic flight.", "prompt": "an unbranded flying car, sleek and low (the orange figure; white marks its nose), a futuristic city at night, neon signs on tall towers, light rain on empty streets, it flies down the avenue, turns left into a narrow gap between the towers and comes down to land between the buildings"},
  {"scene": "guide", "role": "main", "id": "r2-flyer-minimax-1", "model": "runware-h3", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/r2-flyer-minimax-1.mp4", "poster": "media/r2-flyer-minimax-1.jpg", "take": "Round 2 · 1 · 1440p", "res": "2560×1440 (request)", "cost": 3.64, "secs": null, "dur": 14.4, "review": "Keeps the car visible through the bank, then pitches to a front view. The overhead landing from the guide is lost.", "prompt": "an unbranded flying car, sleek and low (the orange figure; white marks its nose), a futuristic city at night, neon signs on tall towers, light rain on empty streets, it flies down the avenue, turns left into a narrow gap between the towers and comes down to land between the buildings\n\nUse the first image for the car and the second for the city. Match the reference video camera, orientation, movement and timing. Carry the exact music embedded in that video. Keep the single car in view as it turns left between the towers and lands."},
  // guide-runner
  {"scene": "guide-runner", "role": "main", "id": "runner-guide", "input": true, "model": "draw-control-guide", "label": "The guide, from Draw Control", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/guide-ex2-web.mp4", "poster": "media/guide-ex2.jpg"},
  {"scene": "guide-runner", "role": "main", "id": "r2-runner-flux-1", "model": "flux-3-1-video", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/r2-runner-flux-1.mp4", "poster": "media/r2-runner-flux-1.jpg", "take": "Round 2 · 1 · 1080p", "res": "1920×1088 (request)", "cost": 1.61, "secs": null, "dur": 14.0, "review": "The runner opens side-on. Passing taxis obscure her near the hop before the high street view.", "prompt": "a young woman running, athletic, in black running kit and white trainers, shot like a running-shoe advert (the orange figure; white marks her chest), a New York street in the morning, shops and cafés along the pavement, yellow cabs, shot on film with visible grain, close on her trainers as she runs, then alongside her as she passes behind the shopfronts and shows through the gaps, a quick hop over a puddle in a gap, then a high view of the whole street\n\nUse image 1 for the subject and image 2 for the setting. Video 1 controls the camera, direction of travel and timing. Preserve the exact music and rhythm of audio 1. Hold the final high view for the remaining time."},
  {"scene": "guide-runner", "role": "main", "id": "archive-316c556f", "model": "runware-kling-4", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/archive-316c556f.mp4", "poster": "media/archive-316c556f.jpg", "take": "Archive", "res": "1280×720 (file)", "cost": null, "secs": null, "dur": 12},
  {"scene": "guide-runner", "role": "main", "id": "happywan-runner", "model": "happywan", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/happywan-runner.mp4", "poster": "media/happywan-runner.jpg", "take": "Take 1 · 1080p", "res": "1920×1080 (request)", "cost": 5.2083, "secs": null, "dur": 14.0, "prompt": "a young woman running, athletic, in black running kit and white trainers, shot like a running-shoe advert (the orange figure; white marks her chest), a New York street in the morning, shops and cafés along the pavement, yellow cabs, shot on film with visible grain, close on her trainers as she runs, then alongside her as she passes behind the shopfronts and shows through the gaps, a quick hop over a puddle in a gap, then a high view of the whole street\n\nUse image 1 for the subject and image 2 for the setting. Video 1 controls the camera, direction of travel and timing. Preserve the exact music and rhythm of audio 1. Hold the final high view for the remaining time."},
  {"scene": "guide-runner", "role": "main", "id": "r3-runner-seedance-2", "model": "runware-seedance-2-5", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/r3-runner-seedance-2.mp4", "poster": "media/r3-runner-seedance-2.jpg", "take": "Take 2 · 1080p", "res": "1920×1080 (request)", "cost": 9.47953125, "secs": null, "dur": 14.0, "review": "Selected for the clearer runner silhouette. She is visible between the windows near 6.35 s and again at 7.5 s. The shopfront still hides the hop at 6.65 s.", "prompt": "a young woman running, athletic, in black running kit and white trainers, shot like a running-shoe advert (the orange figure; white marks her chest), a New York street in the morning, shops and cafés along the pavement, yellow cabs, shot on film with visible grain, close on her trainers as she runs, then alongside her as she passes behind the shopfronts and shows through the gaps, a quick hop over a puddle in a gap, then a high view of the whole street\n\nUse @Image1 for the subject, @Image2 for the setting, @Video1 for camera and subject motion, and @Audio1 for the exact original music and timing. Hold the final high view for the remaining time."},
  {"scene": "guide-runner", "role": "main", "id": "r2-runner-minimax-1", "model": "runware-h3", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/r2-runner-minimax-1.mp4", "poster": "media/r2-runner-minimax-1.jpg", "take": "Round 2 · 1 · 1440p", "res": "2560×1440 (request)", "cost": 3.38, "secs": null, "dur": 14.4, "review": "Holds the trainers in close-up, tracks alongside the runner and cuts wide to an elevated intersection at about 8 s.", "prompt": "a young woman running, athletic, in black running kit and white trainers, shot like a running-shoe advert (the orange figure; white marks her chest), a New York street in the morning, shops and cafés along the pavement, yellow cabs, shot on film with visible grain, close on her trainers as she runs, then alongside her as she passes behind the shopfronts and shows through the gaps, a quick hop over a puddle in a gap, then a high view of the whole street\n\nUse the first image for the subject and the second image for the setting. Follow the reference video camera, subject trajectory and timing. Preserve its original embedded music. Hold the final high view for the remaining time."},
  // guide-skater
  {"scene": "guide-skater", "role": "main", "id": "runner-guide", "input": true, "model": "draw-control-guide", "label": "The guide, from Draw Control", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/guide-ex2-web.mp4", "poster": "media/guide-ex2.jpg"},
  {"scene": "guide-skater", "role": "main", "id": "skater-flux-3.1", "model": "flux-3-1-video", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/skater-flux-3.1.mp4", "poster": "media/skater-flux-3.1.jpg", "take": "not labelled", "res": "1920×1088 (request)", "cost": 1.38, "secs": null, "dur": 11, "review": "Radek’s review: precise placement, with less energy in the skating.", "prompt": "an anime-style skateboarder in a loose hoodie and sneakers, drawn with clean outlines and flat colours (the orange figure; white marks the chest), an anime city street in the afternoon, shops and cafés along the pavement, cel-shaded, soft sky, close on the skateboard's wheels and deck as they push along, then alongside them as they pass behind the shopfronts and show through the gaps, an ollie in a gap, then a high view of the whole street"},
  {"scene": "guide-skater", "role": "main", "id": "archive-ea43cecf", "model": "runware-kling-4", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/archive-ea43cecf.mp4", "poster": "media/archive-ea43cecf.jpg", "take": "Archive · selected", "res": "1280×720 (file)", "cost": null, "secs": null, "dur": 11},
  {"scene": "guide-skater", "role": "main", "id": "happywan-skater", "model": "happywan", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/happywan-skater.mp4", "poster": "media/happywan-skater.jpg", "take": "Take 1 · 1080p", "res": "1920×1080 (request)", "cost": 5.2083, "secs": null, "dur": 14.0, "prompt": "an anime-style skateboarder in a loose hoodie and sneakers, drawn with clean outlines and flat colours (the orange figure; white marks the chest), an anime city street in the afternoon, shops and cafés along the pavement, cel-shaded, soft sky, close on the skateboard's wheels and deck as they push along, then alongside them as they pass behind the shopfronts and show through the gaps, an ollie in a gap, then a high view of the whole street"},
  {"scene": "guide-skater", "role": "main", "id": "archive-467386d7", "model": "runware-seedance-2-5", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/archive-467386d7.mp4", "poster": "media/archive-467386d7.jpg", "take": "Archive", "res": "1280×720 (file)", "cost": null, "secs": null, "dur": 11},
  {"scene": "guide-skater", "role": "main", "id": "r3-skater-minimax-2", "model": "runware-h3", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/r3-skater-minimax-2.mp4", "poster": "media/r3-skater-minimax-2.jpg", "take": "Take 2 · 1440p", "res": "2560×1440 (request)", "cost": 3.38, "secs": null, "dur": 14.4, "review": "The full rider and board are visible in the air at the 6.65-second ollie cue. The camera climbs above the street earlier than the guide.", "prompt": "an anime-style skateboarder in a loose hoodie and sneakers, drawn with clean outlines and flat colours (the orange figure; white marks the chest), an anime city street in the afternoon, shops and cafés along the pavement, cel-shaded, soft sky, close on the skateboard's wheels and deck as they push along, then alongside them as they pass behind the shopfronts and show through the gaps, an ollie in a gap, then a high view of the whole street\n\nUse the first image for the subject and the second image for the setting. Follow the reference video camera, subject trajectory and timing. Preserve its original embedded music. Hold the final high view for the remaining time."},
  // guide-forklift
  {"scene": "guide-forklift", "role": "main", "id": "runner-guide", "input": true, "model": "draw-control-guide", "label": "The guide, from Draw Control", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/guide-ex2-web.mp4", "poster": "media/guide-ex2.jpg"},
  {"scene": "guide-forklift", "role": "main", "id": "r2-forklift-flux-1", "model": "flux-3-1-video", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/r2-forklift-flux-1.mp4", "poster": "media/r2-forklift-flux-1.jpg", "take": "Round 2 · 1 · 1080p", "res": "1920×1088 (request)", "cost": 1.61, "secs": null, "dur": 14.0, "review": "Holds the yellow forklift and pallet across the pillar passes, then rises to the wide factory view.", "prompt": "an industrial forklift carrying a pallet, yellow and black (the orange figure; white marks its front), a car factory floor, the grey blocks are its steel pillars and machines, car bodies on the line, robot arms, overhead lights, close on its front wheel as it drives along, then alongside it as it passes behind the factory pillars and between the stations, a bump over a floor plate in a gap, then a high view of the whole factory floor\n\nUse image 1 for the subject and image 2 for the setting. Video 1 controls the camera, direction of travel and timing. Preserve the exact music and rhythm of audio 1. Hold the final high view for the remaining time."},
  {"scene": "guide-forklift", "role": "main", "id": "r2-forklift-kling-1", "model": "runware-kling-4", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/r2-forklift-kling-1.mp4", "poster": "media/r2-forklift-kling-1.jpg", "take": "Round 2 · 1 · 1080p", "res": "1920×1080 (request)", "cost": 3.948, "secs": null, "dur": 14.0, "review": "The wheel close-up gives way to side tracking behind the pillars. The overhead finish reveals the factory floor.", "prompt": "an industrial forklift carrying a pallet, yellow and black (the orange figure; white marks its front), a car factory floor, the grey blocks are its steel pillars and machines, car bodies on the line, robot arms, overhead lights, close on its front wheel as it drives along, then alongside it as it passes behind the factory pillars and between the stations, a bump over a floor plate in a gap, then a high view of the whole factory floor\n\nUse <<<image_1>>> for the forklift, <<<image_2>>> for the factory, and <<<video_1>>> for the camera, forklift movement and original music timing. Hold the final high view for the remaining time."},
  {"scene": "guide-forklift", "role": "main", "id": "happywan-forklift", "model": "happywan", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/happywan-forklift.mp4", "poster": "media/happywan-forklift.jpg", "take": "Take 1 · 1080p", "res": "1920×1080 (request)", "cost": 5.2083, "secs": null, "dur": 14.0, "prompt": "an industrial forklift carrying a pallet, yellow and black (the orange figure; white marks its front), a car factory floor, the grey blocks are its steel pillars and machines, car bodies on the line, robot arms, overhead lights, close on its front wheel as it drives along, then alongside it as it passes behind the factory pillars and between the stations, a bump over a floor plate in a gap, then a high view of the whole factory floor\n\nUse image 1 for the subject and image 2 for the setting. Video 1 controls the camera, direction of travel and timing. Preserve the exact music and rhythm of audio 1. Hold the final high view for the remaining time."},
  {"scene": "guide-forklift", "role": "main", "id": "archive-cba0b6ba", "model": "runware-seedance-2-5", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/archive-cba0b6ba.mp4", "poster": "media/archive-cba0b6ba.jpg", "take": "Archive", "res": "1280×720 (file)", "cost": null, "secs": null, "dur": 12},
  {"scene": "guide-forklift", "role": "main", "id": "r2-forklift-minimax-1", "model": "runware-h3", "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/r2-forklift-minimax-1.mp4", "poster": "media/r2-forklift-minimax-1.jpg", "take": "Round 2 · 1 · 1440p", "res": "2560×1440 (request)", "cost": 3.38, "secs": null, "dur": 14.4, "review": "Keeps the wheel close-up and pillar passes. The high factory view arrives around 11 s, later than the guide’s rise.", "prompt": "an industrial forklift carrying a pallet, yellow and black (the orange figure; white marks its front), a car factory floor, the grey blocks are its steel pillars and machines, car bodies on the line, robot arms, overhead lights, close on its front wheel as it drives along, then alongside it as it passes behind the factory pillars and between the stations, a bump over a floor plate in a gap, then a high view of the whole factory floor\n\nUse the first image for the subject and the second image for the setting. Follow the reference video camera, subject trajectory and timing. Preserve its original embedded music. Hold the final high view for the remaining time."},
];

// Kling V4.5 Preview against Kling VIDEO 4.0 (draw-control.html#kling), on four scenes: the guide, the
// Kling VIDEO 4.0 comparison take above, and Kling V4.5 Preview's take of 14 Dec 2026. The new model takes
// no guide video and no reference images (Runware refused that request), so its takes were made from one
// frame image and the camera written out with times: a 480p draft, then that draft rendered at 1080p.
// cost and secs are draft plus render, as Runware returned them and as timed from request to result
// (polls 20 seconds apart); draft and render hold the two parts. The page plays a 1280-wide copy.
// tries: for Kling VIDEO 4.0, takes of that scene in the Draw Control gallery (a lower bound).
// The skateboarder is the second try: in the first (kling45-skater.mp4) the camera passed through a wall and a
// fire hydrant dissolved, so the prompt was given a straight path down the alley and told to keep solid things solid.
(() => {
  const all = window.DRAW_CONTROL_CLIPS;
  const TRIES = { "guide": "1 in the gallery", "guide-forklift": "2 in the gallery", "guide-runner": "1 in the gallery", "guide-skater": "2 in the gallery" };
  const K45 = {
   "guide-skater": {
   "id": "kling45-skater-2",
   "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/kling45-skater-2.mp4",
   "poster": "media/kling45-skater-2.jpg",
   "take": "Second try · 480p draft, then 1080p",
   "res": "1920×1072 (file)",
   "cost": 2.952,
   "secs": 268,
   "draft": {
    "cost": 0.588,
    "secs": 103
   },
   "render": {
    "cost": 2.364,
    "secs": 164.6
   },
   "dur": 12,
   "tries": "2",
   "mode": "the setting image as first frame, the camera written out with times",
   "prompt": "Begin exactly at <<<image_1>>> and continue as one unbroken shot, no cuts, in the same anime style: clean outlines, flat colours, cel shading, a soft afternoon sky. An anime-style skateboarder in a loose hoodie and sneakers pushes along an anime city street at one steady speed, always in the same direction, past shops and cafés. The camera glides straight forward down the middle of the alley and out onto the pavement, the two walls sliding past on either side; it never passes through a wall. Everything solid stays solid and in place: the walls, the fire hydrant, the bollards and the street furniture do not move, melt or dissolve. On the pavement the camera drops low, close on the skateboard's wheels and deck as they push along, travelling beside them. At about 3 seconds the camera lifts and pulls back, still travelling alongside, so the skater passes behind the shopfronts and shows through the gaps. At about 6.6 seconds the skater does one ollie in a gap. From about 7.3 seconds the camera rises to a high three-quarter view of the whole street. Keep the skater's face, build and outfit consistent throughout."
  },
   "guide": {
    "id": "kling45-flyer",
    "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/kling45-flyer.mp4",
    "poster": "media/kling45-flyer.jpg",
    "take": "First try · 480p draft, then 1080p",
    "res": "2016×1008 (file)",
    "cost": 3.444,
    "secs": 492,
    "draft": {
     "cost": 0.686,
     "secs": 103.1
    },
    "render": {
     "cost": 2.758,
     "secs": 388.6
    },
    "dur": 14,
    "tries": "1",
    "mode": "the setting image as first frame, the camera written out with times",
    "prompt": "Begin exactly at <<<image_1>>> and continue as one unbroken shot. A sleek, low, unbranded flying car flies down a neon-lit avenue in a futuristic city at night under light rain. Track it from a high three-quarter angle, briefly push in around 3.4 seconds, then drop directly behind it around 4.5 seconds. Follow the car as it banks left through a narrow gap between the towers. Move overhead in the final third and push in as the car descends to land between the buildings. Keep the flying car's shape consistent throughout. No cuts."
   },
   "guide-forklift": {
    "id": "kling45-forklift",
    "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/kling45-forklift.mp4",
    "poster": "media/kling45-forklift.jpg",
    "take": "First try · 480p draft, then 1080p",
    "res": "1920×1072 (file)",
    "cost": 3.444,
    "secs": 246,
    "draft": {
     "cost": 0.686,
     "secs": 82
    },
    "render": {
     "cost": 2.758,
     "secs": 164.3
    },
    "dur": 14,
    "tries": "1",
    "mode": "the setting image as last frame, the camera written out with times",
    "prompt": "One unbroken shot, no cuts. A yellow and black industrial forklift carrying a pallet drives at one steady speed across a car factory floor: steel pillars and machines, car bodies on the line, robot arms, overhead lights. Open low and close on its front wheel rolling over the polished floor, the camera travelling beside it at wheel height. At about 3 seconds the camera lifts and pulls back, still travelling alongside, so the forklift passes behind the factory pillars and shows between the stations. At about 6.6 seconds it bumps once over a floor plate in a gap. From about 7.3 seconds the camera rises and widens to a view of the whole factory floor, and holds that view from about 12 seconds to the end. End exactly on <<<image_1>>>. Keep the forklift's shape consistent throughout."
   },
   "guide-runner": {
    "id": "kling45-runner",
    "src": "https://pub-a43ab278435c48f28b76e8ecc0307ccd.r2.dev/draw-control/takes/kling45-runner.mp4",
    "poster": "media/kling45-runner.jpg",
    "take": "First try · 480p draft, then 1080p",
    "res": "1920×1072 (file)",
    "cost": 2.952,
    "secs": 206,
    "draft": {
     "cost": 0.588,
     "secs": 83
    },
    "render": {
     "cost": 2.364,
     "secs": 122.9
    },
    "dur": 12,
    "tries": "1",
    "mode": "the setting image as last frame, the camera written out with times",
    "prompt": "One unbroken shot, no cuts, shot on film with visible grain, like a running-shoe advert. A young athletic woman in black running kit and white trainers runs at one steady speed along the pavement of a New York street in the morning, past shops and cafés, yellow cabs on the road. Open low and close on her white trainers striking the pavement, the camera travelling beside her at ankle height. At about 3 seconds the camera lifts to chest height and pulls back, still travelling alongside her, so she passes behind the shopfronts and shows through the gaps. At about 6.6 seconds she makes one quick hop over a puddle in a gap. From about 7.3 seconds the camera rises to a high three-quarter view of the whole street. End exactly on <<<image_1>>>. Keep her face, build and outfit consistent throughout."
   }
  };
  for (const from of ["guide", "guide-forklift", "guide-runner", "guide-skater"]) {
    const scene = `kling-${from}`;
    const guide = all.find((c) => c.scene === from && c.model === "draw-control-guide");
    const k4 = all.find((c) => c.scene === from && c.model === "runware-kling-4");
    all.push({ ...guide, scene }, { ...k4, scene, tries: TRIES[from], mode: "the guide video and two reference images" },
      { scene, role: "main", model: "kling-4-5-preview", ...K45[from] });
  }
})();
