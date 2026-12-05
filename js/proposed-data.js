// Proposed Updates catalog (NOT in the game yet).
// Edit this file to change numbers on proposed-updates.html. Same field names as js/weapon-data.js
// (ranges, crit, limb, mag, reserve, reload, fireRate, spread, aimSpread, yaw, pitch, movement, aimMove, aimFov)
// so a proposal can be moved into weapon-data.js unchanged if it ships.
// Rarity: 0 Common, 1 Rare, 2 Epic, 3 Legendary.

window.BB_PROPOSED_META = {
  intro: 'Ideas for new weapons and gear. None of this is in the game yet: every number is a proposal that can still change.',
  updated: '2026-11-22'
};

// page layout: [section title, [ids in display order]]
window.BB_PROPOSED_SECTIONS = [
  ['Primary', ['AntiTankRifle', 'Flamethrower']],
  ['Secondary', ['GrenadeLauncher', 'MedicalBandage', 'Landmine']],
  ['Throwables', ['ImpactGrenade', 'MustardGas']],
  ['Equipment', ['GasMask']]
];

// Existing in-game weapons used for comparisons (values from the live weapons page)
window.BB_PROPOSED_REF = {
  RocketLauncher: {
    name: 'Rocket Launcher',
    reload: 1.6, movement: 0.9, aimMove: 0.75, aimFov: 55,
    spread: 0, aimSpread: 0, yaw: [-0.4, 0.4], pitch: [3, 4]
  }
};

// ---------- guns ----------
window.BB_PROPOSED_STATS = {
  AntiTankRifle: {
    name: 'Anti-Tank Rifle', type: 'Bolt-action rifle', cat: 'Primary', image: 'AntiTankRifle', rarity: 2,
    ranges: [[50, 300], [100, 300], [200, 300]],            // no falloff
    crit: 1, limb: 0.5,
    vehicleDmg: 30, vehicleMult: 0.1,
    mag: 1, bolt: true, reserve: 20,
    rateLabel: ['Bolt-action', 'one shot per chamber cycle'],
    reload: 1.6, reloadLabel: 'Chamber time',
    spread: 0, aimSpread: 0, yaw: [-0.4, 0.4], pitch: [3, 4],
    movement: 0.9, aimMove: 0.75, aimFov: 55, scope: true,
    compare: 'RocketLauncher',
    mechanics: [
      '<b>Single bolt:</b> one round, no magazine. Every shot needs the full chamber cycle before the next.',
      '<b>No falloff:</b> 300 damage to infantry at every range.',
      '<b>Limb shots:</b> ×0.5 = 150, which still kills a 100 HP player and a vest wearer (100 + 50 = 150 HP).',
      '<b>Tanks:</b> only 30 damage (×0.1) whatever you hit.',
      '<b>Recoil:</b> heavy vertical kick (3 – 4) after every shot.'
    ],
    desc: 'A heavy bolt-action rifle. One shot takes out any infantry player, limbs included, but every shot is slow to chamber and kicks hard.'
  },

  Flamethrower: {
    name: 'Flamethrower', type: 'Flamethrower', cat: 'Primary', image: 'Flamethrower', rarity: 2,
    // damage per SECOND of continuous spray, steps down with range
    ranges: [[5, 15], [8, 12], [14, 9], [20, 5]],
    crit: 1.15, limb: 0.85,
    fuel: { cap: 100, reserve: 300, use: 20, regen: 10, delay: 1.5 },
    burn: { dps: 5, duration: 5, ignite: 1 },
    effRange: 8, maxRange: 20,
    rateLabel: ['Continuous', 'while the button is held'],
    movement: 0.9, fireMove: 0.55, aimMove: 0.65, aimFov: 70,
    turnFire: 0.3, turnFireSuggested: true,                 // not in the brief: "heavily restricted", number is a suggestion
    mechanics: [
      '<b>Two damage sources:</b> direct flame damage while you spray, plus burning damage after the target ignites.',
      '<b>Ignition:</b> 1 second of continuous exposure. Hitting a burning target again refreshes the 5 s burn.',
      '<b>Fuel as a bar, not a magazine:</b> spraying drains fuel fast. Let go and it refills from reserve after a short delay, until the reserve is empty.',
      '<b>Commitment:</b> while the button is held you move at ×0.55 and can barely turn. To re-aim you must release, aim, then spray again.',
      '<b>Damage is per second of spray</b>, not per flame particle.'
    ],
    desc: 'A close-range weapon that sprays flames and ignites enemies after sustained exposure. Strongest in enclosed spaces and against groups, weak at distance.'
  },

  GrenadeLauncher: {
    name: 'Grenade Launcher', type: 'Launcher', cat: 'Secondary', image: 'GrenadeLauncher', rarity: 2,
    mag: 1, reserve: 1, total: 2,
    rateLabel: ['Slow', 'one grenade per reload'],
    reload: 1.6, reloadLabel: 'Reload time',
    projectile: 45,
    spread: 0, aimSpread: 0, yaw: [-0.4, 0.4], pitch: [3, 4],
    movement: 0.9, aimMove: 0.75, aimFov: 55, scope: true,
    compare: 'RocketLauncher',
    launcher: true,
    mechanics: [
      '<b>Fires the grenade you equipped</b> (frag, impact, gas ...). Damage, radius, fuse and bounce come from that grenade.',
      '<b>Only 2 grenades in total</b> (1 loaded + 1 reserve). The launcher does not add to your hand grenades.',
      '<b>Faster throw:</b> projectile speed 45 instead of the usual 20 – 32, so it travels far but is still not instant.',
      '<b>No damage buff</b> just because it is launched.'
    ],
    desc: 'A secondary weapon that launches your chosen grenade over long distances, for hitting enemies behind cover and across open ground.'
  }
};

// ---------- grenades (same field names as BB_GRENADE_STATS) ----------
window.BB_PROPOSED_GRENADES = {
  // reference only: used by the launcher selector, no tile on the page
  Frag: { ref: true, name: 'Frag Grenade', rarity: 0, fuse: 1.1, radius: 5, damage: 90, vehicle: 700, falloff: 0.8, throwSpeed: 32, bounce: 0.4 },

  ImpactGrenade: {
    name: 'Impact Grenade', cat: 'Throwables', image: 'ImpactGrenade', rarity: 0, level: 1, xp: 0, carry: 2,
    impact: true, fuse: 0, radius: 5, damage: 90, vehicle: 700, falloff: 0.8, throwSpeed: 32, bounce: 0,
    mechanics: [
      '<b>Same as the Frag Grenade</b> except for how it goes off: it explodes the moment it hits a surface or a player.',
      'No fuse and no bounce.'
    ],
    desc: 'An explosive grenade that detonates immediately on contact. Unlike the frag it does not bounce or wait for a fuse, which makes it good against moving enemies.'
  },

  MustardGas: {
    name: 'Mustard Gas Grenade', cat: 'Throwables', image: 'MustardGas', rarity: 1, carry: 2,
    fuse: 2, radius: 8, tick: 10, duration: 60, mask: 1,
    mechanics: [
      '<b>Gas cloud</b> at the point of impact after a 2 s fuse, lasting 60 s.',
      'Anyone inside takes 10 damage every second.',
      '<b>Gas Mask</b> headwear gives full immunity, including to your own gas.',
      'Forces enemies to leave a position or take constant damage.'
    ],
    desc: 'A throwable chemical weapon that leaves a lingering hazard. Counter it by wearing a gas mask.'
  }
};

// ---------- gear / consumables: rows are [icon, label, value, sub] ----------
window.BB_PROPOSED_GEAR = {
  MedicalBandage: {
    name: 'Medical Bandage', type: 'Consumable', cat: 'Secondary', image: 'MedicalBandage', rarity: 0,
    rows: [
      ['heal', 'Health restored', '35 HP'],
      ['ammo', 'Uses', '3'],
      ['time', 'Application time', '2.0 s'],
      ['time', 'Cooldown between uses', '1.0 s'],
      ['move', 'Movement speed while using', '×0.65', 'you can move, slowly'],
      ['lock', 'Use while shooting', 'No']
    ],
    mechanics: [
      '<b>Medic assist:</b> while holding the bandage you see the HP of every ally.',
      'Walk up to an injured teammate to heal them for 35 HP. You can also heal yourself.',
      'Each application uses one of your 3 charges.'
    ],
    desc: 'A medical bandage that restores 35 health. Slows you while applying, and lets you patch up teammates as well as yourself.'
  },

  Landmine: {
    name: 'Landmine', type: 'Deployable', cat: 'Secondary', image: 'Landmine', rarity: 1,
    rows: [
      ['damage', 'Damage to infantry', '300', 'kills outright'],
      ['vehicle', 'Damage to tanks', 'Instant destruction'],
      ['ammo', 'Starting quantity', '3', 'max 3 placed at once'],
      ['radius', 'Trigger radius', '1', 'you really have to step on it'],
      ['time', 'Deployment time', '1.5 s'],
      ['time', 'Activation delay', '2.0 s', 'after it is placed'],
      ['radius', 'Explosion radius', '5'],
      ['lock', 'Destructible', 'Yes', 'shooting it makes it explode']
    ],
    mechanics: [
      '<b>Ground trap:</b> only goes off when something physically steps on it, not by proximity.',
      '<b>Shootable:</b> shooting a mine detonates it.',
      '<b>Team rules:</b> allies and allied vehicles are never hurt by your team\'s mines.',
      '<b>You are not immune:</b> if you place a mine and then walk over it, it kills you.',
      'One mine destroys a tank. Mines disappear when the round ends.'
    ],
    desc: 'A deployable explosive for defending positions and countering tanks. Small trigger, big blast.'
  },

  GasMask: {
    name: 'Gas Mask', type: 'Headwear', cat: 'Equipment', image: 'GasMask', rarity: null,
    rows: [
      ['mask', 'Equipment slot', 'Headwear'],
      ['mask', 'Gas protection', '100%', 'complete immunity to mustard gas']
    ],
    mechanics: [
      'A real equipment choice: you only get gas protection if you wear it.',
      'Protects you from your own mustard gas as well.'
    ],
    desc: 'Headwear that makes you completely immune to mustard gas.'
  }
};

// ---------- balance overview ----------
window.BB_PROPOSED_BALANCE = [
  ['Anti-Tank Rifle', 'One-shot infantry kill, no falloff', 'Slow to chamber, low ammo, only 30 vs tanks'],
  ['Flamethrower', 'Big close-range damage plus burning', 'Very short range, hard to re-aim'],
  ['Grenade Launcher', 'Long-range explosive attacks', 'Only 2 grenades, slow reload'],
  ['Medical Bandage', 'Heals you and allies', 'Vulnerable while applying'],
  ['Mustard Gas', 'Controls an area for 60 s', 'Countered by the Gas Mask'],
  ['Landmine', 'Destroys tanks, kills infantry', 'Stationary, shootable, can kill you'],
  ['Impact Grenade', 'Explodes instantly on contact', 'Needs accurate aim, no bounce tricks']
];

// ---------- open questions shown at the bottom of the page ----------
window.BB_PROPOSED_FLAGS = [
  '<b>Anti-Tank Rifle handling = Rocket Launcher.</b> Recoil, reload, movement and zoom are exactly the Rocket Launcher\'s, so it is NOT more maneuverable. To make it handle better, raise movement (e.g. ×0.95) or aim movement (e.g. ×0.8).',
  '<b>Vest math:</b> limb damage of 150 kills a 150 HP player (100 + 50 vest). If vest wearers should survive a limb shot, limb damage needs to be under 150 (e.g. ×0.45 = 135).',
  '<b>Flamethrower range:</b> the brief said keep damage within 10 – 15, but the table drops to 5 at range 20. Fine if long range should be weak, otherwise raise the last two steps.',
  '<b>"Anti-tank" vs 30 tank damage:</b> a 10% tank multiplier makes the name odd. The Landmine and Rocket Launcher are the real tank answers.',
  '<b>Unlock levels and prices</b> are not decided for any of these yet.'
];

// ---------- coming next (not specified yet) ----------
window.BB_PROPOSED_NEXT = ['Artillery Strike', 'Bomber Run', 'Recon Drone'];
