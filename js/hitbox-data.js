// Player hitboxes from the game client (December 2026). Each part is a box: hx / hy / hz are half-sizes before scaling.
// part: HEAD (headshot multiplier) | BODY (normal damage) | LIMB (limb multiplier). Real sizes = 2 x half-size x scale.
window.BB_HITBOXES = {
 "scale": 1.05,
 "height": 1.8375,
 "capsuleRadius": 0.375,
 "parts": [
  {
   "id": "head",
   "label": "Head",
   "side": "",
   "part": "HEAD",
   "hx": 0.225,
   "hy": 0.225,
   "hz": 0.225
  },
  {
   "id": "chest",
   "label": "Chest",
   "side": "",
   "part": "BODY",
   "hx": 0.313,
   "hy": 0.18,
   "hz": 0.2
  },
  {
   "id": "hips",
   "label": "Hips",
   "side": "",
   "part": "BODY",
   "hx": 0.304,
   "hy": 0.152,
   "hz": 0.18
  },
  {
   "id": "upperArmL",
   "label": "Upper arm",
   "side": "Left",
   "part": "BODY",
   "hx": 0.12,
   "hy": 0.15,
   "hz": 0.12
  },
  {
   "id": "lowerArmL",
   "label": "Forearm",
   "side": "Left",
   "part": "BODY",
   "hx": 0.117,
   "hy": 0.224,
   "hz": 0.12
  },
  {
   "id": "upperArmR",
   "label": "Upper arm",
   "side": "Right",
   "part": "BODY",
   "hx": 0.12,
   "hy": 0.15,
   "hz": 0.12
  },
  {
   "id": "lowerArmR",
   "label": "Forearm",
   "side": "Right",
   "part": "BODY",
   "hx": 0.117,
   "hy": 0.224,
   "hz": 0.12
  },
  {
   "id": "upperLegL",
   "label": "Thigh",
   "side": "Left",
   "part": "BODY",
   "hx": 0.148,
   "hy": 0.181,
   "hz": 0.166
  },
  {
   "id": "lowerLegL",
   "label": "Shin",
   "side": "Left",
   "part": "LIMB",
   "hx": 0.151,
   "hy": 0.2,
   "hz": 0.15
  },
  {
   "id": "upperLegR",
   "label": "Thigh",
   "side": "Right",
   "part": "BODY",
   "hx": 0.148,
   "hy": 0.181,
   "hz": 0.166
  },
  {
   "id": "lowerLegR",
   "label": "Shin",
   "side": "Right",
   "part": "LIMB",
   "hx": 0.151,
   "hy": 0.2,
   "hz": 0.15
  }
 ]
};
