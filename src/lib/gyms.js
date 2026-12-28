// Gym leaders for each game, in the order a player meets them, with each leader's team at
// the first battle as National Dex ids and levels: [id, level], or [id, level, { types, label }]
// for a regional form or a Terastallized ace whose types differ from its album card.
// PokeAPI has no trainer data, so every game cites where its teams come from: the pret
// decompilations (the games' own data) where they exist, checked against Serebii, and Serebii
// checked against Pokémon Database for the rest. A gym that differs by version or by the
// player's starter is an array of its leaders, each with `only` (the version) or `note`.
// prettier-ignore
export const GYMS = {
  // https://github.com/pret/pokered/blob/master/data/trainers/parties.asm
  //   https://www.serebii.net/rb/gyms.shtml
  "red-blue": {
    gyms: [
      // Geodude, Onix
      { leader: "Brock", city: "Pewter City", type: "rock", badge: "Boulder Badge", team: [[74, 12], [95, 14]] },
      // Staryu, Starmie
      { leader: "Misty", city: "Cerulean City", type: "water", badge: "Cascade Badge", team: [[120, 18], [121, 21]] },
      // Voltorb, Pikachu, Raichu
      { leader: "Lt. Surge", city: "Vermilion City", type: "electric", badge: "Thunder Badge", team: [[100, 21], [25, 18], [26, 24]] },
      // Victreebel, Tangela, Vileplume
      { leader: "Erika", city: "Celadon City", type: "grass", badge: "Rainbow Badge", team: [[71, 29], [114, 24], [45, 29]] },
      // Koffing, Muk, Koffing, Weezing
      { leader: "Koga", city: "Fuchsia City", type: "poison", badge: "Soul Badge", team: [[109, 37], [89, 39], [109, 37], [110, 43]] },
      // Kadabra, Mr Mime, Venomoth, Alakazam
      { leader: "Sabrina", city: "Saffron City", type: "psychic", badge: "Marsh Badge", team: [[64, 38], [122, 37], [49, 38], [65, 43]] },
      // Growlithe, Ponyta, Rapidash, Arcanine
      { leader: "Blaine", city: "Cinnabar Island", type: "fire", badge: "Volcano Badge", team: [[58, 42], [77, 40], [78, 42], [59, 47]] },
      // Rhyhorn, Dugtrio, Nidoqueen, Nidoking, Rhydon
      { leader: "Giovanni", city: "Viridian City", type: "ground", badge: "Earth Badge", team: [[111, 45], [51, 42], [31, 44], [34, 45], [112, 50]] },
    ],
  },
  // https://github.com/pret/pokeyellow/blob/master/data/trainers/parties.asm
  //   https://www.serebii.net/yellow/gyms.shtml
  "yellow": {
    gyms: [
      // Geodude, Onix
      { leader: "Brock", city: "Pewter City", type: "rock", badge: "Boulder Badge", team: [[74, 10], [95, 12]] },
      // Staryu, Starmie
      { leader: "Misty", city: "Cerulean City", type: "water", badge: "Cascade Badge", team: [[120, 18], [121, 21]] },
      // Raichu
      { leader: "Lt. Surge", city: "Vermilion City", type: "electric", badge: "Thunder Badge", team: [[26, 28]] },
      // Tangela, Weepinbell, Gloom
      { leader: "Erika", city: "Celadon City", type: "grass", badge: "Rainbow Badge", team: [[114, 30], [70, 32], [44, 32]] },
      // Venonat, Venonat, Venonat, Venomoth
      { leader: "Koga", city: "Fuchsia City", type: "poison", badge: "Soul Badge", team: [[48, 44], [48, 46], [48, 48], [49, 50]] },
      // Abra, Kadabra, Alakazam
      { leader: "Sabrina", city: "Saffron City", type: "psychic", badge: "Marsh Badge", team: [[63, 50], [64, 50], [65, 50]] },
      // Ninetales, Rapidash, Arcanine
      { leader: "Blaine", city: "Cinnabar Island", type: "fire", badge: "Volcano Badge", team: [[38, 48], [78, 50], [59, 54]] },
      // Dugtrio, Persian, Nidoqueen, Nidoking, Rhydon
      { leader: "Giovanni", city: "Viridian City", type: "ground", badge: "Earth Badge", team: [[51, 50], [53, 53], [31, 53], [34, 55], [112, 55]] },
    ],
  },
  // https://github.com/pret/pokegold/blob/master/data/trainers/parties.asm
  //   https://www.serebii.net/gs/gyms.shtml
  //   (Serebii has Lt. Surge’s Electabuzz at 45; the game data has 46.)
  "gold-silver": {
    note: "Kanto’s gyms can be taken in any order; they’re listed by badge.",
    gyms: [
      // Pidgey, Pidgeotto
      { leader: "Falkner", city: "Violet City", type: "flying", badge: "Zephyr Badge", team: [[16, 7], [17, 9]] },
      // Metapod, Kakuna, Scyther
      { leader: "Bugsy", city: "Azalea Town", type: "bug", badge: "Hive Badge", team: [[11, 14], [14, 14], [123, 16]] },
      // Clefairy, Miltank
      { leader: "Whitney", city: "Goldenrod City", type: "normal", badge: "Plain Badge", team: [[35, 18], [241, 20]] },
      // Gastly, Haunter, Gengar, Haunter
      { leader: "Morty", city: "Ecruteak City", type: "ghost", badge: "Fog Badge", team: [[92, 21], [93, 21], [94, 25], [93, 23]] },
      // Primeape, Poliwrath
      { leader: "Chuck", city: "Cianwood City", type: "fighting", badge: "Storm Badge", team: [[57, 27], [62, 30]] },
      // Magnemite, Magnemite, Steelix
      { leader: "Jasmine", city: "Olivine City", type: "steel", badge: "Mineral Badge", team: [[81, 30], [81, 30], [208, 35]] },
      // Seel, Dewgong, Piloswine
      { leader: "Pryce", city: "Mahogany Town", type: "ice", badge: "Glacier Badge", team: [[86, 27], [87, 29], [221, 31]] },
      // Dragonair, Dragonair, Dragonair, Kingdra
      { leader: "Clair", city: "Blackthorn City", type: "dragon", badge: "Rising Badge", team: [[148, 37], [148, 37], [148, 37], [230, 40]] },
      // Graveler, Rhyhorn, Omastar, Onix, Kabutops
      { leader: "Brock", city: "Pewter City", type: "rock", badge: "Boulder Badge", team: [[75, 41], [111, 41], [139, 42], [95, 44], [141, 42]] },
      // Golduck, Quagsire, Lapras, Starmie
      { leader: "Misty", city: "Cerulean City", type: "water", badge: "Cascade Badge", team: [[55, 42], [195, 42], [131, 44], [121, 47]] },
      // Raichu, Electrode, Magneton, Electrode, Electabuzz
      { leader: "Lt. Surge", city: "Vermilion City", type: "electric", badge: "Thunder Badge", team: [[26, 44], [101, 40], [82, 40], [101, 40], [125, 46]] },
      // Tangela, Jumpluff, Victreebel, Bellossom
      { leader: "Erika", city: "Celadon City", type: "grass", badge: "Rainbow Badge", team: [[114, 42], [189, 41], [71, 46], [182, 46]] },
      // Crobat, Weezing, Weezing, Ariados, Venomoth
      { leader: "Janine", city: "Fuchsia City", type: "poison", badge: "Soul Badge", team: [[169, 36], [110, 36], [110, 36], [168, 33], [49, 39]] },
      // Espeon, Mr Mime, Alakazam
      { leader: "Sabrina", city: "Saffron City", type: "psychic", badge: "Marsh Badge", team: [[196, 46], [122, 46], [65, 48]] },
      // Magcargo, Magmar, Rapidash
      { leader: "Blaine", city: "Seafoam Islands", type: "fire", badge: "Volcano Badge", team: [[219, 45], [126, 45], [78, 50]] },
      // Pidgeot, Alakazam, Rhydon, Gyarados, Exeggutor, Arcanine
      { leader: "Blue", city: "Viridian City", type: null, badge: "Earth Badge", team: [[18, 56], [65, 54], [112, 56], [130, 58], [103, 58], [59, 58]] },
    ],
  },
  // https://github.com/pret/pokecrystal/blob/master/data/trainers/parties.asm
  //   https://www.serebii.net/crystal/gyms.shtml
  //   (Serebii has Lt. Surge’s Electabuzz at 45; the game data has 46.)
  "crystal": {
    note: "Kanto’s gyms can be taken in any order; they’re listed by badge.",
    gyms: [
      // Pidgey, Pidgeotto
      { leader: "Falkner", city: "Violet City", type: "flying", badge: "Zephyr Badge", team: [[16, 7], [17, 9]] },
      // Metapod, Kakuna, Scyther
      { leader: "Bugsy", city: "Azalea Town", type: "bug", badge: "Hive Badge", team: [[11, 14], [14, 14], [123, 16]] },
      // Clefairy, Miltank
      { leader: "Whitney", city: "Goldenrod City", type: "normal", badge: "Plain Badge", team: [[35, 18], [241, 20]] },
      // Gastly, Haunter, Gengar, Haunter
      { leader: "Morty", city: "Ecruteak City", type: "ghost", badge: "Fog Badge", team: [[92, 21], [93, 21], [94, 25], [93, 23]] },
      // Primeape, Poliwrath
      { leader: "Chuck", city: "Cianwood City", type: "fighting", badge: "Storm Badge", team: [[57, 27], [62, 30]] },
      // Magnemite, Magnemite, Steelix
      { leader: "Jasmine", city: "Olivine City", type: "steel", badge: "Mineral Badge", team: [[81, 30], [81, 30], [208, 35]] },
      // Seel, Dewgong, Piloswine
      { leader: "Pryce", city: "Mahogany Town", type: "ice", badge: "Glacier Badge", team: [[86, 27], [87, 29], [221, 31]] },
      // Dragonair, Dragonair, Dragonair, Kingdra
      { leader: "Clair", city: "Blackthorn City", type: "dragon", badge: "Rising Badge", team: [[148, 37], [148, 37], [148, 37], [230, 40]] },
      // Graveler, Rhyhorn, Omastar, Onix, Kabutops
      { leader: "Brock", city: "Pewter City", type: "rock", badge: "Boulder Badge", team: [[75, 41], [111, 41], [139, 42], [95, 44], [141, 42]] },
      // Golduck, Quagsire, Lapras, Starmie
      { leader: "Misty", city: "Cerulean City", type: "water", badge: "Cascade Badge", team: [[55, 42], [195, 42], [131, 44], [121, 47]] },
      // Raichu, Electrode, Magneton, Electrode, Electabuzz
      { leader: "Lt. Surge", city: "Vermilion City", type: "electric", badge: "Thunder Badge", team: [[26, 44], [101, 40], [82, 40], [101, 40], [125, 46]] },
      // Tangela, Jumpluff, Victreebel, Bellossom
      { leader: "Erika", city: "Celadon City", type: "grass", badge: "Rainbow Badge", team: [[114, 42], [189, 41], [71, 46], [182, 46]] },
      // Crobat, Weezing, Weezing, Ariados, Venomoth
      { leader: "Janine", city: "Fuchsia City", type: "poison", badge: "Soul Badge", team: [[169, 36], [110, 36], [110, 36], [168, 33], [49, 39]] },
      // Espeon, Mr Mime, Alakazam
      { leader: "Sabrina", city: "Saffron City", type: "psychic", badge: "Marsh Badge", team: [[196, 46], [122, 46], [65, 48]] },
      // Magcargo, Magmar, Rapidash
      { leader: "Blaine", city: "Seafoam Islands", type: "fire", badge: "Volcano Badge", team: [[219, 45], [126, 45], [78, 50]] },
      // Pidgeot, Alakazam, Rhydon, Gyarados, Exeggutor, Arcanine
      { leader: "Blue", city: "Viridian City", type: null, badge: "Earth Badge", team: [[18, 56], [65, 54], [112, 56], [130, 58], [103, 58], [59, 58]] },
    ],
  },
  // https://github.com/pret/pokeruby/blob/master/src/data/trainer_parties.h
  //   https://www.serebii.net/rubysapphire/gyms.shtml
  "ruby-sapphire": {
    gyms: [
      // Geodude, Nosepass
      { leader: "Roxanne", city: "Rustboro City", type: "rock", badge: "Stone Badge", team: [[74, 14], [299, 15]] },
      // Machop, Makuhita
      { leader: "Brawly", city: "Dewford Town", type: "fighting", badge: "Knuckle Badge", team: [[66, 17], [296, 18]] },
      // Magnemite, Voltorb, Magneton
      { leader: "Wattson", city: "Mauville City", type: "electric", badge: "Dynamo Badge", team: [[81, 22], [100, 20], [82, 23]] },
      // Slugma, Slugma, Torkoal
      { leader: "Flannery", city: "Lavaridge Town", type: "fire", badge: "Heat Badge", team: [[218, 26], [218, 26], [324, 28]] },
      // Slaking, Vigoroth, Slaking
      { leader: "Norman", city: "Petalburg City", type: "normal", badge: "Balance Badge", team: [[289, 28], [288, 30], [289, 31]] },
      // Swellow, Pelipper, Skarmory, Altaria
      { leader: "Winona", city: "Fortree City", type: "flying", badge: "Feather Badge", team: [[277, 31], [279, 30], [227, 32], [334, 33]] },
      // Lunatone, Solrock
      { leader: "Tate & Liza", city: "Mossdeep City", type: "psychic", badge: "Mind Badge", team: [[337, 42], [338, 42]] },
      // Luvdisc, Whiscash, Sealeo, Seaking, Milotic
      { leader: "Wallace", city: "Sootopolis City", type: "water", badge: "Rain Badge", team: [[370, 40], [340, 42], [364, 40], [119, 42], [350, 43]] },
    ],
  },
  // https://github.com/pret/pokeemerald/blob/master/src/data/trainer_parties.h
  //   https://www.serebii.net/emerald/gym.shtml
  "emerald": {
    gyms: [
      // Geodude, Geodude, Nosepass
      { leader: "Roxanne", city: "Rustboro City", type: "rock", badge: "Stone Badge", team: [[74, 12], [74, 12], [299, 15]] },
      // Machop, Meditite, Makuhita
      { leader: "Brawly", city: "Dewford Town", type: "fighting", badge: "Knuckle Badge", team: [[66, 16], [307, 16], [296, 19]] },
      // Voltorb, Electrike, Magneton, Manectric
      { leader: "Wattson", city: "Mauville City", type: "electric", badge: "Dynamo Badge", team: [[100, 20], [309, 20], [82, 22], [310, 24]] },
      // Numel, Slugma, Camerupt, Torkoal
      { leader: "Flannery", city: "Lavaridge Town", type: "fire", badge: "Heat Badge", team: [[322, 24], [218, 24], [323, 26], [324, 29]] },
      // Spinda, Vigoroth, Linoone, Slaking
      { leader: "Norman", city: "Petalburg City", type: "normal", badge: "Balance Badge", team: [[327, 27], [288, 27], [264, 29], [289, 31]] },
      // Swablu, Tropius, Pelipper, Skarmory, Altaria
      { leader: "Winona", city: "Fortree City", type: "flying", badge: "Feather Badge", team: [[333, 29], [357, 29], [279, 30], [227, 31], [334, 33]] },
      // Claydol, Xatu, Lunatone, Solrock
      { leader: "Tate & Liza", city: "Mossdeep City", type: "psychic", badge: "Mind Badge", team: [[344, 41], [178, 41], [337, 42], [338, 42]] },
      // Luvdisc, Whiscash, Sealeo, Crawdaunt, Kingdra
      { leader: "Juan", city: "Sootopolis City", type: "water", badge: "Rain Badge", team: [[370, 41], [340, 41], [364, 43], [342, 43], [230, 46]] },
    ],
  },
  // https://github.com/pret/pokefirered/blob/master/src/data/trainer_parties.h
  //   https://www.serebii.net/fireredleafgreen/gyms.shtml
  "firered-leafgreen": {
    gyms: [
      // Geodude, Onix
      { leader: "Brock", city: "Pewter City", type: "rock", badge: "Boulder Badge", team: [[74, 12], [95, 14]] },
      // Staryu, Starmie
      { leader: "Misty", city: "Cerulean City", type: "water", badge: "Cascade Badge", team: [[120, 18], [121, 21]] },
      // Voltorb, Pikachu, Raichu
      { leader: "Lt. Surge", city: "Vermilion City", type: "electric", badge: "Thunder Badge", team: [[100, 21], [25, 18], [26, 24]] },
      // Victreebel, Tangela, Vileplume
      { leader: "Erika", city: "Celadon City", type: "grass", badge: "Rainbow Badge", team: [[71, 29], [114, 24], [45, 29]] },
      // Koffing, Muk, Koffing, Weezing
      { leader: "Koga", city: "Fuchsia City", type: "poison", badge: "Soul Badge", team: [[109, 37], [89, 39], [109, 37], [110, 43]] },
      // Kadabra, Mr Mime, Venomoth, Alakazam
      { leader: "Sabrina", city: "Saffron City", type: "psychic", badge: "Marsh Badge", team: [[64, 38], [122, 37], [49, 38], [65, 43]] },
      // Growlithe, Ponyta, Rapidash, Arcanine
      { leader: "Blaine", city: "Cinnabar Island", type: "fire", badge: "Volcano Badge", team: [[58, 42], [77, 40], [78, 42], [59, 47]] },
      // Rhyhorn, Dugtrio, Nidoqueen, Nidoking, Rhyhorn
      { leader: "Giovanni", city: "Viridian City", type: "ground", badge: "Earth Badge", team: [[111, 45], [51, 42], [31, 44], [34, 45], [111, 50]] },
    ],
  },
  // https://github.com/pret/pokediamond/blob/master/files/poketool/trainer/trdata.json
  //   https://www.serebii.net/diamondpearl/gymleaders.shtml
  //   (Serebii has Volkner’s Octillery at 48; the game data has 47.)
  "diamond-pearl": {
    gyms: [
      // Geodude, Onix, Cranidos
      { leader: "Roark", city: "Oreburgh City", type: "rock", badge: "Coal Badge", team: [[74, 12], [95, 12], [408, 14]] },
      // Cherubi, Turtwig, Roserade
      { leader: "Gardenia", city: "Eterna City", type: "grass", badge: "Forest Badge", team: [[420, 19], [387, 19], [407, 22]] },
      // Meditite, Machoke, Lucario
      { leader: "Maylene", city: "Veilstone City", type: "fighting", badge: "Cobble Badge", team: [[307, 27], [67, 27], [448, 30]] },
      // Gyarados, Quagsire, Floatzel
      { leader: "Crasher Wake", city: "Pastoria City", type: "water", badge: "Fen Badge", team: [[130, 27], [195, 27], [419, 30]] },
      // Drifblim, Gengar, Mismagius
      { leader: "Fantina", city: "Hearthome City", type: "ghost", badge: "Relic Badge", team: [[426, 32], [94, 34], [429, 36]] },
      // Bronzor, Steelix, Bastiodon
      { leader: "Byron", city: "Canalave City", type: "steel", badge: "Mine Badge", team: [[436, 36], [208, 36], [411, 39]] },
      // Snover, Sneasel, Medicham, Abomasnow
      { leader: "Candice", city: "Snowpoint City", type: "ice", badge: "Icicle Badge", team: [[459, 38], [215, 38], [308, 40], [460, 42]] },
      // Raichu, Ambipom, Octillery, Luxray
      { leader: "Volkner", city: "Sunyshore City", type: "electric", badge: "Beacon Badge", team: [[26, 46], [424, 47], [224, 47], [405, 49]] },
    ],
  },
  // https://github.com/pret/pokeplatinum/tree/main/res/trainers/data
  //   https://www.serebii.net/platinum/gyms.shtml
  "platinum": {
    gyms: [
      // Geodude, Onix, Cranidos
      { leader: "Roark", city: "Oreburgh City", type: "rock", badge: "Coal Badge", team: [[74, 12], [95, 12], [408, 14]] },
      // Turtwig, Cherrim, Roserade
      { leader: "Gardenia", city: "Eterna City", type: "grass", badge: "Forest Badge", team: [[387, 20], [421, 20], [407, 22]] },
      // Duskull, Haunter, Mismagius
      { leader: "Fantina", city: "Hearthome City", type: "ghost", badge: "Relic Badge", team: [[355, 24], [93, 24], [429, 26]] },
      // Meditite, Machoke, Lucario
      { leader: "Maylene", city: "Veilstone City", type: "fighting", badge: "Cobble Badge", team: [[307, 28], [67, 29], [448, 32]] },
      // Gyarados, Quagsire, Floatzel
      { leader: "Crasher Wake", city: "Pastoria City", type: "water", badge: "Fen Badge", team: [[130, 33], [195, 34], [419, 37]] },
      // Magneton, Steelix, Bastiodon
      { leader: "Byron", city: "Canalave City", type: "steel", badge: "Mine Badge", team: [[82, 37], [208, 38], [411, 41]] },
      // Sneasel, Piloswine, Abomasnow, Froslass
      { leader: "Candice", city: "Snowpoint City", type: "ice", badge: "Icicle Badge", team: [[215, 40], [221, 40], [460, 42], [478, 44]] },
      // Jolteon, Raichu, Luxray, Electivire
      { leader: "Volkner", city: "Sunyshore City", type: "electric", badge: "Beacon Badge", team: [[135, 46], [26, 46], [405, 48], [466, 50]] },
    ],
  },
  // https://github.com/pret/pokeheartgold/blob/master/files/poketool/trainer/trainers.json
  //   https://www.serebii.net/heartgoldsoulsilver/gym.shtml
  //   https://pokemondb.net/heartgold-soulsilver/gymleaders-elitefour
  //   (Pokémon and levels checked against the game data; listed in the guides’ order.)
  "heartgold-soulsilver": {
    note: "Kanto’s gyms can be taken in any order; they’re listed by badge.",
    gyms: [
      // Pidgey, Pidgeotto
      { leader: "Falkner", city: "Violet City", type: "flying", badge: "Zephyr Badge", team: [[16, 9], [17, 13]] },
      // Metapod, Kakuna, Scyther
      { leader: "Bugsy", city: "Azalea Town", type: "bug", badge: "Hive Badge", team: [[11, 15], [14, 15], [123, 17]] },
      // Clefairy, Miltank
      { leader: "Whitney", city: "Goldenrod City", type: "normal", badge: "Plain Badge", team: [[35, 17], [241, 19]] },
      // Gastly, Haunter, Haunter, Gengar
      { leader: "Morty", city: "Ecruteak City", type: "ghost", badge: "Fog Badge", team: [[92, 21], [93, 21], [93, 23], [94, 25]] },
      // Primeape, Poliwrath
      { leader: "Chuck", city: "Cianwood City", type: "fighting", badge: "Storm Badge", team: [[57, 29], [62, 31]] },
      // Magnemite, Magnemite, Steelix
      { leader: "Jasmine", city: "Olivine City", type: "steel", badge: "Mineral Badge", team: [[81, 30], [81, 30], [208, 35]] },
      // Seel, Dewgong, Piloswine
      { leader: "Pryce", city: "Mahogany Town", type: "ice", badge: "Glacier Badge", team: [[86, 30], [87, 32], [221, 34]] },
      // Dragonair, Dragonair, Gyarados, Kingdra
      { leader: "Clair", city: "Blackthorn City", type: "dragon", badge: "Rising Badge", team: [[148, 38], [148, 38], [130, 38], [230, 41]] },
      // Graveler, Rhyhorn, Omastar, Onix, Kabutops
      { leader: "Brock", city: "Pewter City", type: "rock", badge: "Boulder Badge", team: [[75, 51], [111, 51], [139, 53], [95, 54], [141, 52]] },
      // Golduck, Quagsire, Lapras, Starmie
      { leader: "Misty", city: "Cerulean City", type: "water", badge: "Cascade Badge", team: [[55, 49], [195, 49], [131, 52], [121, 54]] },
      // Raichu, Electrode, Electrode, Magneton, Electabuzz
      { leader: "Lt. Surge", city: "Vermilion City", type: "electric", badge: "Thunder Badge", team: [[26, 51], [101, 47], [101, 47], [82, 47], [125, 53]] },
      // Jumpluff, Tangela, Victreebel, Bellossom
      { leader: "Erika", city: "Celadon City", type: "grass", badge: "Rainbow Badge", team: [[189, 51], [114, 52], [71, 56], [182, 56]] },
      // Crobat, Weezing, Ariados, Ariados, Venomoth
      { leader: "Janine", city: "Fuchsia City", type: "poison", badge: "Soul Badge", team: [[169, 47], [110, 44], [168, 47], [168, 47], [49, 50]] },
      // Espeon, Mr Mime, Alakazam
      { leader: "Sabrina", city: "Saffron City", type: "psychic", badge: "Marsh Badge", team: [[196, 53], [122, 53], [65, 55]] },
      // Magmar, Magcargo, Rapidash
      { leader: "Blaine", city: "Seafoam Islands", type: "fire", badge: "Volcano Badge", team: [[126, 54], [219, 54], [78, 59]] },
      // Exeggutor, Machamp, Arcanine, Rhydon, Gyarados, Pidgeot
      { leader: "Blue", city: "Viridian City", type: null, badge: "Earth Badge", team: [[103, 55], [68, 56], [59, 58], [112, 58], [130, 52], [18, 60]] },
    ],
  },
  // https://www.serebii.net/blackwhite/gyms.shtml
  //   https://pokemondb.net/black-white/gymleaders-elitefour
  //   https://www.thonky.com/pokemon-black-white/getting-freeze-badge-icirrus-gym (Freeze Badge)
  "black-white": {
    gyms: [
      [
        // Lillipup, Pansage
        { leader: "Cilan", city: "Striaton City", type: "grass", badge: "Trio Badge", note: "If you chose Oshawott", team: [[506, 12], [511, 14]] },
        // Lillipup, Pansear
        { leader: "Chili", city: "Striaton City", type: "fire", badge: "Trio Badge", note: "If you chose Snivy", team: [[506, 12], [513, 14]] },
        // Lillipup, Panpour
        { leader: "Cress", city: "Striaton City", type: "water", badge: "Trio Badge", note: "If you chose Tepig", team: [[506, 12], [515, 14]] },
      ],
      // Herdier, Watchog
      { leader: "Lenora", city: "Nacrene City", type: "normal", badge: "Basic Badge", team: [[507, 18], [505, 20]] },
      // Whirlipede, Dwebble, Leavanny
      { leader: "Burgh", city: "Castelia City", type: "bug", badge: "Insect Badge", team: [[544, 21], [557, 21], [542, 23]] },
      // Emolga, Emolga, Zebstrika
      { leader: "Elesa", city: "Nimbasa City", type: "electric", badge: "Bolt Badge", team: [[587, 25], [587, 25], [523, 27]] },
      // Krokorok, Palpitoad, Excadrill
      { leader: "Clay", city: "Driftveil City", type: "ground", badge: "Quake Badge", team: [[552, 29], [536, 29], [530, 31]] },
      // Swoobat, Unfezant, Swanna
      { leader: "Skyla", city: "Mistralton City", type: "flying", badge: "Jet Badge", team: [[528, 33], [521, 33], [581, 35]] },
      // Vanillish, Cryogonal, Beartic
      { leader: "Brycen", city: "Icirrus City", type: "ice", badge: "Freeze Badge", team: [[583, 37], [615, 37], [614, 39]] },
      // Fraxure, Druddigon, Haxorus
      { leader: "Drayden or Iris", city: "Opelucid City", type: "dragon", badge: "Legend Badge", note: "Drayden in Black, Iris in White, with the same team", team: [[611, 41], [621, 41], [612, 43]] },
    ],
  },
  // https://www.serebii.net/black2white2/gyms.shtml
  //   https://pokemondb.net/black-white-2/gymleaders-elitefour
  "black-2-white-2": {
    gyms: [
      // Patrat, Lillipup
      { leader: "Cheren", city: "Aspertia City", type: "normal", badge: "Basic Badge", team: [[504, 11], [506, 13]] },
      // Koffing, Whirlipede
      { leader: "Roxie", city: "Virbank City", type: "poison", badge: "Toxic Badge", team: [[109, 16], [544, 18]] },
      // Swadloon, Dwebble, Leavanny
      { leader: "Burgh", city: "Castelia City", type: "bug", badge: "Insect Badge", team: [[541, 22], [557, 22], [542, 24]] },
      // Emolga, Flaaffy, Zebstrika
      { leader: "Elesa", city: "Nimbasa City", type: "electric", badge: "Bolt Badge", team: [[587, 28], [180, 28], [523, 30]] },
      // Krokorok, Sandslash, Excadrill
      { leader: "Clay", city: "Driftveil City", type: "ground", badge: "Quake Badge", team: [[552, 31], [28, 31], [530, 33]] },
      // Swoobat, Skarmory, Swanna
      { leader: "Skyla", city: "Mistralton City", type: "flying", badge: "Jet Badge", team: [[528, 37], [227, 37], [581, 39]] },
      // Druddigon, Flygon, Haxorus
      { leader: "Drayden", city: "Opelucid City", type: "dragon", badge: "Legend Badge", team: [[621, 46], [330, 46], [612, 48]] },
      // Carracosta, Wailord, Jellicent
      { leader: "Marlon", city: "Humilau City", type: "water", badge: "Wave Badge", team: [[565, 49], [321, 49], [593, 51]] },
    ],
  },
  // https://www.serebii.net/xy/gyms.shtml
  //   https://pokemondb.net/x-y/gymleaders-elitefour
  "x-y": {
    gyms: [
      // Surskit, Vivillon
      { leader: "Viola", city: "Santalune City", type: "bug", badge: "Bug Badge", team: [[283, 10], [666, 12]] },
      // Amaura, Tyrunt
      { leader: "Grant", city: "Cyllage City", type: "rock", badge: "Cliff Badge", team: [[698, 25], [696, 25]] },
      // Mienfoo, Machoke, Hawlucha
      { leader: "Korrina", city: "Shalour City", type: "fighting", badge: "Rumble Badge", team: [[619, 29], [67, 28], [701, 32]] },
      // Jumpluff, Weepinbell, Gogoat
      { leader: "Ramos", city: "Coumarine City", type: "grass", badge: "Plant Badge", team: [[189, 30], [70, 31], [673, 34]] },
      // Emolga, Magneton, Heliolisk
      { leader: "Clemont", city: "Lumiose City", type: "electric", badge: "Voltage Badge", team: [[587, 35], [82, 35], [695, 37]] },
      // Mawile, Mr Mime, Sylveon
      { leader: "Valerie", city: "Laverre City", type: "fairy", badge: "Fairy Badge", team: [[303, 38], [122, 39], [700, 42]] },
      // Sigilyph, Slowking, Meowstic
      { leader: "Olympia", city: "Anistar City", type: "psychic", badge: "Psychic Badge", team: [[561, 44], [199, 45], [678, 48]] },
      // Abomasnow, Cryogonal, Avalugg
      { leader: "Wulfric", city: "Snowbelle City", type: "ice", badge: "Iceberg Badge", team: [[460, 56], [615, 55], [713, 59]] },
    ],
  },
  // https://www.serebii.net/omegarubyalphasapphire/gyms.shtml
  //   https://pokemondb.net/omega-ruby-alpha-sapphire/gymleaders-elitefour
  "omega-ruby-alpha-sapphire": {
    gyms: [
      // Geodude, Nosepass
      { leader: "Roxanne", city: "Rustboro City", type: "rock", badge: "Stone Badge", team: [[74, 12], [299, 14]] },
      // Machop, Makuhita
      { leader: "Brawly", city: "Dewford Town", type: "fighting", badge: "Knuckle Badge", team: [[66, 14], [296, 16]] },
      // Magnemite, Voltorb, Magneton
      { leader: "Wattson", city: "Mauville City", type: "electric", badge: "Dynamo Badge", team: [[81, 19], [100, 19], [82, 21]] },
      // Slugma, Numel, Torkoal
      { leader: "Flannery", city: "Lavaridge Town", type: "fire", badge: "Heat Badge", team: [[218, 26], [322, 26], [324, 28]] },
      // Slaking, Vigoroth, Slaking
      { leader: "Norman", city: "Petalburg City", type: "normal", badge: "Balance Badge", team: [[289, 28], [288, 28], [289, 30]] },
      // Swellow, Pelipper, Skarmory, Altaria
      { leader: "Winona", city: "Fortree City", type: "flying", badge: "Feather Badge", team: [[277, 33], [279, 33], [227, 33], [334, 35]] },
      // Lunatone, Solrock
      { leader: "Tate & Liza", city: "Mossdeep City", type: "psychic", badge: "Mind Badge", team: [[337, 45], [338, 45]] },
      // Luvdisc, Whiscash, Sealeo, Seaking, Milotic
      { leader: "Wallace", city: "Sootopolis City", type: "water", badge: "Rain Badge", team: [[370, 44], [340, 44], [364, 44], [119, 44], [350, 46]] },
    ],
  },
  // https://www.serebii.net/letsgopikachueevee/gyms.shtml
  //   https://pokemondb.net/lets-go-pikachu-eevee/gymleaders-elitefour
  "lets-go-pikachu-lets-go-eevee": {
    gyms: [
      // Geodude, Onix
      { leader: "Brock", city: "Pewter City", type: "rock", badge: "Boulder Badge", team: [[74, 11], [95, 12]] },
      // Psyduck, Starmie
      { leader: "Misty", city: "Cerulean City", type: "water", badge: "Cascade Badge", team: [[54, 18], [121, 19]] },
      // Voltorb, Magnemite, Raichu
      { leader: "Lt. Surge", city: "Vermilion City", type: "electric", badge: "Thunder Badge", team: [[100, 25], [81, 25], [26, 26]] },
      // Tangela, Weepinbell, Vileplume
      { leader: "Erika", city: "Celadon City", type: "grass", badge: "Rainbow Badge", team: [[114, 33], [70, 33], [45, 34]] },
      // Weezing, Muk, Golbat, Venomoth
      { leader: "Koga", city: "Fuchsia City", type: "poison", badge: "Soul Badge", team: [[110, 43], [89, 43], [42, 43], [49, 44]] },
      // Mr Mime, Slowbro, Jynx, Alakazam
      { leader: "Sabrina", city: "Saffron City", type: "psychic", badge: "Marsh Badge", team: [[122, 43], [80, 43], [124, 43], [65, 44]] },
      // Magmar, Rapidash, Ninetales, Arcanine
      { leader: "Blaine", city: "Cinnabar Island", type: "fire", badge: "Volcano Badge", team: [[126, 47], [78, 47], [38, 47], [59, 48]] },
      // Dugtrio, Nidoqueen, Nidoking, Rhydon
      { leader: "Giovanni", city: "Viridian City", type: "ground", badge: "Earth Badge", team: [[51, 49], [31, 49], [34, 49], [112, 50]] },
    ],
  },
  // https://www.serebii.net/swordshield/gyms.shtml
  //   https://pokemondb.net/sword-shield/gymleaders
  "sword-shield": {
    gyms: [
      // Gossifleur, Eldegoss
      { leader: "Milo", city: "Turffield", type: "grass", badge: "Grass Badge", team: [[829, 19], [830, 20]] },
      // Goldeen, Arrokuda, Drednaw
      { leader: "Nessa", city: "Hulbury", type: "water", badge: "Water Badge", team: [[118, 22], [846, 23], [834, 24]] },
      // Ninetales, Arcanine, Centiskorch
      { leader: "Kabu", city: "Motostoke", type: "fire", badge: "Fire Badge", team: [[38, 25], [59, 25], [851, 27]] },
      [
        // Hitmontop, Pangoro, Sirfetchd, Machamp
        { leader: "Bea", city: "Stow-on-Side", type: "fighting", badge: "Fighting Badge", only: "Sword", team: [[237, 34], [675, 34], [865, 35], [68, 36]] },
        // Yamask, Mimikyu, Cursola, Gengar
        { leader: "Allister", city: "Stow-on-Side", type: "ghost", badge: "Ghost Badge", only: "Shield", team: [[562, 34, { types: ["ghost", "ground"], label: "Galarian: Ghost and Ground" }], [778, 34], [864, 35], [94, 36]] },
      ],
      // Weezing, Mawile, Togekiss, Alcremie
      { leader: "Opal", city: "Ballonlea", type: "fairy", badge: "Fairy Badge", team: [[110, 36, { types: ["poison", "fairy"], label: "Galarian: Poison and Fairy" }], [303, 36], [468, 37], [869, 38]] },
      [
        // Barbaracle, Shuckle, Stonjourner, Coalossal
        { leader: "Gordie", city: "Circhester", type: "rock", badge: "Rock Badge", only: "Sword", team: [[689, 40], [213, 40], [874, 41], [839, 42]] },
        // Frosmoth, Darmanitan, Eiscue, Lapras
        { leader: "Melony", city: "Circhester", type: "ice", badge: "Ice Badge", only: "Shield", team: [[873, 40], [555, 40, { types: ["ice"], label: "Galarian: Ice" }], [875, 41], [131, 42]] },
      ],
      // Scrafty, Malamar, Skuntank, Obstagoon
      { leader: "Piers", city: "Spikemuth", type: "dark", badge: "Dark Badge", team: [[560, 44], [687, 45], [435, 45], [862, 46]] },
      // Gigalith, Flygon, Sandaconda, Duraludon
      { leader: "Raihan", city: "Hammerlocke", type: "dragon", badge: "Dragon Badge", team: [[526, 46], [330, 47], [844, 46], [884, 48]] },
    ],
  },
  // https://www.serebii.net/brilliantdiamondshiningpearl/gyms.shtml
  //   https://pokemondb.net/brilliant-diamond-shining-pearl/gymleaders-elitefour
  "brilliant-diamond-shining-pearl": {
    gyms: [
      // Geodude, Onix, Cranidos
      { leader: "Roark", city: "Oreburgh City", type: "rock", badge: "Coal Badge", team: [[74, 12], [95, 12], [408, 14]] },
      // Cherubi, Turtwig, Roserade
      { leader: "Gardenia", city: "Eterna City", type: "grass", badge: "Forest Badge", team: [[420, 19], [387, 19], [407, 22]] },
      // Meditite, Machoke, Lucario
      { leader: "Maylene", city: "Veilstone City", type: "fighting", badge: "Cobble Badge", team: [[307, 27], [67, 27], [448, 30]] },
      // Gyarados, Quagsire, Floatzel
      { leader: "Crasher Wake", city: "Pastoria City", type: "water", badge: "Fen Badge", team: [[130, 27], [195, 27], [419, 30]] },
      // Drifblim, Gengar, Mismagius
      { leader: "Fantina", city: "Hearthome City", type: "ghost", badge: "Relic Badge", team: [[426, 32], [94, 34], [429, 36]] },
      // Bronzor, Steelix, Bastiodon
      { leader: "Byron", city: "Canalave City", type: "steel", badge: "Mine Badge", team: [[436, 36], [208, 36], [411, 39]] },
      // Snover, Sneasel, Medicham, Abomasnow
      { leader: "Candice", city: "Snowpoint City", type: "ice", badge: "Icicle Badge", team: [[459, 38], [215, 38], [308, 40], [460, 42]] },
      // Raichu, Ambipom, Octillery, Luxray
      { leader: "Volkner", city: "Sunyshore City", type: "electric", badge: "Beacon Badge", team: [[26, 46], [424, 47], [224, 47], [405, 49]] },
    ],
  },
  // https://www.serebii.net/scarletviolet/gyms.shtml
  //   https://pokemondb.net/scarlet-violet/gymleaders-elitefour
  //   (Tera Types from Serebii. Paldea’s badges have no names.)
  "scarlet-violet": {
    note: "Paldea’s gyms can be taken in any order; they’re listed by the leaders’ levels.",
    gyms: [
      // Nymble, Tarountula, Teddiursa
      { leader: "Katy", city: "Cortondo", type: "bug", badge: null, team: [[919, 14], [917, 14], [216, 15, { types: ["bug"], label: "Tera Bug" }]] },
      // Petilil, Smoliv, Sudowoodo
      { leader: "Brassius", city: "Artazon", type: "grass", badge: null, team: [[548, 16], [928, 16], [185, 17, { types: ["grass"], label: "Tera Grass" }]] },
      // Wattrel, Bellibolt, Luxio, Mismagius
      { leader: "Iono", city: "Levincia", type: "electric", badge: null, team: [[940, 23], [939, 23], [404, 23], [429, 24, { types: ["electric"], label: "Tera Electric" }]] },
      // Veluza, Wugtrio, Crabominable
      { leader: "Kofu", city: "Cascarrafa", type: "water", badge: null, team: [[976, 29], [961, 29], [740, 30, { types: ["water"], label: "Tera Water" }]] },
      // Komala, Dudunsparce, Staraptor
      { leader: "Larry", city: "Medali", type: "normal", badge: null, team: [[775, 35], [982, 35], [398, 36, { types: ["normal"], label: "Tera Normal" }]] },
      // Banette, Mimikyu, Houndstone, Toxtricity
      { leader: "Ryme", city: "Montenevera", type: "ghost", badge: null, team: [[354, 41], [778, 41], [972, 41], [849, 42, { types: ["ghost"], label: "Tera Ghost" }]] },
      // Farigiraf, Gardevoir, Espathra, Florges
      { leader: "Tulip", city: "Alfornada", type: "psychic", badge: null, team: [[981, 44], [282, 44], [956, 44], [671, 45, { types: ["psychic"], label: "Tera Psychic" }]] },
      // Frosmoth, Beartic, Cetitan, Altaria
      { leader: "Grusha", city: "Glaseado Mountain", type: "ice", badge: null, team: [[873, 47], [614, 47], [975, 47], [334, 48, { types: ["ice"], label: "Tera Ice" }]] },
    ],
  },
};

// Games without gyms say why instead.
export const NO_GYMS = {
  "sun-moon": "Sun & Moon has island trials instead of gyms.",
  "ultra-sun-ultra-moon":
    "Ultra Sun & Ultra Moon has island trials instead of gyms.",
  "legends-arceus": "Legends: Arceus has no gyms.",
};
