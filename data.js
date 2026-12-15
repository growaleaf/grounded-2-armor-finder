// Grounded 2 armor data. Source: https://bloxodes.com/wiki/grounded-2/armor (fetched 2026-12-15). Single source; verify in game.
const ARMOR_DATA = [
  {
    "name": "Toe Biter Tricorn",
    "archetype": "Fighter",
    "slot": "Head",
    "defense": 10,
    "resistance": 7.25,
    "piece_effect": "Opportunistic Parry: Perfect blocks have a 25% chance to increase the stun of your next melee weapon attack by 6.",
    "set": "Toe Biter Armor",
    "set_bonus": "Barmy Buccaneer: Sword attacks increase your damage by 5% per stack. The effect stacks up to 3 times and resets if you are hit or combat ends, but not when you switch weapons."
  },
  {
    "name": "Toe Biter Coat",
    "archetype": "Fighter",
    "slot": "Body",
    "defense": 20,
    "resistance": 14.5,
    "piece_effect": "Opportunistic Parry: Perfect blocks have a 25% chance to increase the stun of your next melee weapon attack by 6.",
    "set": "Toe Biter Armor",
    "set_bonus": "Barmy Buccaneer: Sword attacks increase your damage by 5% per stack. The effect stacks up to 3 times and resets if you are hit or combat ends, but not when you switch weapons."
  },
  {
    "name": "Toe Biter Boots",
    "archetype": "Fighter",
    "slot": "Legs",
    "defense": 10,
    "resistance": 7.25,
    "piece_effect": "Opportunistic Parry: Perfect blocks have a 25% chance to increase the stun of your next melee weapon attack by 6.",
    "set": "Toe Biter Armor",
    "set_bonus": "Barmy Buccaneer: Sword attacks increase your damage by 5% per stack. The effect stacks up to 3 times and resets if you are hit or combat ends, but not when you switch weapons."
  },
  {
    "name": "Snail Shell Casque",
    "archetype": "Fighter",
    "slot": "Head",
    "defense": 8.5,
    "resistance": 7.0,
    "piece_effect": "Block Stun: Blocking applies 1 stun to creatures.",
    "set": "Snail Shell Armor",
    "set_bonus": "Retaliation: Blocking an attack makes your next charge attack release an area burst that deals 30 Smashing damage and 10 stun. Blocking extra attacks while this effect is active increases the burst damage by 20% and your charge attack speed by 5% per stack, up to 5 stacks. The stacks clear when you perform a charge attack or combat ends."
  },
  {
    "name": "Snail Shell Plastron",
    "archetype": "Fighter",
    "slot": "Body",
    "defense": 17,
    "resistance": 14.0,
    "piece_effect": "Block Stun: Blocking applies 1 stun to creatures.",
    "set": "Snail Shell Armor",
    "set_bonus": "Retaliation: Blocking an attack makes your next charge attack release an area burst that deals 30 Smashing damage and 10 stun. Blocking extra attacks while this effect is active increases the burst damage by 20% and your charge attack speed by 5% per stack, up to 5 stacks. The stacks clear when you perform a charge attack or combat ends."
  },
  {
    "name": "Snail Shell Greaves",
    "archetype": "Fighter",
    "slot": "Legs",
    "defense": 8.5,
    "resistance": 7.0,
    "piece_effect": "Block Stun: Blocking applies 1 stun to creatures.",
    "set": "Snail Shell Armor",
    "set_bonus": "Retaliation: Blocking an attack makes your next charge attack release an area burst that deals 30 Smashing damage and 10 stun. Blocking extra attacks while this effect is active increases the burst damage by 20% and your charge attack speed by 5% per stack, up to 5 stacks. The stacks clear when you perform a charge attack or combat ends."
  },
  {
    "name": "Potato Beetle Helmet",
    "archetype": "Fighter",
    "slot": "Head",
    "defense": 8.5,
    "resistance": 7.0,
    "piece_effect": "Tangy Purification: Blocking attacks has a 20% chance to remove 20 Tang buildup.",
    "set": "Potato Beetle Armor",
    "set_bonus": "Spud Bud: Perfect blocks give a 15% damage reduction to all nearby players for 15 seconds."
  },
  {
    "name": "Potato Beetle Chestplate",
    "archetype": "Fighter",
    "slot": "Body",
    "defense": 17,
    "resistance": 14.0,
    "piece_effect": "Tangy Purification: Blocking attacks has a 20% chance to remove 20 Tang buildup.",
    "set": "Potato Beetle Armor",
    "set_bonus": "Spud Bud: Perfect blocks give a 15% damage reduction to all nearby players for 15 seconds."
  },
  {
    "name": "Potato Beetle Shin Guards",
    "archetype": "Fighter",
    "slot": "Legs",
    "defense": 8.5,
    "resistance": 7.0,
    "piece_effect": "Tangy Purification: Blocking attacks has a 20% chance to remove 20 Tang buildup.",
    "set": "Potato Beetle Armor",
    "set_bonus": "Spud Bud: Perfect blocks give a 15% damage reduction to all nearby players for 15 seconds."
  },
  {
    "name": "Earwig Kasa",
    "archetype": "Fighter",
    "slot": "Head",
    "defense": 8.5,
    "resistance": 7.0,
    "piece_effect": "Hasty Riposte: Perfect blocks have a 50% chance to increase melee weapon charge speed by 70% for 3 seconds.",
    "set": "Earwig Armor",
    "set_bonus": "Swarm Crusher: For each Neutral or Angry creature within 10 centimeters, melee weapons gain a 6.5% attack boost. The effect stacks up to 3 times."
  },
  {
    "name": "Earwig Cuirass",
    "archetype": "Fighter",
    "slot": "Body",
    "defense": 17,
    "resistance": 14.0,
    "piece_effect": "Hasty Riposte: Perfect blocks have a 50% chance to increase melee weapon charge speed by 70% for 3 seconds.",
    "set": "Earwig Armor",
    "set_bonus": "Swarm Crusher: For each Neutral or Angry creature within 10 centimeters, melee weapons gain a 6.5% attack boost. The effect stacks up to 3 times."
  },
  {
    "name": "Earwig Greaves",
    "archetype": "Fighter",
    "slot": "Legs",
    "defense": 8.5,
    "resistance": 7.0,
    "piece_effect": "Hasty Riposte: Perfect blocks have a 50% chance to increase melee weapon charge speed by 70% for 3 seconds.",
    "set": "Earwig Armor",
    "set_bonus": "Swarm Crusher: For each Neutral or Angry creature within 10 centimeters, melee weapons gain a 6.5% attack boost. The effect stacks up to 3 times."
  },
  {
    "name": "Wyrm Slayer Helmet",
    "archetype": "Fighter",
    "slot": "Head",
    "defense": 8.5,
    "resistance": 7.0,
    "piece_effect": "Perfect Block Timing: Extends the perfect block timing window by 15 milliseconds.",
    "set": "Wyrm Slayer Armor",
    "set_bonus": "Searing Strikes: Attacks deal 10% more damage to targets with any Sizzle buildup, plus an additional 20% when their Sizzle buildup is maxed."
  },
  {
    "name": "Wyrm Slayer Chestplate",
    "archetype": "Fighter",
    "slot": "Body",
    "defense": 17,
    "resistance": 14.0,
    "piece_effect": "Perfect Block Timing: Extends the perfect block timing window by 15 milliseconds.",
    "set": "Wyrm Slayer Armor",
    "set_bonus": "Searing Strikes: Attacks deal 10% more damage to targets with any Sizzle buildup, plus an additional 20% when their Sizzle buildup is maxed."
  },
  {
    "name": "Wyrm Slayer Greaves",
    "archetype": "Fighter",
    "slot": "Legs",
    "defense": 8.5,
    "resistance": 7.0,
    "piece_effect": "Perfect Block Timing: Extends the perfect block timing window by 15 milliseconds.",
    "set": "Wyrm Slayer Armor",
    "set_bonus": "Searing Strikes: Attacks deal 10% more damage to targets with any Sizzle buildup, plus an additional 20% when their Sizzle buildup is maxed."
  },
  {
    "name": "Shell Shocker Casque",
    "archetype": "Fighter",
    "slot": "Head",
    "defense": 8.5,
    "resistance": 7.0,
    "piece_effect": "Parry Shock: Perfect blocks inflict 8 Shock damage and 1 stun.",
    "set": "Shell Shocker Armor",
    "set_bonus": "Power Surge: Each perfect block gives your next perfect block a 3% chance to trigger Power Surge, which deals 60 Shock damage and 15 stun. The chance increases by 3% with every perfect block and resets when Power Surge triggers or combat ends."
  },
  {
    "name": "Shell Shocker Plastron",
    "archetype": "Fighter",
    "slot": "Body",
    "defense": 17,
    "resistance": 14.0,
    "piece_effect": "Parry Shock: Perfect blocks inflict 8 Shock damage and 1 stun.",
    "set": "Shell Shocker Armor",
    "set_bonus": "Power Surge: Each perfect block gives your next perfect block a 3% chance to trigger Power Surge, which deals 60 Shock damage and 15 stun. The chance increases by 3% with every perfect block and resets when Power Surge triggers or combat ends."
  },
  {
    "name": "Shell Shocker Greaves",
    "archetype": "Fighter",
    "slot": "Legs",
    "defense": 8.5,
    "resistance": 7.0,
    "piece_effect": "Parry Shock: Perfect blocks inflict 8 Shock damage and 1 stun.",
    "set": "Shell Shocker Armor",
    "set_bonus": "Power Surge: Each perfect block gives your next perfect block a 3% chance to trigger Power Surge, which deals 60 Shock damage and 15 stun. The chance increases by 3% with every perfect block and resets when Power Surge triggers or combat ends."
  },
  {
    "name": "Ladybug Faceplate",
    "archetype": "Fighter",
    "slot": "Head",
    "defense": 6.5,
    "resistance": 6.75,
    "piece_effect": "Bargain Block: Reduces the stamina cost of blocking by 12%.",
    "set": "Ladybug Armor",
    "set_bonus": "Scarlet Embrace: Blocking attacks applies a healing effect that restores 0.25 health every 0.5 seconds over 3 seconds."
  },
  {
    "name": "Ladybug Chestplate",
    "archetype": "Fighter",
    "slot": "Body",
    "defense": 13,
    "resistance": 13.5,
    "piece_effect": "Bargain Block: Reduces the stamina cost of blocking by 12%.",
    "set": "Ladybug Armor",
    "set_bonus": "Scarlet Embrace: Blocking attacks applies a healing effect that restores 0.25 health every 0.5 seconds over 3 seconds."
  },
  {
    "name": "Ladybug Shin Guards",
    "archetype": "Fighter",
    "slot": "Legs",
    "defense": 6.5,
    "resistance": 6.75,
    "piece_effect": "Bargain Block: Reduces the stamina cost of blocking by 12%.",
    "set": "Ladybug Armor",
    "set_bonus": "Scarlet Embrace: Blocking attacks applies a healing effect that restores 0.25 health every 0.5 seconds over 3 seconds."
  },
  {
    "name": "Roach Helmet",
    "archetype": "Fighter",
    "slot": "Head",
    "defense": 6.5,
    "resistance": 6.75,
    "piece_effect": "Woozy Reduction: Reduces buildup of Woozy by 50%.",
    "set": "Roach Armor",
    "set_bonus": "Adaptive Resistance: Taking Chilling, Sizzle, or Venom damage grants 6.8% damage reduction against that effect. It stacks up to 5 times for each buildup type and lasts until that buildup expires."
  },
  {
    "name": "Roach Chestplate",
    "archetype": "Fighter",
    "slot": "Body",
    "defense": 13,
    "resistance": 13.5,
    "piece_effect": "Feeding Frenzy: Looting creature corpses heals 3 health.",
    "set": "Roach Armor",
    "set_bonus": "Adaptive Resistance: Taking Chilling, Sizzle, or Venom damage grants 6.8% damage reduction against that effect. It stacks up to 5 times for each buildup type and lasts until that buildup expires."
  },
  {
    "name": "Roach Greaves",
    "archetype": "Fighter",
    "slot": "Legs",
    "defense": 6.5,
    "resistance": 6.75,
    "piece_effect": "Feeding Frenzy: Looting creature corpses heals 3 health.",
    "set": "Roach Armor",
    "set_bonus": "Adaptive Resistance: Taking Chilling, Sizzle, or Venom damage grants 6.8% damage reduction against that effect. It stacks up to 5 times for each buildup type and lasts until that buildup expires."
  },
  {
    "name": "Acorn Face Mask",
    "archetype": "Fighter",
    "slot": "Head",
    "defense": 4,
    "resistance": 6.5,
    "piece_effect": "Max Health: Increases max health by 10.",
    "set": "Acorn Armor",
    "set_bonus": "Hardy Defense: Increases damage reduction by 5% while blocking attacks."
  },
  {
    "name": "Acorn Plate",
    "archetype": "Fighter",
    "slot": "Body",
    "defense": 8,
    "resistance": 13.0,
    "piece_effect": "Max Health: Increases max health by 10.",
    "set": "Acorn Armor",
    "set_bonus": "Hardy Defense: Increases damage reduction by 5% while blocking attacks."
  },
  {
    "name": "Acorn Greaves",
    "archetype": "Fighter",
    "slot": "Legs",
    "defense": 4,
    "resistance": 6.5,
    "piece_effect": "Max Health: Increases max health by 10.",
    "set": "Acorn Armor",
    "set_bonus": "Hardy Defense: Increases damage reduction by 5% while blocking attacks."
  },
  {
    "name": "Centi-Cultist Mask",
    "archetype": "Mage",
    "slot": "Head",
    "defense": 8.5,
    "resistance": 3.5,
    "piece_effect": "Major Woozy Reduction: Reduces buildup of Woozy by 90%.",
    "set": "Centi-Cultist Armor",
    "set_bonus": "Call From Beyond: Each weapon attack adds a stack that increases the chance to summon a Termite Soldier by 20%, up to 99 stacks. The stacks clear when one is summoned."
  },
  {
    "name": "Centi-Cultist Robes",
    "archetype": "Mage",
    "slot": "Body",
    "defense": 17,
    "resistance": 7.0,
    "piece_effect": "Summon Criticals: Increases summon critical chance by 4%.",
    "set": "Centi-Cultist Armor",
    "set_bonus": "Call From Beyond: Each weapon attack adds a stack that increases the chance to summon a Termite Soldier by 20%, up to 99 stacks. The stacks clear when one is summoned."
  },
  {
    "name": "Centi-Cultist Leggings",
    "archetype": "Mage",
    "slot": "Legs",
    "defense": 8.5,
    "resistance": 3.5,
    "piece_effect": "Summon Criticals: Increases summon critical chance by 4%.",
    "set": "Centi-Cultist Armor",
    "set_bonus": "Call From Beyond: Each weapon attack adds a stack that increases the chance to summon a Termite Soldier by 20%, up to 99 stacks. The stacks clear when one is summoned."
  },
  {
    "name": "Rusty Circlet",
    "archetype": "Mage",
    "slot": "Head",
    "defense": 7,
    "resistance": 3.25,
    "piece_effect": "Tangy Eruption: Perfect blocks have a 35% chance to release a splash of tangy goo that does 25 Sour damage.",
    "set": "Rusty Armor",
    "set_bonus": "Puck Luck: Increases your critical hit damage by 20% against targets with max Tang buildup."
  },
  {
    "name": "Rusty Robes",
    "archetype": "Mage",
    "slot": "Body",
    "defense": 14,
    "resistance": 6.5,
    "piece_effect": "Sourmancy: After the Rusty Circlet triggers Tangy Eruption, all Sour damage increases by 10% for 5 seconds.",
    "set": "Rusty Armor",
    "set_bonus": "Puck Luck: Increases your critical hit damage by 20% against targets with max Tang buildup."
  },
  {
    "name": "Rusty Boots",
    "archetype": "Mage",
    "slot": "Legs",
    "defense": 7,
    "resistance": 3.25,
    "piece_effect": "Sourmancy: After the Rusty Circlet triggers Tangy Eruption, all Sour damage increases by 10% for 5 seconds.",
    "set": "Rusty Armor",
    "set_bonus": "Puck Luck: Increases your critical hit damage by 20% against targets with max Tang buildup."
  },
  {
    "name": "Serpent Hood",
    "archetype": "Mage",
    "slot": "Head",
    "defense": 7,
    "resistance": 3.25,
    "piece_effect": "Finale Quickening: Increases staff charge speed by 15% if you charge on the third hit of a three-hit combo.",
    "set": "Serpent Armor",
    "set_bonus": "Devastation: The third hit in a three-hit staff combo grants a buff that stacks up to 5 times. Your next charge attack deals 15% more damage per stack."
  },
  {
    "name": "Serpent Mail",
    "archetype": "Mage",
    "slot": "Body",
    "defense": 14,
    "resistance": 6.5,
    "piece_effect": "Finale Quickening: Increases staff charge speed by 15% if you charge on the third hit of a three-hit combo.",
    "set": "Serpent Armor",
    "set_bonus": "Devastation: The third hit in a three-hit staff combo grants a buff that stacks up to 5 times. Your next charge attack deals 15% more damage per stack."
  },
  {
    "name": "Serpent Boots",
    "archetype": "Mage",
    "slot": "Legs",
    "defense": 7,
    "resistance": 3.25,
    "piece_effect": "Finale Quickening: Increases staff charge speed by 15% if you charge on the third hit of a three-hit combo.",
    "set": "Serpent Armor",
    "set_bonus": "Devastation: The third hit in a three-hit staff combo grants a buff that stacks up to 5 times. Your next charge attack deals 15% more damage per stack."
  },
  {
    "name": "Sizzling Circlet",
    "archetype": "Mage",
    "slot": "Head",
    "defense": 5,
    "resistance": 3.0,
    "piece_effect": "Sizzle Reduction: Reduces the rate of Sizzle buildup by 50%.",
    "set": "Sizzling Armor",
    "set_bonus": "Whizzy Wizard: Staff damage increases your attack speed by 3%, stacking up to 5 times. The stacks end when you are hit or combat ends."
  },
  {
    "name": "Sizzling Robes",
    "archetype": "Mage",
    "slot": "Body",
    "defense": 10,
    "resistance": 6.0,
    "piece_effect": "Sizzle Reduction: Reduces the rate of Sizzle buildup by 50%.",
    "set": "Sizzling Armor",
    "set_bonus": "Whizzy Wizard: Staff damage increases your attack speed by 3%, stacking up to 5 times. The stacks end when you are hit or combat ends."
  },
  {
    "name": "Sizzling Boots",
    "archetype": "Mage",
    "slot": "Legs",
    "defense": 5,
    "resistance": 3.0,
    "piece_effect": "Sizzle Reduction: Reduces the rate of Sizzle buildup by 50%.",
    "set": "Sizzling Armor",
    "set_bonus": "Whizzy Wizard: Staff damage increases your attack speed by 3%, stacking up to 5 times. The stacks end when you are hit or combat ends."
  },
  {
    "name": "Butterfly Circlet",
    "archetype": "Mage",
    "slot": "Head",
    "defense": 5,
    "resistance": 3.0,
    "piece_effect": "Parrier Barrier: Perfect blocks create an effect that reduces the damage of your next hit by 7%. It stacks up to 3 times and resets if you take a hit or combat ends.",
    "set": "Butterfly Armor",
    "set_bonus": "Chilly Dodge: The third hit of a staff combo primes your next dodge to release an area burst that deals 50 Fresh damage and 20 Chill buildup."
  },
  {
    "name": "Butterfly Robes",
    "archetype": "Mage",
    "slot": "Body",
    "defense": 10,
    "resistance": 6.0,
    "piece_effect": "Frosty Focus: Increases all Fresh damage dealt by 7.5% while Parrier Barrier is active.",
    "set": "Butterfly Armor",
    "set_bonus": "Chilly Dodge: The third hit of a staff combo primes your next dodge to release an area burst that deals 50 Fresh damage and 20 Chill buildup."
  },
  {
    "name": "Butterfly Boots",
    "archetype": "Mage",
    "slot": "Legs",
    "defense": 5,
    "resistance": 3.0,
    "piece_effect": "Frosty Focus: Increases all Fresh damage dealt by 7.5% while Parrier Barrier is active.",
    "set": "Butterfly Armor",
    "set_bonus": "Chilly Dodge: The third hit of a staff combo primes your next dodge to release an area burst that deals 50 Fresh damage and 20 Chill buildup."
  },
  {
    "name": "Termite Tricorne",
    "archetype": "Ranger",
    "slot": "Head",
    "defense": 9.5,
    "resistance": 6.0,
    "piece_effect": "Dust Guard: Grants immunity to dust effects that slow attack speed.",
    "set": "Termite Armor",
    "set_bonus": "Stopping Power: Ranged attacks deal 1 more stun after a perfect block for 3 seconds."
  },
  {
    "name": "Termite Half-Plate",
    "archetype": "Ranger",
    "slot": "Body",
    "defense": 19,
    "resistance": 12.0,
    "piece_effect": "Parry Damage: Perfect blocks deal 10% more damage.",
    "set": "Termite Armor",
    "set_bonus": "Stopping Power: Ranged attacks deal 1 more stun after a perfect block for 3 seconds."
  },
  {
    "name": "Termite Boots",
    "archetype": "Ranger",
    "slot": "Legs",
    "defense": 9.5,
    "resistance": 6.0,
    "piece_effect": "Parry Damage: Perfect blocks deal 10% more damage.",
    "set": "Termite Armor",
    "set_bonus": "Stopping Power: Ranged attacks deal 1 more stun after a perfect block for 3 seconds."
  },
  {
    "name": "Nightstalker Helm",
    "archetype": "Ranger",
    "slot": "Head",
    "defense": 8,
    "resistance": 5.75,
    "piece_effect": "Buggy Criticals: Increases the critical hit chance of the players Buggy by 4%.",
    "set": "Nightstalker Armor",
    "set_bonus": "Dreadful Duo: Your critical hits add 10 Venom buildup and deal 25 Venom damage instantly. Buggy critical hits deal the same damage and add 30 Venom buildup."
  },
  {
    "name": "Nightstalker Vest",
    "archetype": "Ranger",
    "slot": "Body",
    "defense": 16,
    "resistance": 11.5,
    "piece_effect": "Buggy Criticals: Increases the critical hit chance of the players Buggy by 3%.",
    "set": "Nightstalker Armor",
    "set_bonus": "Dreadful Duo: Your critical hits add 10 Venom buildup and deal 25 Venom damage instantly. Buggy critical hits deal the same damage and add 30 Venom buildup."
  },
  {
    "name": "Nightstalker Greaves",
    "archetype": "Ranger",
    "slot": "Legs",
    "defense": 8,
    "resistance": 5.75,
    "piece_effect": "Buggy Criticals: Increases the critical hit chance of the players Buggy by 3%.",
    "set": "Nightstalker Armor",
    "set_bonus": "Dreadful Duo: Your critical hits add 10 Venom buildup and deal 25 Venom damage instantly. Buggy critical hits deal the same damage and add 30 Venom buildup."
  },
  {
    "name": "Wasp Helm",
    "archetype": "Ranger",
    "slot": "Head",
    "defense": 8,
    "resistance": 5.75,
    "piece_effect": "Perfect Quickdraw: Bow and Greatbow perfect shots have a 50% chance to increase the charge speed of Bows and Greatbows by 80% for 5 seconds.",
    "set": "Wasp Armor",
    "set_bonus": "Perfect Combo: Perfect Bow or Greatbow shots grant a buff that stacks up to 5 times. Your next shot, charged or uncharged, deals 10% more damage per stack."
  },
  {
    "name": "Wasp Breastplate",
    "archetype": "Ranger",
    "slot": "Body",
    "defense": 16,
    "resistance": 11.5,
    "piece_effect": "Perfect Quickdraw: Bow and Greatbow perfect shots have a 50% chance to increase the charge speed of Bows and Greatbows by 80% for 5 seconds.",
    "set": "Wasp Armor",
    "set_bonus": "Perfect Combo: Perfect Bow or Greatbow shots grant a buff that stacks up to 5 times. Your next shot, charged or uncharged, deals 10% more damage per stack."
  },
  {
    "name": "Wasp Greaves",
    "archetype": "Ranger",
    "slot": "Legs",
    "defense": 8,
    "resistance": 5.75,
    "piece_effect": "Perfect Quickdraw: Bow and Greatbow perfect shots have a 50% chance to increase the charge speed of Bows and Greatbows by 80% for 5 seconds.",
    "set": "Wasp Armor",
    "set_bonus": "Perfect Combo: Perfect Bow or Greatbow shots grant a buff that stacks up to 5 times. Your next shot, charged or uncharged, deals 10% more damage per stack."
  },
  {
    "name": "Cricket Cap",
    "archetype": "Ranger",
    "slot": "Head",
    "defense": 8,
    "resistance": 5.75,
    "piece_effect": "Critical Recovery: Healing another player or Buggy with Healbasas, Hearty Arrows, or the Cricket Lute Bow increases your critical hit chance by 50% for 5 seconds. The buff ends if you land a critical hit.",
    "set": "Cricket Armor",
    "set_bonus": "Healthy Harmony: Perfect shots with Bows and Greatbows increases healing from all sources by 20% for 15 seconds."
  },
  {
    "name": "Cricket Vest",
    "archetype": "Ranger",
    "slot": "Body",
    "defense": 16,
    "resistance": 11.5,
    "piece_effect": "Critical Recovery: Healing another player or Buggy with Healbasas, Hearty Arrows, or the Cricket Lute Bow increases your critical hit chance by 50% for 5 seconds. The buff ends if you land a critical hit.",
    "set": "Cricket Armor",
    "set_bonus": "Healthy Harmony: Perfect shots with Bows and Greatbows increases healing from all sources by 20% for 15 seconds."
  },
  {
    "name": "Cricket Shin Guards",
    "archetype": "Ranger",
    "slot": "Legs",
    "defense": 8,
    "resistance": 5.75,
    "piece_effect": "Critical Recovery: Healing another player or Buggy with Healbasas, Hearty Arrows, or the Cricket Lute Bow increases your critical hit chance by 50% for 5 seconds. The buff ends if you land a critical hit.",
    "set": "Cricket Armor",
    "set_bonus": "Healthy Harmony: Perfect shots with Bows and Greatbows increases healing from all sources by 20% for 15 seconds."
  },
  {
    "name": "Bee Face Mask",
    "archetype": "Ranger",
    "slot": "Head",
    "defense": 6,
    "resistance": 5.5,
    "piece_effect": "More Better Draw: Increases the perfect shot window by 35 milliseconds.",
    "set": "Bee Armor",
    "set_bonus": "Apex Pollinator: Perfect shots from Bows or Greatbows spawn a pollen cloud that deals 5 stun and slows enemies by 50%."
  },
  {
    "name": "Bee Shoulder Pads",
    "archetype": "Ranger",
    "slot": "Body",
    "defense": 12,
    "resistance": 11.0,
    "piece_effect": "More Better Draw: Increases the perfect shot window by 35 milliseconds.",
    "set": "Bee Armor",
    "set_bonus": "Apex Pollinator: Perfect shots from Bows or Greatbows spawn a pollen cloud that deals 5 stun and slows enemies by 50%."
  },
  {
    "name": "Bee Shin Guards",
    "archetype": "Ranger",
    "slot": "Legs",
    "defense": 6,
    "resistance": 5.5,
    "piece_effect": "More Better Draw: Increases the perfect shot window by 35 milliseconds.",
    "set": "Bee Armor",
    "set_bonus": "Apex Pollinator: Perfect shots from Bows or Greatbows spawn a pollen cloud that deals 5 stun and slows enemies by 50%."
  },
  {
    "name": "Grub Goggles",
    "archetype": "Ranger",
    "slot": "Head",
    "defense": 3.5,
    "resistance": 5.25,
    "piece_effect": "Quickcharge: Increases charged attack speed by 5%.",
    "set": "Grub Armor",
    "set_bonus": "Lone Ranger: Increases damage of all Bows, Greatbows, and Spears by 10%."
  },
  {
    "name": "Grub Vest",
    "archetype": "Ranger",
    "slot": "Body",
    "defense": 7,
    "resistance": 10.5,
    "piece_effect": "Quickcharge: Increases charged attack speed by 5%.",
    "set": "Grub Armor",
    "set_bonus": "Lone Ranger: Increases damage of all Bows, Greatbows, and Spears by 10%."
  },
  {
    "name": "Grub Leggings",
    "archetype": "Ranger",
    "slot": "Legs",
    "defense": 3.5,
    "resistance": 5.25,
    "piece_effect": "Quickcharge: Increases charged attack speed by 5%.",
    "set": "Grub Armor",
    "set_bonus": "Lone Ranger: Increases damage of all Bows, Greatbows, and Spears by 10%."
  },
  {
    "name": "Marksman's Cap",
    "archetype": "Ranger",
    "slot": "Head",
    "defense": 6,
    "resistance": 5.5,
    "piece_effect": "Bow Attack: Increases attack damage with Bows by 15%.",
    "set": null,
    "set_bonus": null
  },
  {
    "name": "Striped Mask",
    "archetype": "Rogue",
    "slot": "Head",
    "defense": 9,
    "resistance": 4.75,
    "piece_effect": "Venom Parry: Perfect blocks apply 10 Venom buildup.",
    "set": "Striped Armor",
    "set_bonus": "Finale Force: The third hit of a three-hit melee combo increases combo finisher damage by 8%. The effect stacks up to 5 times and resets if you are hit."
  },
  {
    "name": "Striped Spaulders",
    "archetype": "Rogue",
    "slot": "Body",
    "defense": 18,
    "resistance": 9.5,
    "piece_effect": "Venom Parry: Perfect blocks apply 10 Venom buildup.",
    "set": "Striped Armor",
    "set_bonus": "Finale Force: The third hit of a three-hit melee combo increases combo finisher damage by 8%. The effect stacks up to 5 times and resets if you are hit."
  },
  {
    "name": "Striped Greaves",
    "archetype": "Rogue",
    "slot": "Legs",
    "defense": 9,
    "resistance": 4.75,
    "piece_effect": "Venom Parry: Perfect blocks apply 10 Venom buildup.",
    "set": "Striped Armor",
    "set_bonus": "Finale Force: The third hit of a three-hit melee combo increases combo finisher damage by 8%. The effect stacks up to 5 times and resets if you are hit."
  },
  {
    "name": "Wolf Hood",
    "archetype": "Rogue",
    "slot": "Head",
    "defense": 7.5,
    "resistance": 4.5,
    "piece_effect": "Venomous Dasher: Dash strikes with Dual Wield weapons deal an additional 1 Stabbing damage and add 10 Venom buildup to the target.",
    "set": "Wolf Armor",
    "set_bonus": "Deadly Venom: Melee attacks have a 35% chance to cause enemies to take 20% more damage from Venom for 5 seconds."
  },
  {
    "name": "Wolf Spaulders",
    "archetype": "Rogue",
    "slot": "Body",
    "defense": 15,
    "resistance": 9.0,
    "piece_effect": "Venomous Dasher: Dash strikes with Dual Wield weapons deal an additional 1 Stabbing damage and add 10 Venom buildup to the target.",
    "set": "Wolf Armor",
    "set_bonus": "Deadly Venom: Melee attacks have a 35% chance to cause enemies to take 20% more damage from Venom for 5 seconds."
  },
  {
    "name": "Wolf Leggings",
    "archetype": "Rogue",
    "slot": "Legs",
    "defense": 7.5,
    "resistance": 4.5,
    "piece_effect": "Venomous Dasher: Dash strikes with Dual Wield weapons deal an additional 1 Stabbing damage and add 10 Venom buildup to the target.",
    "set": "Wolf Armor",
    "set_bonus": "Deadly Venom: Melee attacks have a 35% chance to cause enemies to take 20% more damage from Venom for 5 seconds."
  },
  {
    "name": "Praying Mantis Mask",
    "archetype": "Rogue",
    "slot": "Head",
    "defense": 7.5,
    "resistance": 4.5,
    "piece_effect": "Major Woozy Reduction: Reduces buildup of Woozy by 90%.",
    "set": "Praying Mantis Armor",
    "set_bonus": "Critical Recovery: Critical hits provide a healing over time effect that heals 0.25 health every 0.125 seconds for 5 seconds."
  },
  {
    "name": "Praying Mantis Vest",
    "archetype": "Rogue",
    "slot": "Body",
    "defense": 15,
    "resistance": 9.0,
    "piece_effect": "Critical Haste: Critical hits have a 50% chance to increase attack speed by 12% for 5 seconds. The buff on attack speed does not stack with multiple procs.",
    "set": "Praying Mantis Armor",
    "set_bonus": "Critical Recovery: Critical hits provide a healing over time effect that heals 0.25 health every 0.125 seconds for 5 seconds."
  },
  {
    "name": "Praying Mantis Greaves",
    "archetype": "Rogue",
    "slot": "Legs",
    "defense": 7.5,
    "resistance": 4.5,
    "piece_effect": "Critical Haste: Critical hits have a 50% chance to increase attack speed by 12% for 5 seconds. The buff on attack speed does not stack with multiple procs.",
    "set": "Praying Mantis Armor",
    "set_bonus": "Critical Recovery: Critical hits provide a healing over time effect that heals 0.25 health every 0.125 seconds for 5 seconds."
  },
  {
    "name": "Black Ant Helmet",
    "archetype": "Rogue",
    "slot": "Head",
    "defense": 7.5,
    "resistance": 4.5,
    "piece_effect": "Parry Criticals: Perfect blocks have a 40% chance to increase critical hit chance by 1% for 15 seconds.",
    "set": "Black Ant Armor",
    "set_bonus": "Formic Retort: Perfect blocks add 15 Sour damage and 10 Tang buildup to the next attack. This buff stacks 3 times and is removed upon performing the empowered attack."
  },
  {
    "name": "Black Ant Arm Guards",
    "archetype": "Rogue",
    "slot": "Body",
    "defense": 15,
    "resistance": 9.0,
    "piece_effect": "Parry Criticals: Perfect blocks have a 40% chance to increase critical hit chance by 1% for 15 seconds.",
    "set": "Black Ant Armor",
    "set_bonus": "Formic Retort: Perfect blocks add 15 Sour damage and 10 Tang buildup to the next attack. This buff stacks 3 times and is removed upon performing the empowered attack."
  },
  {
    "name": "Black Ant Legplates",
    "archetype": "Rogue",
    "slot": "Legs",
    "defense": 7.5,
    "resistance": 4.5,
    "piece_effect": "Parry Criticals: Perfect blocks have a 40% chance to increase critical hit chance by 1% for 15 seconds.",
    "set": "Black Ant Armor",
    "set_bonus": "Formic Retort: Perfect blocks add 15 Sour damage and 10 Tang buildup to the next attack. This buff stacks 3 times and is removed upon performing the empowered attack."
  },
  {
    "name": "Weaver Hood",
    "archetype": "Rogue",
    "slot": "Head",
    "defense": 5.5,
    "resistance": 4.25,
    "piece_effect": "Dual Dasher: Increases dash strike damage from Dual Wield weapons by 6.5%.",
    "set": "Weaver Armor",
    "set_bonus": "Critical Momentum: Melee attacks increase your critical hit chance by 1% per stack, up to 5 stacks. The stacks clear when you land a critical hit or combat ends."
  },
  {
    "name": "Weaver Spaulders",
    "archetype": "Rogue",
    "slot": "Body",
    "defense": 11,
    "resistance": 8.5,
    "piece_effect": "Dual Dasher: Increases dash strike damage from Dual Wield weapons by 6.5%.",
    "set": "Weaver Armor",
    "set_bonus": "Critical Momentum: Melee attacks increase your critical hit chance by 1% per stack, up to 5 stacks. The stacks clear when you land a critical hit or combat ends."
  },
  {
    "name": "Weaver Leggings",
    "archetype": "Rogue",
    "slot": "Legs",
    "defense": 5.5,
    "resistance": 4.25,
    "piece_effect": "Dual Dasher: Increases dash strike damage from Dual Wield weapons by 6.5%.",
    "set": "Weaver Armor",
    "set_bonus": "Critical Momentum: Melee attacks increase your critical hit chance by 1% per stack, up to 5 stacks. The stacks clear when you land a critical hit or combat ends."
  },
  {
    "name": "Northern Mask",
    "archetype": "Rogue",
    "slot": "Head",
    "defense": 5.5,
    "resistance": 4.25,
    "piece_effect": "Double Deal: Attacks deal 5% more damage to creatures inflicted with Venom.",
    "set": "Northern Armor",
    "set_bonus": "Crippling Strike: Ambush attacks entirely immobilize the target for 2 seconds."
  },
  {
    "name": "Northern Spaulders",
    "archetype": "Rogue",
    "slot": "Body",
    "defense": 11,
    "resistance": 8.5,
    "piece_effect": "Double Deal: Attacks deal 5% more damage to creatures inflicted with Venom.",
    "set": "Northern Armor",
    "set_bonus": "Crippling Strike: Ambush attacks entirely immobilize the target for 2 seconds."
  },
  {
    "name": "Northern Breeches",
    "archetype": "Rogue",
    "slot": "Legs",
    "defense": 5.5,
    "resistance": 4.25,
    "piece_effect": "Double Deal: Attacks deal 5% more damage to creatures inflicted with Venom.",
    "set": "Northern Armor",
    "set_bonus": "Crippling Strike: Ambush attacks entirely immobilize the target for 2 seconds."
  },
  {
    "name": "Red Ant Helmet",
    "archetype": "Rogue",
    "slot": "Head",
    "defense": 3,
    "resistance": 4.0,
    "piece_effect": "Attack Stamina: Ant: Red ant weapons use 5.5% less stamina per attack. These include the Crimson Saber, Larvalance, Mitey Claws, Red Ant Club, Crimson Avenger, and Gloom Skewer.",
    "set": "Red Ant Armor",
    "set_bonus": "Strength in Numbers: Your attacks and nearby allies’ attacks deal 6.5% more damage. Nearby allies include other players or Buggies. The effect stacks up to 3 times."
  },
  {
    "name": "Red Ant Arm Guards",
    "archetype": "Rogue",
    "slot": "Body",
    "defense": 6,
    "resistance": 8.0,
    "piece_effect": "Attack Stamina: Ant: Red ant weapons use 5.5% less stamina per attack. These include the Crimson Saber, Larvalance, Mitey Claws, Red Ant Club, Crimson Avenger, and Gloom Skewer.",
    "set": "Red Ant Armor",
    "set_bonus": "Strength in Numbers: Your attacks and nearby allies’ attacks deal 6.5% more damage. Nearby allies include other players or Buggies. The effect stacks up to 3 times."
  },
  {
    "name": "Red Ant Knee Guards",
    "archetype": "Rogue",
    "slot": "Legs",
    "defense": 3,
    "resistance": 4.0,
    "piece_effect": "Attack Stamina: Ant: Red ant weapons use 5.5% less stamina per attack. These include the Crimson Saber, Larvalance, Mitey Claws, Red Ant Club, Crimson Avenger, and Gloom Skewer.",
    "set": "Red Ant Armor",
    "set_bonus": "Strength in Numbers: Your attacks and nearby allies’ attacks deal 6.5% more damage. Nearby allies include other players or Buggies. The effect stacks up to 3 times."
  },
  {
    "name": "Koi Scale Helmet",
    "archetype": "Classless",
    "slot": "Head",
    "defense": 7.5,
    "resistance": 4.5,
    "piece_effect": "Veteran Diver: Reduces Oxygen drain by 75%.",
    "set": "Koi Scale Armor",
    "set_bonus": "Bubble Struggle: Spear attacks against underwater creatures have a 20% chance to restore 5 Oxygen."
  },
  {
    "name": "Koi Scale Chestplate",
    "archetype": "Classless",
    "slot": "Body",
    "defense": 15,
    "resistance": 9.0,
    "piece_effect": "Water Chill Reduction: Reduces Chill buildup by 65% while underwater.",
    "set": "Koi Scale Armor",
    "set_bonus": "Bubble Struggle: Spear attacks against underwater creatures have a 20% chance to restore 5 Oxygen."
  },
  {
    "name": "Koi Scale Greaves",
    "archetype": "Classless",
    "slot": "Legs",
    "defense": 7.5,
    "resistance": 4.5,
    "piece_effect": "Major Swim Speed: Increases swim speed by 40%.",
    "set": "Koi Scale Armor",
    "set_bonus": "Bubble Struggle: Spear attacks against underwater creatures have a 20% chance to restore 5 Oxygen."
  },
  {
    "name": "Diving Helmet",
    "archetype": "Classless",
    "slot": "Head",
    "defense": 8,
    "resistance": 5.75,
    "piece_effect": "Master Diver: Reduces Oxygen drain by 80%.",
    "set": "Diving Armor",
    "set_bonus": "Under Pressure: Provides unlimited Oxygen, immunity to underwater Chill, and the ability to explore The Abyss region."
  },
  {
    "name": "Diving Suit Chestplate",
    "archetype": "Classless",
    "slot": "Body",
    "defense": 16,
    "resistance": 11.5,
    "piece_effect": "Chill Reduction: Reduces Chill buildup by 75%.",
    "set": "Diving Armor",
    "set_bonus": "Under Pressure: Provides unlimited Oxygen, immunity to underwater Chill, and the ability to explore The Abyss region."
  },
  {
    "name": "Diving Boots",
    "archetype": "Classless",
    "slot": "Legs",
    "defense": 8,
    "resistance": 5.75,
    "piece_effect": "Diving Ballast: You cannot swim; instead, you sink and move as if on land with lower gravity. Dodging and sprinting cost 50% more stamina, and Buggies move 25% slower.",
    "set": "Diving Armor",
    "set_bonus": "Under Pressure: Provides unlimited Oxygen, immunity to underwater Chill, and the ability to explore The Abyss region."
  },
  {
    "name": "Fuzzy Hat",
    "archetype": "Classless",
    "slot": "Head",
    "defense": 6,
    "resistance": 5.5,
    "piece_effect": "Chill Reduction: Reduces Chill buildup by 50%.",
    "set": "Fuzzy Armor",
    "set_bonus": "Exertion: Killing creatures reduces Chill buildup by 10."
  },
  {
    "name": "Fuzzy Parka",
    "archetype": "Classless",
    "slot": "Body",
    "defense": 12,
    "resistance": 11.0,
    "piece_effect": "Chill Reduction: Reduces Chill buildup by 50%.",
    "set": "Fuzzy Armor",
    "set_bonus": "Exertion: Killing creatures reduces Chill buildup by 10."
  },
  {
    "name": "Fuzzy Mukluks",
    "archetype": "Classless",
    "slot": "Legs",
    "defense": 6,
    "resistance": 5.5,
    "piece_effect": "Chill Reduction: Reduces Chill buildup by 50%.",
    "set": "Fuzzy Armor",
    "set_bonus": "Exertion: Killing creatures reduces Chill buildup by 10."
  },
  {
    "name": "Clover Hood",
    "archetype": "Classless",
    "slot": "Head",
    "defense": 1.5,
    "resistance": 1.25,
    "piece_effect": "Lucky Break: Reduces the stamina used when dodging by 10%.",
    "set": "Clover Armor",
    "set_bonus": "Moist: Reduces thirst drain by 50%."
  },
  {
    "name": "Clover Poncho",
    "archetype": "Classless",
    "slot": "Body",
    "defense": 5,
    "resistance": 2.5,
    "piece_effect": "Lucky Break: Reduces the stamina used when dodging by 10%.",
    "set": "Clover Armor",
    "set_bonus": "Moist: Reduces thirst drain by 50%."
  },
  {
    "name": "Clover Shin Guards",
    "archetype": "Classless",
    "slot": "Legs",
    "defense": 1.5,
    "resistance": 1.25,
    "piece_effect": "Lucky Break: Reduces the stamina used when dodging by 10%.",
    "set": "Clover Armor",
    "set_bonus": "Moist: Reduces thirst drain by 50%."
  },
  {
    "name": "Tin Foil Hat",
    "archetype": "Classless",
    "slot": "Head",
    "defense": 7,
    "resistance": 3.25,
    "piece_effect": "Incognito: Removes all sources of heat gain. Heat is an invisible stat that causes O.R.C. Waves.",
    "set": null,
    "set_bonus": null
  },
  {
    "name": "Gas Mask",
    "archetype": "Classless",
    "slot": "Head",
    "defense": 4,
    "resistance": 6.5,
    "piece_effect": "Woozy Reduction: Reduces buildup of Woozy by 50%.",
    "set": null,
    "set_bonus": null
  },
  {
    "name": "Lucky Hat",
    "archetype": "Classless",
    "slot": "Head",
    "defense": 5,
    "resistance": 3.0,
    "piece_effect": "Playful Pinch: Increases critical hit chance by 4% against targets not wearing green.",
    "set": null,
    "set_bonus": null
  },
  {
    "name": "Firefly Head Lamp",
    "archetype": "Classless",
    "slot": "Head",
    "defense": 6,
    "resistance": 5.5,
    "piece_effect": null,
    "set": null,
    "set_bonus": null
  },
  {
    "name": "Gill Tube",
    "archetype": "Classless",
    "slot": "Head",
    "defense": 5,
    "resistance": 3.0,
    "piece_effect": "Junior Diver: Reduces Oxygen drain by 50%.",
    "set": null,
    "set_bonus": null
  },
  {
    "name": "Eyepatch",
    "archetype": "Classless",
    "slot": "Head",
    "defense": 3,
    "resistance": 4.0,
    "piece_effect": "Attack Damage: Attacks do more damage.",
    "set": null,
    "set_bonus": null
  },
  {
    "name": "Mitey Muffs",
    "archetype": "Classless",
    "slot": "Head",
    "defense": 3,
    "resistance": 4.0,
    "piece_effect": "Chill Reduction: Reduces Chill buildup by 50%.",
    "set": null,
    "set_bonus": null
  },
  {
    "name": "Fin Flops",
    "archetype": "Classless",
    "slot": "Legs",
    "defense": 5,
    "resistance": 3.0,
    "piece_effect": "Swim Speed: Increases swim speed by 30%.",
    "set": null,
    "set_bonus": null
  },
  {
    "name": "Aphid Slippers",
    "archetype": "Classless",
    "slot": "Legs",
    "defense": 2.5,
    "resistance": 2.75,
    "piece_effect": "The Quickness: Increases movement speed by 20%.",
    "set": null,
    "set_bonus": null
  }
];
