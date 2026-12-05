// Progression data from the game client (December 2026). Update when the game updates.
// Abilities: cooldown / duration in seconds. Skins: how = playtime (seconds of play) | coins | shop (daily rotating shop) | battlepass | daily | weekly | login | clan | ranked | ad | hidden (not offered in Customize).
// Battle pass: xpPerLevel[i] is the pass XP needed for level i+1. Login: a 7-day cycle.
window.BB_RARITY_NAMES = ["Common", "Rare", "Epic", "Legendary", "Mythic", "Exotic", "Champion", "Battle Pass", "Ascendant"];
window.BB_SEASON = { battlepass: 3, ranked: 3 };
window.BB_ABILITIES = [
{
"id": 1,
"name": "Dash",
"cooldown": 8,
"rarity": 0,
"level": 1,
"xp": 0,
"desc": "Burst forward in your movement direction",
"duration": 0.2,
"charges": 2,
"speed": 90
},
{
"id": 2,
"name": "Grapple",
"cooldown": 11,
"rarity": 0,
"level": 1,
"xp": 0,
"desc": "Launch a hook to pull yourself to surfaces",
"duration": 3,
"maxRange": 35,
"pullSpeed": 24,
"arrivalDistance": 1.5
},
{
"id": 3,
"name": "Shield",
"cooldown": 14,
"rarity": 0,
"level": 1,
"xp": 0,
"desc": "Deploy a bubble shield that blocks bullets",
"duration": 5,
"health": 300,
"radius": 2.5
},
{
"id": 5,
"name": "Pulse Scan",
"cooldown": 18,
"rarity": 1,
"level": 5,
"xp": 5000,
"desc": "Reveal nearby enemies through walls",
"duration": 3,
"scanRadius": 50
},
{
"id": 4,
"name": "Decoy",
"cooldown": 16,
"rarity": 1,
"level": 6,
"xp": 7500,
"desc": "Deploy a holographic decoy of yourself",
"duration": 5
},
{
"id": 7,
"name": "Cloak",
"cooldown": 14,
"rarity": 2,
"level": 7,
"xp": 10500,
"desc": "Become nearly invisible for a short time",
"duration": 3
},
{
"id": 6,
"name": "Ground Slam",
"cooldown": 18,
"rarity": 3,
"level": 8,
"xp": 14000,
"desc": "Launch up then slam down dealing AoE damage",
"duration": 1.5,
"damage": 50,
"damageRadius": 4,
"minLaunchHeight": 2
},
{
"id": 8,
"name": "Chrono Orb",
"cooldown": 20,
"rarity": 3,
"level": 9,
"xp": 18000,
"desc": "Drop a time-distortion field that slows enemies and speeds up allies",
"duration": 10,
"radius": 5,
"slowMult": 0.4,
"allySpeedMult": 1.2
}
];
window.BB_CHAR_SKINS = [{"id":1,"name":"DESERT OPS","rarity":1,"seq":1,"colors":["#C9B07A","#6F5A33"],"how":"playtime","seconds":180},{"id":2,"name":"NAVY SEAL","rarity":1,"seq":2,"colors":["#05090E","#0E2A3A"],"how":"playtime","seconds":480},{"id":3,"name":"NIGHT SPECTRE","rarity":2,"seq":3,"colors":["#1A0F5E","#7B3FF5","#33CCFF"],"how":"playtime","seconds":900},{"id":4,"name":"ARTIC WOLF","rarity":2,"seq":4,"colors":["#D8E8F0","#A0BCD0","#40D0FF"],"how":"coins","coins":350},{"id":5,"name":"PHANTOM SPY","rarity":3,"seq":7,"colors":["#010203","#39FF14"],"how":"coins","coins":1500},{"id":6,"name":"CRIMSON APEX","rarity":3,"seq":9,"colors":["#050505","#CC0000","#FF3030"],"how":"coins","coins":3000},{"id":7,"name":"VOID REAVER","rarity":4,"seq":10,"colors":["#020308","#1E90FF","#88CCFF"],"how":"coins","coins":5000},{"id":8,"name":"ETERNAL","rarity":4,"seq":11,"colors":["#080000","#FF2000","#FF8C00"],"how":"coins","coins":6000},{"id":9,"name":"CYBER DRIFT","rarity":7,"seq":12,"colors":["#050505"],"how":"battlepass","season":1},{"id":10,"name":"COPPER MOSAIC","rarity":3,"seq":100,"colors":["#0C0304","#20080C","#3C1620"],"how":"hidden"},{"id":11,"name":"ABYSSAL TIDE","rarity":2,"seq":6,"colors":["#010D0A","#0A3530","#1A7068"],"how":"coins","coins":900},{"id":12,"name":"NEON WIREFRAME","rarity":4,"seq":11.5,"colors":["#030610","#00AAFF","#8030FF"],"how":"hidden"},{"id":14,"name":"CRYSTAL PRISM","rarity":5,"seq":100,"colors":["#0A0A20","#050510"],"how":"hidden"},{"id":15,"name":"CORAL BLOOM","rarity":3,"seq":100,"colors":["#FF1493","#E6006B","#990050"],"how":"hidden"},{"id":16,"name":"BRICKY","rarity":6,"seq":13,"colors":["#CC0000","#FFD700"],"how":"daily"},{"id":18,"name":"PSX CLASSIC","rarity":3,"seq":100,"colors":["#EEEEDD"],"how":"hidden"},{"id":19,"name":"PIXEL POTATO","rarity":2,"seq":100,"colors":["#000000"],"how":"hidden"},{"id":20,"name":"GRANDMA'S COUCH","rarity":3,"seq":100,"colors":["#D4A017","#568203","#CC5500"],"how":"shop","coins":4500},{"id":21,"name":"PLASMA","rarity":6,"seq":14,"colors":["#020410","#0044FF","#00DDFF"],"how":"weekly"},{"id":22,"name":"RIBBON FLOW","rarity":3,"seq":100,"colors":["#606068"],"how":"shop","coins":5000},{"id":23,"name":"DUSK HUNTER","rarity":3,"seq":8,"colors":["#03010A","#0C0625","#08031A"],"how":"coins","coins":2500},{"id":26,"name":"PEACH FIZZ","rarity":2,"seq":5,"colors":["#DD3080","#FF60A0","#FF8040"],"how":"coins","coins":600},{"id":27,"name":"GILDED OASIS","rarity":3,"seq":9,"colors":["#06100E","#00A89C","#DAA520"],"how":"coins","coins":4000},{"id":29,"name":"SOLAR DYNASTY","rarity":2,"seq":12.1,"colors":["#08060A","#DAA520","#FFD700"],"how":"ad"},{"id":33,"name":"BLOCK STACKER","rarity":4,"seq":100,"colors":["#0A0A14","#40C0FF"],"how":"hidden"},{"id":34,"name":"JELLYFISH","rarity":5,"seq":34,"colors":["#02081A","#FFE060","#FFC020"],"how":"hidden"},{"id":35,"name":"STORMBRINGER","rarity":4,"seq":100,"colors":["#10151E","#2A3A50","#7C94B5"],"how":"shop","coins":8000},{"id":36,"name":"GLITCH","rarity":5,"seq":100,"colors":["#00FF41","#FF00FF","#FFFF00"],"how":"shop","coins":11000},{"id":37,"name":"EVENT HORIZON","rarity":5,"seq":100,"colors":["#010102","#FFF4D0","#FF6A00"],"how":"shop","coins":12000},{"id":40,"name":"MOLTEN CORE","rarity":4,"seq":7.5,"colors":["#0A0604","#2A1810","#CC2200"],"how":"shop","coins":7500},{"id":41,"name":"DUNE WRAITH","rarity":3,"seq":6.5,"colors":["#1A120A","#C9A86A","#E8D8B0"],"how":"shop","coins":4000},{"id":42,"name":"OIL SLICK","rarity":5,"seq":44,"colors":["#040406"],"how":"shop","coins":9000},{"id":43,"name":"CIRCUIT SURGE","rarity":4,"seq":45,"colors":["#04060A","#30E0FF","#E0F8FF"],"how":"hidden"},{"id":44,"name":"RETROWAVE","rarity":3,"seq":46,"colors":["#1A0A3A","#2A0A4A","#FFD23F"],"how":"hidden"},{"id":46,"name":"THERMAL HUNT","rarity":3,"seq":48,"colors":["#888888"],"how":"hidden"},{"id":47,"name":"DISCO FEVER","rarity":3,"seq":49,"colors":["#C8D0E0","#101018"],"how":"hidden"},{"id":48,"name":"JADE WYRM","rarity":7,"seq":10.6,"colors":["#0A2818","#16482A","#8A4010"],"how":"battlepass","season":2},{"id":52,"name":"THE HOLLOW KING","rarity":7,"seq":10.7,"colors":["#05080A","#E8E0CC","#8A8270"],"how":"battlepass","season":3},{"id":50,"name":"MIMIC","rarity":3,"seq":12.2,"colors":["#2A1008","#8A4A20","#D4952A"],"how":"login"},{"id":51,"name":"WARLORD","rarity":6,"seq":14.5,"colors":["#14100E","#4A423C","#8E1018"],"how":"clan"},{"id":53,"name":"PEARL ABYSS","rarity":6,"seq":14.6,"colors":["#01030A","#0A2A5A","#F2EAF0"],"how":"ranked","season":2,"ownedOnly":true},{"id":54,"name":"CLOCKWORK","rarity":8,"seq":14.7,"colors":["#1A1208","#5A4420","#E0B860"],"how":"shop","coins":20000},{"id":55,"name":"GHOST SHELL","rarity":8,"seq":14.8,"colors":["#182838","#0E1218","#586878"],"how":"shop","coins":20000}];
window.BB_PASS = {"season":3,"ends":"2026-12-30T00:00:00Z","xpPerLevel":[800,1600,2800,3800,5000,6000,7200,8200,9000,9600,8600,8600,8600,8600,8600,8600,8600,8600,8600,8600],"levels":[{"level":1,"type":"xp","amount":200},{"level":2,"type":"coins","amount":150},{"level":3,"type":"xp","amount":300},{"level":4,"type":"coins","amount":250},{"level":5,"type":"xp","amount":400},{"level":6,"type":"coins","amount":350},{"level":7,"type":"xp","amount":500},{"level":8,"type":"coins","amount":450},{"level":9,"type":"xp","amount":600},{"level":10,"type":"weaponSkin","name":"SOULFIRE","color":"#3CFFD0"},{"level":11,"type":"xp","amount":600},{"level":12,"type":"coins","amount":600},{"level":13,"type":"xp","amount":700},{"level":14,"type":"coins","amount":700},{"level":15,"type":"coins","amount":500},{"level":16,"type":"xp","amount":700},{"level":17,"type":"coins","amount":800},{"level":18,"type":"xp","amount":800},{"level":19,"type":"coins","amount":800},{"level":20,"type":"characterSkin","name":"THE HOLLOW KING","colors":["#05080A","#E8E0CC","#8A8270"],"skinId":52}]};
window.BB_LOGIN = [{"day":1,"type":"coins","amount":100},{"day":2,"type":"coins","amount":150},{"day":3,"type":"coins","amount":200},{"day":4,"type":"weaponSkin","name":"GOLD RUSH","color":"#B87817","fallback":1500},{"day":5,"type":"coins","amount":300},{"day":6,"type":"coins","amount":400},{"day":7,"type":"characterSkin","name":"MIMIC","colors":["#2A1008","#8A4A20","#D4952A"],"fallback":3000}];
