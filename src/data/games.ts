export interface Game {
  id: number;
  name: string;
  year: number;
  desc: string;
  tags: string[];
  platforms: string;
  link: string;
  store: string;
  /** Affiliate tracking link (Fanatical / GMG / Amazon). Falls back to store if empty. */
  affiliate?: string;
}

export const games: Game[] = [
  {
    id: 1,
    name: "Stardew Valley",
    year: 2016,
    desc: "Restore your grandfather's farm, befriend the townsfolk, and build the life you want in this beloved farming sim.",
    tags: ["Farming", "Life Sim", "Multiplayer"],
    platforms: "PC, Switch, PS, Xbox, Mobile",
    link: "https://www.stardewvalley.net/",
    store: "https://store.steampowered.com/app/413150/Stardew_Valley/",
    affiliate: "https://www.amazon.com/dp/B08F8KRRGL?tag=actiongames0b-20&linkCode=ll2&ref_=as_li_ss_tl"
  },
  {
    id: 2,
    name: "Animal Crossing: New Horizons",
    year: 2020,
    desc: "Create your dream island, decorate freely, and enjoy slow-paced life with animal villagers.",
    tags: ["Life Sim", "Decorating", "Social"],
    platforms: "Nintendo Switch",
    link: "https://www.animal-crossing.com/new-horizons/",
    store: "https://www.nintendo.com/us/store/products/animal-crossing-new-horizons-switch/",
    affiliate: "https://www.amazon.com/dp/B07SL6ZXBL?tag=actiongames0b-20&linkCode=ll2&ref_=as_li_ss_tl"
  },
  {
    id: 3,
    name: "Unpacking",
    year: 2021,
    desc: "A zen puzzle game about unpacking boxes and arranging personal belongings that quietly tells a life story.",
    tags: ["Puzzle", "Story", "Relaxing"],
    platforms: "PC, Switch, PS, Xbox, Mobile",
    link: "https://www.unpackinggame.com/",
    store: "https://store.steampowered.com/app/1135690/Unpacking/"
  },
  {
    id: 4,
    name: "Spiritfarer",
    year: 2020,
    desc: "Become a Spiritfarer and ferry the departed to the afterlife in this emotional management adventure.",
    tags: ["Management", "Story", "Emotional"],
    platforms: "PC, Switch, PS, Xbox",
    link: "https://thunderlotusgames.com/spiritfarer/",
    store: "https://store.steampowered.com/app/972660/Spiritfarer_Farewell_Edition/"
  },
  {
    id: 5,
    name: "Dorfromantik",
    year: 2022,
    desc: "Build peaceful landscapes tile by tile. A meditative strategy game with no pressure and endless calm.",
    tags: ["Puzzle", "Strategy", "Relaxing"],
    platforms: "PC, Switch",
    link: "https://toukana.com/dorfromantik/",
    store: "https://store.steampowered.com/app/1455840/Dorfromantik/"
  },
  {
    id: 6,
    name: "A Short Hike",
    year: 2019,
    desc: "Explore a charming national park, climb a mountain at your own pace, and discover secrets along the way.",
    tags: ["Exploration", "Adventure", "Relaxing"],
    platforms: "PC, Switch, PS, Xbox",
    link: "https://ashorthike.com/",
    store: "https://store.steampowered.com/app/1055540/A_Short_Hike/"
  },
  {
    id: 7,
    name: "PowerWash Simulator",
    year: 2022,
    desc: "The deeply satisfying ASMR experience of cleaning dirty surfaces until they sparkle. Pure zen.",
    tags: ["Simulation", "Relaxing", "ASMR"],
    platforms: "PC, Switch, PS, Xbox",
    link: "https://www.powerwashsim.com/",
    store: "https://store.steampowered.com/app/1290000/PowerWash_Simulator/"
  },
  {
    id: 8,
    name: "Fields of Mistria",
    year: 2024,
    desc: "A charming farming RPG with magic, romance, and a vibrant village to call home. Early Access favorite.",
    tags: ["Farming", "Life Sim", "RPG"],
    platforms: "PC",
    link: "https://www.fieldsofmistria.com/",
    store: "https://store.steampowered.com/app/1859240/Fields_of_Mistria/"
  },
  {
    id: 9,
    name: "Tiny Glade",
    year: 2024,
    desc: "Build beautiful dioramas and fairy-tale cottages with no goals, no timers—just pure creative freedom.",
    tags: ["Building", "Creative", "Relaxing"],
    platforms: "PC",
    link: "https://www.pounce-light.com/tiny-glade",
    store: "https://store.steampowered.com/app/2198150/Tiny_Glade/"
  },
  {
    id: 10,
    name: "Cozy Grove",
    year: 2021,
    desc: "Help restless spirits on a haunted camping island. Designed for short, daily sessions of gentle exploration.",
    tags: ["Life Sim", "Story", "Daily"],
    platforms: "PC, Switch, Mobile",
    link: "https://www.cozygrovegame.com/",
    store: "https://store.steampowered.com/app/1456160/Cozy_Grove/"
  },
  {
    id: 11,
    name: "Dinkum",
    year: 2022,
    desc: "Build a town from scratch in the Australian outback with friends. Farming, fishing, and community life.",
    tags: ["Farming", "Multiplayer", "Life Sim"],
    platforms: "PC",
    link: "https://www.dinkumgame.com/",
    store: "https://store.steampowered.com/app/1062520/Dinkum/"
  },
  {
    id: 12,
    name: "Hello Kitty Island Adventure",
    year: 2023,
    desc: "Explore a colorful island, complete quests, and befriend Sanrio characters in this cheerful life sim.",
    tags: ["Life Sim", "Collecting", "Family"],
    platforms: "Apple Arcade, Switch, PC",
    link: "https://www.hellokittyislandadventure.com/",
    store: "https://store.steampowered.com/app/2491300/Hello_Kitty_Island_Adventure/",
    affiliate: "https://www.amazon.com/dp/B0FJYHTC3X?tag=actiongames0b-20&linkCode=ll2&ref_=as_li_ss_tl"
  },
  {
    id: 13,
    name: "Coffee Talk",
    year: 2020,
    desc: "Serve coffee and listen to the stories of supernatural customers in a rainy Seattle café.",
    tags: ["Visual Novel", "Story", "Relaxing"],
    platforms: "PC, Switch, PS, Xbox",
    link: "https://www.togeproductions.com/CoffeeTalk/",
    store: "https://store.steampowered.com/app/914800/Coffee_Talk/",
    affiliate: "https://www.amazon.com/dp/B0GWN86136?tag=actiongames0b-20&linkCode=ll2&ref_=as_li_ss_tl"
  },
  {
    id: 14,
    name: "Slime Rancher 2",
    year: 2022,
    desc: "Explore a vibrant new island, raise colorful slimes, and build the ranch of your dreams.",
    tags: ["Exploration", "Farming", "Cute"],
    platforms: "PC, Xbox",
    link: "https://www.slimerancher.com/",
    store: "https://store.steampowered.com/app/1657630/Slime_Rancher_2/",
    affiliate: "https://www.amazon.com/dp/B0FLXV4SV3?tag=actiongames0b-20&linkCode=ll2&ref_=as_li_ss_tl"
  },
  {
    id: 15,
    name: "TOEM",
    year: 2021,
    desc: "A charming photographic adventure. Snap pictures, help townsfolk, and enjoy a hand-drawn world.",
    tags: ["Adventure", "Puzzle", "Relaxing"],
    platforms: "PC, Switch, PS, Xbox",
    link: "https://www.somethingweapp.com/toem",
    store: "https://store.steampowered.com/app/1309610/TOEM/",
    affiliate: "https://www.amazon.com/dp/B0HTCGGMGY?tag=actiongames0b-20&linkCode=ll2&ref_=as_li_ss_tl"
  },
  {
    id: 16,
    name: "Minecraft",
    year: 2011,
    desc: "Build, explore, and create in an infinite blocky world. A timeless sandbox that many players find deeply relaxing and creative.",
    tags: ["Sandbox", "Creative", "Exploration"],
    platforms: "PC, Switch, PS, Xbox, Mobile",
    link: "https://www.minecraft.net/",
    store: "https://www.minecraft.net/en-us/store",
    affiliate: "https://www.amazon.com/dp/B07D13QGXM?tag=actiongames0b-20&linkCode=ll2&ref_=as_li_ss_tl"
  }
];

export const allTags = [...new Set(games.flatMap(g => g.tags))].sort();