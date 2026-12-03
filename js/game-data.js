// Static game facts read from the game client (December 2026). Update when the game updates.
window.BB_DATA_VERSION = 'December 2026';
window.BB_PERKS = [
 {
  "id": "flakJacket",
  "name": "Flak Jacket",
  "level": 3,
  "icon": "🛡️",
  "stat": "+25 armor",
  "desc": "Extra armor on top of your 100 health.",
  "xp": 1500
 },
 {
  "id": "lightweight",
  "name": "Lightweight",
  "level": 5,
  "icon": "🪶",
  "stat": "+8% speed, +10% jump",
  "desc": "Move faster and jump higher.",
  "xp": 5000
 },
 {
  "id": "quickHands",
  "name": "Quick Hands",
  "level": 7,
  "icon": "✋",
  "stat": "20% faster reloads",
  "desc": "Reload time is multiplied by 0.8.",
  "xp": 10500
 },
 {
  "id": "blastVest",
  "name": "Blast Vest",
  "level": 9,
  "icon": "💥",
  "stat": "Half explosive damage taken",
  "desc": "Grenades and rockets hurt you half as much.",
  "xp": 18000
 },
 {
  "id": "adrenaline",
  "name": "Adrenaline",
  "level": 12,
  "icon": "💉",
  "stat": "+40 HP per kill",
  "desc": "Every kill heals you for 40.",
  "xp": 33000
 }
];
window.BB_RANKS = [
 {
  "name": "Bronze",
  "min": 0,
  "max": 100,
  "gain": 35,
  "loss": -12,
  "color": "#e8a64a",
  "sub": true,
  "bots": true
 },
 {
  "name": "Silver",
  "min": 100,
  "max": 250,
  "gain": 30,
  "loss": -15,
  "color": "#c0c0c0",
  "sub": true,
  "bots": true
 },
 {
  "name": "Gold",
  "min": 250,
  "max": 500,
  "gain": 30,
  "loss": -18,
  "color": "#ffd700",
  "sub": true,
  "bots": true
 },
 {
  "name": "Platinum",
  "min": 500,
  "max": 800,
  "gain": 25,
  "loss": -20,
  "color": "#00cec9",
  "sub": true,
  "bots": true
 },
 {
  "name": "Diamond",
  "min": 800,
  "max": 1200,
  "gain": 22,
  "loss": -22,
  "color": "#6c5ce7",
  "sub": true,
  "bots": false
 },
 {
  "name": "Obsidian",
  "min": 1200,
  "max": 1600,
  "gain": 22,
  "loss": -22,
  "color": "#8a82b8",
  "sub": true,
  "bots": false
 },
 {
  "name": "Titan",
  "min": 1600,
  "max": 2000,
  "gain": 22,
  "loss": -22,
  "color": "#ff7043",
  "sub": false,
  "bots": false
 },
 {
  "name": "Apex",
  "min": 2000,
  "max": null,
  "gain": 22,
  "loss": -22,
  "color": "#ff4757",
  "sub": false,
  "bots": false
 }
];
window.BB_MAPS = [
 {
  "name": "Arena",
  "players": 6,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION",
   "HARDPOINT",
   "CONQUEST"
  ],
  "groundWar": false,
  "rotation": true
 },
 {
  "name": "Prototype",
  "players": 4,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION",
   "HARDPOINT",
   "CONQUEST"
  ],
  "groundWar": false,
  "rotation": true
 },
 {
  "name": "Shipment",
  "players": 6,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION",
   "HARDPOINT",
   "CONQUEST"
  ],
  "groundWar": false,
  "rotation": true
 },
 {
  "name": "Castle Siege",
  "players": 10,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION"
  ],
  "groundWar": false,
  "rotation": true
 },
 {
  "name": "Pirate Cove",
  "players": 10,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION"
  ],
  "groundWar": false,
  "rotation": true
 },
 {
  "name": "Pharaoh Sands",
  "players": 10,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION"
  ],
  "groundWar": false,
  "rotation": true
 },
 {
  "name": "Pyramids",
  "players": 8,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION",
   "HARDPOINT",
   "CONQUEST"
  ],
  "groundWar": false,
  "rotation": true
 },
 {
  "name": "Sunny Town",
  "players": 10,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION",
   "HARDPOINT",
   "CONQUEST"
  ],
  "groundWar": false,
  "rotation": true
 },
 {
  "name": "Rooftops",
  "players": 10,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION",
   "HARDPOINT",
   "CONQUEST"
  ],
  "groundWar": false,
  "rotation": true
 },
 {
  "name": "Riptide",
  "players": 10,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION",
   "HARDPOINT",
   "CONQUEST"
  ],
  "groundWar": false,
  "rotation": false
 },
 {
  "name": "Sakura Shrine",
  "players": 10,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION"
  ],
  "groundWar": false,
  "rotation": false
 },
 {
  "name": "Cloud Terraces",
  "players": 10,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION"
  ],
  "groundWar": false,
  "rotation": false
 },
 {
  "name": "Old Havana",
  "players": 10,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION"
  ],
  "groundWar": false,
  "rotation": false
 },
 {
  "name": "Twin Boroughs",
  "players": 24,
  "modes": [
   "TDM",
   "CONQUEST"
  ],
  "groundWar": true,
  "rotation": true
 },
 {
  "name": "Pyramid Delta",
  "players": 24,
  "modes": [
   "TDM",
   "CONQUEST"
  ],
  "groundWar": true,
  "rotation": true
 },
 {
  "name": "Breezy Meadows",
  "players": 24,
  "modes": [
   "TDM",
   "CONQUEST"
  ],
  "groundWar": true,
  "rotation": true
 },
 {
  "name": "Lantern Ward",
  "players": 24,
  "modes": [
   "TDM",
   "CONQUEST"
  ],
  "groundWar": true,
  "rotation": true
 },
 {
  "name": "Morro das Pipas",
  "players": 10,
  "modes": [
   "TDM",
   "FFA",
   "GUN_GAME",
   "DUEL",
   "ELIMINATION"
  ],
  "groundWar": false,
  "rotation": false
 }
];
