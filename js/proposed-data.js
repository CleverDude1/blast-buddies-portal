// Proposed Updates catalog (NOT in the game yet).
// Edit this file to change numbers on proposed-updates.html. Same field names as js/weapon-data.js
// (ranges, crit, limb, mag, reserve, reload, fireRate, spread, aimSpread, yaw, pitch, movement, aimMove, aimFov)
// so a proposal can be moved into weapon-data.js unchanged if it ships.
// Rarity: 0 Common, 1 Rare, 2 Epic, 3 Legendary (null = not decided).

window.BB_PROPOSED_META = {
  intro: 'Ideas for new weapons and gear. None of this is in the game yet: every number is a proposal that can still change.',
  updated: '2026-12-04',
  mode: 'Ground War'   // every proposal below is for this game mode only; give one item its own "mode: '...'" to override
};

// page layout: [section title, [ids in display order]]
window.BB_PROPOSED_SECTIONS = [
  ['Primary', ['AntiTankRifle', 'Flamethrower']],
  ['Secondary', ['GrenadeLauncher', 'MedicalBandage', 'Landmine']],
  ['Throwables', ['ImpactGrenade', 'MustardGas']],
  ['Equipment', ['GasMask']],
  ['Consumables', ['SarsaparillaSoda', 'ReconPigeon', 'MedicalCrate', 'ReconDrone', 'ArtilleryStrike', 'BomberRun', 'ParatrooperDeployment', 'Juggernaut']]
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
// The "price" icon (images/icons/price.png or wherever the page looks for row icons) is new: add it, or change those rows to an existing icon.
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
  },

  // ---------- consumables (bought with coins) ----------
  SarsaparillaSoda: {
    name: 'Sarsaparilla Soda', type: 'Consumable', cat: 'Consumables', image: 'SarsaparillaSoda', rarity: 0,   // brief says "Uncommon", which is not on the rarity scale: shown as Common
    rows: [
      ['price', 'Price', '1,500 coins'],
      ['heal', 'Health restored', '25 HP'],
      ['move', 'Movement boost', '+25%'],
      ['time', 'Boost duration', '8 s'],
      ['time', 'Drinking time', '1 s'],
      ['ammo', 'Carry limit', '2'],
      ['time', 'Use cooldown', '5 s']
    ],
    mechanics: [
      'Restores 25 HP.',
      'Increases movement speed by 25% for 8 seconds.',
      '<b>Must be purchased.</b>',
      'Has a cooldown before another soda can be consumed or purchased.'
    ],
    desc: 'A quick drink that restores a little health and gives a short burst of speed.'
  },

  ReconPigeon: {
    name: 'Recon Pigeon', type: 'Scouting', cat: 'Consumables', image: 'ReconPigeon', rarity: 1,
    rows: [
      ['price', 'Price', '3,500 coins'],
      ['time', 'Flight duration', '15 s'],
      ['radius', 'Detection radius', '50'],
      ['time', 'Mark duration', '10 s'],
      ['time', 'Cooldown', '30 s'],
      ['ammo', 'Carry limit', '1']
    ],
    mechanics: [
      'Releases a pigeon that flies over the battlefield.',
      'Scans for enemy players.',
      '<b>Shares detected enemy locations with the entire team.</b>',
      'Enemy locations remain marked for 10 seconds.',
      '<b>Can be shot down.</b>'
    ],
    desc: 'A pigeon that scouts ahead and marks enemies for your whole team. Enemies can shoot it down.'
  },

  MedicalCrate: {
    name: 'Medical Crate', type: 'Deployable', cat: 'Consumables', image: 'MedicalCrate', rarity: 0,   // brief says "Uncommon": shown as Common
    rows: [
      ['price', 'Price', '4,000 coins'],
      ['ammo', 'Carry limit', '1'],
      ['time', 'Deployment time', '2 s'],
      ['heal', 'Total healing capacity', '200 HP']
    ],
    mechanics: [
      'Approach the crate and hold F to heal.',
      'Restores missing health up to the player\'s maximum.',
      '<b>Shared pool:</b> every HP restored is deducted from the crate\'s 200 HP.',
      'Example: healing 75 HP leaves the crate with 125 HP.',
      'Cannot heal once its health pool reaches zero.'
    ],
    desc: 'A crate that heals anyone who stands at it, until its 200 HP pool runs out.'
  },

  ReconDrone: {
    name: 'Recon Drone', type: 'Scouting', cat: 'Consumables', image: 'ReconDrone', rarity: null,
    rows: [
      ['price', 'Price', '5,000 coins'],
      ['ammo', 'Carry limit', '1'],
      ['radius', 'Detection radius', '50'],
      ['time', 'Tracking duration', '60 s'],
      ['time', 'Cooldown', '30 s']
    ],
    mechanics: [
      'Launches a modern reconnaissance drone.',
      'Scans enemies within a 50-unit radius.',
      '<b>Detected enemies are tracked and revealed to the entire team.</b>',
      'Continues scanning throughout its operating period.',
      'Cannot reveal enemies outside its detection radius.'
    ],
    desc: 'A drone that keeps scanning for a full minute and reveals nearby enemies to the whole team.'
  },

  ArtilleryStrike: {
    name: 'Artillery Strike', type: 'Call-in strike', cat: 'Consumables', image: 'ArtilleryStrike', rarity: null,
    rows: [
      ['price', 'Price', '20,000 coins'],
      ['radius', 'Targeting', 'Large designated area'],
      ['damage', 'Attack type', 'Artillery shells'],
      ['ammo', 'Signal item', 'Artillery Smoke']
    ],
    mechanics: [
      'When purchased and activated, you receive an <b>Artillery Smoke</b> grenade.',
      'Throw the smoke grenade to designate the target area.',
      'The smoke marks the location where the artillery strike will be called.',
      'Artillery shells then strike the designated area from above.',
      'Designed to clear areas and punish groups of enemies.'
    ],
    desc: 'Throw a smoke grenade to call shells down on a large area. Built to clear rooms and punish groups.'
  },

  BomberRun: {
    name: 'Bomber Run', type: 'Call-in strike', cat: 'Consumables', image: 'BomberRun', rarity: null,
    rows: [
      ['price', 'Price', '15,000 coins'],
      ['radius', 'Targeting', 'Player-selected direction and path'],
      ['damage', 'Attack type', 'Bombs along a straight line'],
      ['ammo', 'Signal item', 'Bomber Run Smoke Signal']
    ],
    mechanics: [
      'When purchased and activated, you receive a <b>Bomber Run Smoke Signal</b> grenade.',
      'Throw the smoke signal to designate the bomber\'s target.',
      'The smoke indicates the intended bombing path and direction.',
      'An aircraft flies over the designated route and drops bombs along it.',
      'Covers a long but narrow corridor.'
    ],
    desc: 'Mark a path with smoke and an aircraft bombs a long, narrow strip along it.'
  },

  ParatrooperDeployment: {
    name: 'Paratrooper Deployment', type: 'Call-in support', cat: 'Consumables', image: 'ParatrooperDeployment', rarity: 3,
    rows: [
      ['price', 'Price', '18,000 coins'],
      ['ammo', 'Soldiers deployed', '4'],
      ['time', 'Deployment delay', '5 s'],
      ['time', 'Parachute descent', '8 s'],
      ['heal', 'Soldier health', '100 HP'],
      ['damage', 'Damage', '12 per hit'],
      ['time', 'Fire rate', '300 RPM'],
      ['radius', 'Deployment radius', '15']
    ],
    mechanics: [
      'You select a target area.',
      'Four allied AI soldiers parachute into the selected location.',
      'Uses the existing game bot AI, with slightly improved targeting and reactions.',
      'They automatically identify and attack enemies.',
      'They stay until eliminated or the round ends.',
      '<b>Enemies can shoot them while they descend.</b>'
    ],
    desc: 'Drop four AI soldiers onto a target area to fight for your team.'
  },

  Juggernaut: {
    name: 'Juggernaut', type: 'Class upgrade', cat: 'Consumables', image: 'Juggernaut', rarity: 3,
    rows: [
      ['price', 'Price', '20,000 coins', 'proposed'],
      ['heal', 'Armor', '1,000 HP'],
      ['heal', 'Extra health', '300 HP', 'no regeneration'],
      ['move', 'Movement speed', '×0.43', '−57%'],
      ['lock', 'Sprint', 'Disabled'],
      ['lock', 'Abilities', 'All disabled', 'including Dash and Grapple'],
      ['damage', 'Weapon', 'Existing LMG'],
      ['ammo', 'Magazine', '60 rounds'],
      ['ammo', 'Reserve ammo', '320 rounds']
    ],
    mechanics: [
      'Gives the player 1,000 armor HP and 300 additional <b>non-regenerating</b> health.',
      'Movement is reduced by 57%.',
      'Cannot sprint or use any abilities, including Dash and Grapple.',
      'Uses the game\'s existing LMG stats and behavior.',
      'Designed to be an extremely slow, heavily armored walking machine gun.'
    ],
    desc: 'A walking fortress: huge armor and a belt-fed LMG, but very slow and with no sprint or abilities.'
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
  ['Impact Grenade', 'Explodes instantly on contact', 'Needs accurate aim, no bounce tricks'],
  ['Sarsaparilla Soda', 'Heals 25 HP and +25% speed for 8 s', '5 s cooldown, carry limit 2'],
  ['Recon Pigeon', 'Marks enemies for the whole team for 10 s', 'Can be shot down, 30 s cooldown'],
  ['Medical Crate', 'Heals the team from a 200 HP pool', 'Pool runs out, 2 s to deploy'],
  ['Recon Drone', 'Tracks enemies for 60 s', 'Only reveals within 50 units, 30 s cooldown'],
  ['Artillery Strike', 'Clears a large area, punishes groups', 'Needs a thrown smoke signal, 20,000 coins'],
  ['Bomber Run', 'Bombs a long corridor', 'Narrow strip, needs a thrown smoke signal'],
  ['Paratrooper Deployment', 'Four AI soldiers fight for you', '5 s delay + 8 s descent, can be shot while landing'],
  ['Juggernaut', '1,000 armor + 300 HP and an LMG', '−57% speed, no sprint or abilities']
];

// ---------- open questions shown at the bottom of the page ----------
window.BB_PROPOSED_FLAGS = [
  '<b>Anti-Tank Rifle handling = Rocket Launcher.</b> Recoil, reload, movement and zoom are exactly the Rocket Launcher\'s, so it is NOT more maneuverable. To make it handle better, raise movement (e.g. ×0.95) or aim movement (e.g. ×0.8).',
  '<b>Vest math:</b> limb damage of 150 kills a 150 HP player (100 + 50 vest). If vest wearers should survive a limb shot, limb damage needs to be under 150 (e.g. ×0.45 = 135).',
  '<b>Flamethrower range:</b> the brief said keep damage within 10 – 15, but the table drops to 5 at range 20. Fine if long range should be weak, otherwise raise the last two steps.',
  '<b>"Anti-tank" vs 30 tank damage:</b> a 10% tank multiplier makes the name odd. The Landmine and Rocket Launcher are the real tank answers.',
  '<b>Unlock levels and prices</b> are not decided for the weapons and gear above. The consumables have coin prices; the Juggernaut\'s 20,000 is still a proposal.',
  '<b>Consumable rarity:</b> the brief calls the Sarsaparilla Soda and Medical Crate "Uncommon", which is not on the Common / Rare / Epic / Legendary scale, so they show as Common. The Recon Drone, Artillery Strike and Bomber Run have no rarity yet.',
  '<b>Artillery Strike and Bomber Run</b> have no damage, blast radius, shell or bomb count, duration or cooldown yet, only price and how they are called in.'
];

// ---------- coming next (not specified yet) ----------
// Artillery Strike, Bomber Run and Recon Drone moved up to the Consumables section.
window.BB_PROPOSED_NEXT = [];
