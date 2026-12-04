// Weapon stats from the game catalog (game client, December 2026), stored offline. Keyed by IMAGE name (images/weapons/<key>.png).
//   name = in-game name   type = weapon class   category = 'Primary' | 'Secondary'   rarity = 0-3 (Common, Rare, Epic, Legendary)
//   ranges = [[up-to distance, damage per hit], ...]   crit = headshot multiplier   limb = limb-shot multiplier
//   movement = movement speed multiplier while holding it   fireRate = shots per second (bursts per second for burst guns)
//   reload = seconds   mag / reserve = magazine and spare ammo   pellets = per shot (shotgun)   burst = shots per burst
//   spread / aimSpread = bullet spread hip-fire / aiming   pitch / yaw = [min, max] random recoil (vertical / horizontal), raw game values
//   dot / slow / charge / projectile = special effects (Flare burn, Snare slow, Bow draw, Rocket Launcher blast)
// Knife: melee stats; blades = unlockable blade attachments (kills needed with the knife). Values after x are multipliers.
window.BB_WEAPON_STATS = {
  Assault: { id: 1, name: 'Assault', type: 'Assault rifle', category: 'Primary', rarity: 0, crit: 1.25, limb: 0.85, movement: 0.925, fireRate: 10, reload: 1.1, mag: 30, reserve: 210, scope: false, spread: 2.5, aimSpread: 1.1, pitch: [-0.5,0.5], yaw: [-0.5,0.5], ranges: [[35,16],[55,15],[90,12]] },
  Burst: { id: 2, name: 'Burst', type: 'Burst rifle', category: 'Primary', rarity: 0, crit: 1.35, limb: 0.85, movement: 0.895, fireRate: 1.75, reload: 1.1, mag: 21, reserve: 105, scope: false, spread: 1.75, aimSpread: 1, pitch: [-1,1], yaw: [-1,1], burst: 3, ranges: [[30,25],[60,22],[90,18],[120,12]] },
  Shotgun: { id: 3, name: 'Shotgun', type: 'Shotgun', category: 'Primary', rarity: 1, crit: 1.15, limb: 0.85, movement: 1.125, fireRate: 2, reload: 1, mag: 2, reserve: 40, scope: false, spread: 7, aimSpread: 5, pitch: [1.25,1.75], yaw: [0.3,0.5], pellets: 6, ranges: [[8,16],[14,9],[20,5]] },
  'MAC-10': { id: 4, name: 'SMG', type: 'Submachine gun', category: 'Primary', rarity: 0, crit: 1.2, limb: 0.85, movement: 1.08, fireRate: 12, reload: 0.9, mag: 24, reserve: 192, scope: false, spread: 4.5, aimSpread: 2.5, pitch: [-0.8,0.8], yaw: [-0.8,0.8], ranges: [[8,15],[16,11],[25,7],[40,5]] },
  Lmg: { id: 5, name: 'LMG', type: 'Light machine gun', category: 'Primary', rarity: 1, crit: 1.35, limb: 0.85, movement: 0.85, fireRate: 5, reload: 1.6, mag: 60, reserve: 320, scope: false, spread: 3, aimSpread: 1.5, pitch: [-0.9,0.9], yaw: [-1.2,1.2], ranges: [[30,25],[55,22],[80,20],[120,17]] },
  Sniper: { id: 6, name: 'Sniper', type: 'Sniper rifle', category: 'Primary', rarity: 2, crit: 2, limb: 0.85, movement: 0.85, fireRate: 0.85, reload: 1.2, mag: 5, reserve: 70, scope: true, spread: 4, aimSpread: 0.5, pitch: [5,10], yaw: [2,4], ranges: [[200,75]] },
  Pistol: { id: 7, name: 'Pistol', type: 'Pistol', category: 'Secondary', rarity: 0, crit: 1.25, limb: 0.85, movement: 1.15, fireRate: 7, reload: 1, mag: 12, reserve: 96, scope: false, spread: 4.5, aimSpread: 2, pitch: [0.5,1], yaw: [-1,1], ranges: [[15,17],[25,14],[35,11]] },
  Revolver: { id: 8, name: 'Revolver', type: 'Revolver', category: 'Secondary', rarity: 1, crit: 1.5, limb: 0.85, movement: 1.15, fireRate: 4, reload: 0.9, mag: 6, reserve: 54, scope: false, spread: 6, aimSpread: 3, pitch: [3,5], yaw: [-1,2], ranges: [[20,28],[30,22],[40,17]] },
  RayGun: { id: 9, name: 'Ray Gun', type: 'Energy weapon', category: 'Secondary', rarity: 3, crit: 1.25, limb: 0.875, movement: 1.1, fireRate: 1.25, reload: 0.75, mag: 40, reserve: 0, scope: false, spread: 1, aimSpread: 1, pitch: [1,1], yaw: [0,0], ranges: [[20,34],[35,26],[50,20]] },
  Energy: { id: 10, name: 'Energy Pistol', type: 'Energy pistol', category: 'Secondary', rarity: 3, crit: 1.6, limb: 0.85, movement: 1.15, fireRate: 5, reload: 0.9, mag: 160, reserve: 0, scope: false, spread: 2.5, aimSpread: 1.2, pitch: [0.8,1.4], yaw: [-0.6,0.6], ranges: [[10,26],[20,18],[30,12]] },
  'UMP-45': { id: 11, name: 'Spectre', type: 'Submachine gun', category: 'Primary', rarity: 2, crit: 1.2, limb: 0.85, movement: 1.05, fireRate: 8, reload: 1, mag: 30, reserve: 210, scope: false, spread: 3, aimSpread: 1.5, pitch: [-0.75,0.75], yaw: [-0.6,0.6], ranges: [[15,17],[25,22],[35,17],[55,15]] },
  Thompson: { id: 12, name: 'Tommy', type: 'Submachine gun', category: 'Primary', rarity: 3, crit: 1.3, limb: 0.85, movement: 0.85, fireRate: 8, reload: 1.2, mag: 40, reserve: 280, scope: false, spread: 2.75, aimSpread: 1.3, pitch: [-0.7,0.7], yaw: [-0.7,0.7], ranges: [[15,20],[35,16],[60,13],[90,10]] },
  Flare: { id: 13, name: 'Flare', type: 'Flare gun', category: 'Secondary', rarity: 2, crit: 1.1, limb: 0.9, movement: 1.05, fireRate: 1.2, reload: 1.5, mag: 3, reserve: 12, scope: false, spread: 0.5, aimSpread: 0.2, pitch: [4,6], yaw: [-1.5,1.5], dot: {'tickDamage':6,'tickInterval':1,'duration':3}, ranges: [[12,65],[24,45],[36,35]] },
  Snare: { id: 14, name: 'Snare Gun', type: 'Snare gun', category: 'Secondary', rarity: 1, crit: 1.25, limb: 0.85, movement: 1.15, fireRate: 5, reload: 1, mag: 8, reserve: 64, scope: false, spread: 4.5, aimSpread: 2, pitch: [0.5,1], yaw: [-1,1], slow: {'multiplier':0.25,'duration':1.5}, ranges: [[15,12],[25,9],[35,7]] },
  Bow: { id: 15, name: 'Bow', type: 'Bow', category: 'Primary', rarity: 2, crit: 1.9, limb: 0.8, movement: 1.05, fireRate: 1.1, reload: 0, mag: 30, reserve: 0, scope: false, spread: 1, aimSpread: 0.1, pitch: [1,2], yaw: [-0.35,0.35], charge: {'duration':0.4,'damageHoldDuration':1.5,'damageMultiplier':1.5}, ranges: [[35,55],[70,50],[100,35]] },
  RocketLauncher: { id: 16, name: 'Rocket Launcher', type: 'Rocket launcher', category: 'Primary', rarity: 0, crit: 1, limb: 1, movement: 0.9, fireRate: 0.65, reload: 1.6, mag: 1, reserve: 9, scope: false, spread: 0, aimSpread: 0, pitch: [3,4], yaw: [-0.4,0.4], projectile: {'speed':45,'radius':4.375,'vehicleDamage':700}, ranges: [[180,100]] },
  Knife: { id: 101, name: 'Combat Knife', type: 'Melee', category: 'Secondary', rarity: 0, crit: 1, limb: 1, movement: 1.2, fireRate: 3, reload: 0, mag: 0, reserve: 0, scope: false, spread: 0, aimSpread: 0, pitch: [0,0], yaw: [0,0], melee: { range: 3, radius: 0.6, lunge: 1.5 }, ranges: [[3,75]], blades: [{ name: 'Serrated Edge', kills: 25, note: 'Backstab damage ×1.4, attack speed ×0.8' }, { name: 'Cleaver', kills: 100, note: 'Hits several targets, swing width ×1.5, movement ×0.92' }, { name: 'Long Blade', kills: 300, note: 'Reach ×1.33, attack speed ×0.85' }] },
};

// Grenades (game client, December 2026). Keyed by IMAGE name. level / xp = unlock level and total XP needed.
// fuse = seconds until it goes off   radius = effect radius   damage = blast damage   vehicle = damage to vehicles
// duration = seconds the effect lasts   tick = damage per tick   edge / inner / innerMul = tick damage at the edge / inner radius / multiplier there
// pull = Black Hole pull strength   knockback = Shockwave strength   lift / liftMax / height = Updraft strength, max lift time, max height   blind = Flashbang blind seconds
window.BB_GRENADE_RULES = { carry: 2, replenishSeconds: 15 };   // you hold up to 2 grenades and one comes back every 15 s
window.BB_GRENADE_STATS = {
  Frag: { name: 'Frag', rarity: 0, level: 1, xp: 0, fuse: 1.1, radius: 5, damage: 90, throwSpeed: 32, bounce: 0.4, vehicle: 700, falloff: 0.8 },
  Shockwave: { name: 'Shockwave', rarity: 1, level: 1, xp: 0, fuse: 1.2, radius: 6, damage: 10, throwSpeed: 25, bounce: 0.45, knockback: 33 },
  Smoke: { name: 'Smoke', rarity: 0, level: 1, xp: 0, fuse: 1, radius: 6, damage: 0, throwSpeed: 24, bounce: 0.3, duration: 5 },
  BlackHole: { name: 'Black Hole', rarity: 2, level: 3, xp: 1500, fuse: 1, radius: 7, damage: 0, throwSpeed: 22, bounce: 0.3, duration: 3, tick: 10, edge: 0.5, pull: 5 },
  Updraft: { name: 'Updraft', rarity: 2, level: 5, xp: 5000, fuse: 0.8, radius: 4, damage: 0, throwSpeed: 22, bounce: 0.2, duration: 3.5, lift: 12, liftMax: 2, height: 20 },
  Inferno: { name: 'Inferno', rarity: 1, level: 7, xp: 10500, fuse: 1, radius: 4, damage: 0, throwSpeed: 24, bounce: 0.25, duration: 3.5, tick: 10, inner: 1, innerMul: 1.4 },
  Storm: { name: 'Storm', rarity: 1, level: 9, xp: 18000, fuse: 1, radius: 6, damage: 0, throwSpeed: 24, bounce: 0.3, duration: 3.5, tick: 10 },
  Flashbang: { name: 'Flashbang', rarity: 2, level: 11, xp: 27500, fuse: 1.5, radius: 12, damage: 0, throwSpeed: 27, bounce: 0.5, blind: 3 },
  Warp: { name: 'Warp', rarity: 3, level: 13, xp: 39000, fuse: 1.5, radius: 1, damage: 0, throwSpeed: 26, bounce: 0.45 },
};
