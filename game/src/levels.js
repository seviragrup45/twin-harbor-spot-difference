// Level table for Twin Harbor. Each difference is a circle in panel-local
// coordinates (panels are 604x560); scene.js draws the left picture as the
// reference and changes exactly these spots in the right picture.
export const PANEL_W = 604;
export const PANEL_H = 560;

export const LEVELS = [
  {
    name: 'Harbor at Dawn', scene: 'harbor', seconds: 75, hints: 2,
    diffs: [
      { x: 112, y: 64,  r: 40, label: 'lighthouse flag colour' },
      { x: 306, y: 318, r: 36, label: 'lit cottage window' },
      { x: 336, y: 424, r: 46, label: 'sail stripe' },
      { x: 96,  y: 502, r: 42, label: 'missing crate' },
      { x: 462, y: 510, r: 38, label: 'buoy colour' },
    ],
  },
  {
    name: 'Market Morning', scene: 'market', seconds: 90, hints: 2,
    diffs: [
      { x: 162, y: 224, r: 48, label: 'awning stripe colour' },
      { x: 126, y: 432, r: 42, label: 'apples in the crate' },
      { x: 466, y: 238, r: 38, label: 'hanging shop sign' },
      { x: 302, y: 118, r: 36, label: 'market lantern' },
      { x: 524, y: 92,  r: 36, label: 'missing banner flag' },
      { x: 540, y: 500, r: 40, label: 'barrel colour' },
      { x: 302, y: 492, r: 38, label: 'flower pot colour' },
    ],
  },
  {
    name: 'The Greenhouse', scene: 'greenhouse', seconds: 105, hints: 2,
    diffs: [
      { x: 112, y: 302, r: 44, label: 'big flower colour' },
      { x: 498, y: 482, r: 42, label: 'missing watering can' },
      { x: 384, y: 200, r: 44, label: 'roof pane tint' },
      { x: 432, y: 296, r: 44, label: 'tall plant height' },
      { x: 204, y: 506, r: 38, label: 'pot stripe' },
      { x: 92,  y: 502, r: 38, label: 'hose colour' },
      { x: 362, y: 472, r: 38, label: 'seed packets' },
      { x: 512, y: 212, r: 36, label: 'hanging lamp' },
    ],
  },
  {
    name: 'Night Station', scene: 'station', seconds: 120, hints: 2,
    diffs: [
      { x: 302, y: 104, r: 40, label: 'station clock time' },
      { x: 302, y: 176, r: 46, label: 'station sign letter' },
      { x: 462, y: 322, r: 36, label: 'lit train window' },
      { x: 142, y: 492, r: 40, label: 'suitcase colour' },
      { x: 82,  y: 298, r: 38, label: 'platform lamp glow' },
      { x: 192, y: 302, r: 38, label: 'poster shape' },
      { x: 330, y: 472, r: 42, label: 'missing bench slat' },
      { x: 548, y: 322, r: 34, label: 'train window count' },
      { x: 92,  y: 70,  r: 34, label: 'missing star' },
      { x: 556, y: 92,  r: 34, label: 'roof flag colour' },
    ],
  },
];
