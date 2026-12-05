// Vehicle stats from the game client (December 2026), stored offline. Keyed by IMAGE name (images/vehicles/<key>.png).
//   hp = health   bullet / explosive = share of damage taken (0.65 = takes 65 percent)   eject = eject damage as listed by the game
//   respawn = seconds until a destroyed vehicle returns   idle / stranded = reset timers   speed / reverse / accel / climb / turn = movement caps (game units)
//   ram = {min, full, max}: ramming damage scales from min speed up to full speed, topping out at max
//   seats: open = false means an enclosed cab (the rider is hidden)   guns[].seat = index into seats
//   guns: damage per hit, vehicle = damage against vehicles (if different), rate = shots per second, range, heat / cool / resume = overheat rules
//   (a gun overheats when heat reaches 1; heat rises by "heat" per shot, falls by "cool" per second, and the gun works again at "resume")
window.BB_VEHICLES = {
 "Quad": {
  "name": "Quad",
  "kind": "Wheeled",
  "hp": 300,
  "bullet": 0.65,
  "explosive": 1,
  "eject": 35,
  "respawn": 30,
  "idle": 60,
  "stranded": 5,
  "speed": 22,
  "reverse": 7,
  "accel": 16,
  "climb": 10,
  "turn": 5,
  "seats": [
   {
    "type": "Driver",
    "side": "",
    "open": true
   },
   {
    "type": "Passenger",
    "side": "",
    "open": true
   }
  ],
  "guns": [],
  "ram": {
   "min": 5,
   "full": 14,
   "max": 60
  }
 },
 "Buggy": {
  "name": "Buggy",
  "kind": "Wheeled",
  "hp": 550,
  "bullet": 0.6,
  "explosive": 1,
  "eject": 35,
  "respawn": 30,
  "idle": 60,
  "stranded": 5,
  "speed": 20,
  "reverse": 7,
  "accel": 14,
  "climb": 10,
  "turn": 4,
  "seats": [
   {
    "type": "Driver",
    "side": "",
    "open": true
   },
   {
    "type": "Gunner",
    "side": "",
    "open": true
   },
   {
    "type": "Passenger",
    "side": "",
    "open": true
   }
  ],
  "guns": [
   {
    "seat": 1,
    "name": "Machine gun",
    "damage": 16,
    "rate": 10,
    "range": 150,
    "heat": 0.07,
    "cool": 0.3,
    "resume": 0.4
   }
  ],
  "ram": {
   "min": 5,
   "full": 12,
   "max": 70
  }
 },
 "Tank": {
  "name": "Tank",
  "kind": "Tracked",
  "hp": 2000,
  "bullet": 0.1,
  "explosive": 1,
  "eject": 35,
  "respawn": 30,
  "idle": 60,
  "stranded": 5,
  "speed": 10,
  "reverse": 5,
  "accel": 8,
  "climb": 6,
  "turn": 2,
  "seats": [
   {
    "type": "Driver",
    "side": "",
    "open": false
   },
   {
    "type": "Gunner",
    "side": "",
    "open": true
   }
  ],
  "guns": [
   {
    "seat": 0,
    "name": "Cannon",
    "damage": 300,
    "rate": 0.3333,
    "range": 220,
    "heat": 0,
    "cool": 1,
    "resume": 0,
    "vehicle": 600,
    "projectile": {
     "speed": 70,
     "blast": 4.375
    }
   },
   {
    "seat": 1,
    "name": "Machine gun",
    "damage": 16,
    "rate": 10,
    "range": 150,
    "heat": 0.07,
    "cool": 0.3,
    "resume": 0.4
   }
  ],
  "ram": {
   "min": 2,
   "full": 6,
   "max": 150
  },
  "tracked": {
   "accel": 4,
   "brake": 14,
   "pivot": 1.1,
   "cruise": 0.75
  }
 },
 "Helicopter": {
  "name": "Helicopter",
  "kind": "Aircraft",
  "hp": 650,
  "bullet": 0.7,
  "explosive": 1,
  "eject": 35,
  "respawn": 30,
  "idle": 60,
  "stranded": 5,
  "speed": 25,
  "reverse": 25,
  "accel": 14,
  "climb": 8,
  "turn": 3.2,
  "seats": [
   {
    "type": "Driver",
    "side": "",
    "open": false
   },
   {
    "type": "Gunner",
    "side": "Left",
    "open": true
   },
   {
    "type": "Gunner",
    "side": "Right",
    "open": true
   },
   {
    "type": "Passenger",
    "side": "",
    "open": true
   }
  ],
  "guns": [
   {
    "seat": 1,
    "name": "Machine gun",
    "damage": 14,
    "rate": 11,
    "range": 150,
    "heat": 0.06,
    "cool": 0.3,
    "resume": 0.4
   },
   {
    "seat": 2,
    "name": "Machine gun",
    "damage": 14,
    "rate": 11,
    "range": 150,
    "heat": 0.06,
    "cool": 0.3,
    "resume": 0.4
   },
   {
    "seat": 0,
    "name": "Machine gun",
    "damage": 14,
    "rate": 9,
    "range": 160,
    "heat": 0.07,
    "cool": 0.3,
    "resume": 0.4
   },
   {
    "seat": 0,
    "name": "Rockets",
    "damage": 80,
    "rate": 3,
    "range": 200,
    "heat": 0,
    "cool": 1,
    "resume": 0,
    "vehicle": 220,
    "mag": 6,
    "reload": 7,
    "projectile": {
     "speed": 60,
     "blast": 2
    },
    "secondary": true
   }
  ],
  "flight": {
   "strafe": 16,
   "climb": 8,
   "descend": 9,
   "spool": 1.5,
   "yaw": 2.2,
   "driverless": 6,
   "ceiling": 90
  }
 }
};
