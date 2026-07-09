type Heroes =
  | 'Shion'
  | 'Ana'
  | 'Anran'
  | 'Ashe'
  | 'Baptiste'
  | 'Bastion'
  | 'Brigitte'
  | 'Cassidy'
  | 'D.Va'
  | 'Domina'
  | 'Doomfist'
  | 'Echo'
  | 'Emre'
  | 'Freja'
  | 'Genji'
  | 'Hanzo'
  | 'Hazard'
  | 'Illari'
  | 'Jetpack Cat'
  | 'Junker Queen'
  | 'Junkrat'
  | 'Juno'
  | 'Kiriko'
  | 'Lifeweaver'
  | 'Lucio'
  | 'Mauga'
  | 'Mei'
  | 'Mercy'
  | 'Mizuki'
  | 'Moira'
  | 'Orisa'
  | 'Pharah'
  | 'Ramattra'
  | 'Reaper'
  | 'Reinhardt'
  | 'Roadhog'
  | 'Sierra'
  | 'Sigma'
  | 'Sojourn'
  | 'Soldier 76'
  | 'Sombra'
  | 'Symmetra'
  | 'Torbjorn'
  | 'Tracer'
  | 'Vendetta'
  | 'Venture'
  | 'Widowmaker'
  | 'Winston'
  | 'Wrecking Ball'
  | 'Wuyang'
  | 'Zarya'
  | 'Zenyatta';

type HeroStrength = 1 | 3 | 5 | 7;

type HeroCounterPicks = Partial<Record<Heroes, HeroStrength>>;

type Counterpicks = {
  tank: HeroCounterPicks;
  dps: HeroCounterPicks;
  support: HeroCounterPicks;
};

type Hero = {
  name: Heroes;
  counterpicks: Counterpicks;
  synergies: Heroes[];
  comps: {
    dive: HeroStrength;
    brawl: HeroStrength;
    poke: HeroStrength;
    rush: HeroStrength;
  };
};

export const tankHeroes: Hero[] = [
  {
    name: 'D.Va',
    counterpicks: {
      tank: {
        Zarya: 7,
        Roadhog: 7,
        Sigma: 5,
        Domina: 7,
      },
      dps: {
        Sombra: 7,
        Junkrat: 7,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Domina',
    counterpicks: {
      tank: {},
      dps: {
        Vendetta: 7,
        Genji: 5,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Doomfist',
    counterpicks: {
      tank: {
        Orisa: 7,
        Roadhog: 5,
      },
      dps: {
        Reaper: 7,
        Pharah: 7,
        Echo: 7,
        Genji: 7,
        Cassidy: 5,
      },
      support: {
        Brigitte: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Hazard',
    counterpicks: {
      tank: {
        Reinhardt: 7,
        Orisa: 7,
      },
      dps: { Pharah: 7, Sombra: 7, Echo: 7, Ashe: 7 },
      support: {
        Brigitte: 7,
        Lifeweaver: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Junker Queen',
    counterpicks: {
      tank: {
        Orisa: 7,
      },
      dps: {
        Bastion: 7,
        Hanzo: 7,
        Mei: 7,
      },
      support: {
        Zenyatta: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Mauga',
    counterpicks: {
      tank: { Sigma: 7, Roadhog: 7 },
      dps: {},
      support: {
        Kiriko: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Orisa',
    counterpicks: {
      tank: {
        Zarya: 7,
        Winston: 7,
      },
      dps: {
        Junkrat: 7,
        Reaper: 7,
      },
      support: {
        Zenyatta: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Ramattra',
    counterpicks: {
      tank: {},
      dps: {},
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Reinhardt',
    counterpicks: {
      tank: { Roadhog: 7, 'Wrecking Ball': 7 },
      dps: {
        Bastion: 7,
        Symmetra: 7,
        Junkrat: 7,
      },
      support: {
        Ana: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Roadhog',
    counterpicks: {
      tank: { Zarya: 7 },
      dps: { Widowmaker: 7, Reaper: 7 },
      support: { Ana: 7 },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Sigma',
    counterpicks: {
      tank: {
        Orisa: 7,
        Reinhardt: 7,
      },
      dps: {
        Symmetra: 7,
        Anran: 7,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Winston',
    counterpicks: {
      tank: { Roadhog: 7, Mauga: 7 },
      dps: { Reaper: 7, Junkrat: 7 },
      support: { Ana: 7, Moira: 7, Mizuki: 5 },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Wrecking Ball',
    counterpicks: {
      tank: { Roadhog: 7, Mauga: 7 },
      dps: { Sombra: 7, Reaper: 7, Bastion: 7, Tracer: 7 },
      support: { Mizuki: 7 },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Zarya',
    counterpicks: {
      tank: {},
      dps: { Pharah: 7, Sombra: 7, Bastion: 7 },
      support: { Zenyatta: 7 },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
];
export const dpsHeroes: Hero[] = [
  {
    name: 'Anran',
    counterpicks: {
      tank: {
        Zarya: 5,
        Domina: 7,
        Orisa: 7,
      },
      dps: {
        Pharah: 7,
        Echo: 7,
        Mei: 5,
      },
      support: {
        Brigitte: 5,
        Moira: 7,
        Kiriko: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Ashe',
    counterpicks: {
      tank: {
        Reinhardt: 7,
      },
      dps: {
        Widowmaker: 7,
        Hanzo: 5,
        Tracer: 7,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Bastion',
    counterpicks: {
      tank: {
        Roadhog: 7,
        Sigma: 7,
      },
      dps: {
        Junkrat: 7,
        Reaper: 7,
      },
      support: {
        Ana: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Cassidy',
    counterpicks: {
      tank: {
        Winston: 7,
        Sigma: 7,
      },
      dps: {
        Widowmaker: 7,
        Tracer: 7,
      },
      support: {
        Baptiste: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Echo',
    counterpicks: {
      tank: {},
      dps: {
        Widowmaker: 7,
        Sojourn: 7,
        Hanzo: 7,
        Sombra: 7,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Emre',
    counterpicks: {
      tank: { Winston: 7 },
      dps: { Widowmaker: 7 },
      support: { Moira: 5 },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Freja',
    counterpicks: {
      tank: {},
      dps: {
        Widowmaker: 7,
        Sojourn: 7,
        Hanzo: 7,
        Sombra: 7,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Genji',
    counterpicks: {
      tank: {
        Zarya: 5,
        Domina: 7,
      },
      dps: {
        Pharah: 7,
        Symmetra: 7,
        Mei: 5,
        Reaper: 7,
      },
      support: {
        Ana: 7,
        Brigitte: 7,
        Moira: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Hanzo',
    counterpicks: {
      tank: {
        Winston: 7,
        'D.Va': 7,
      },
      dps: {
        Widowmaker: 7,
        Genji: 7,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Junkrat',
    counterpicks: {
      tank: {},
      dps: {
        Pharah: 7,
        Echo: 7,
        Widowmaker: 7,
      },
      support: {
        Kiriko: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Mei',
    counterpicks: {
      tank: {},
      dps: {
        Pharah: 7,
        Sombra: 7,
        Widowmaker: 7,
        'Soldier 76': 7,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Pharah',
    counterpicks: {
      tank: {},
      dps: { 'Soldier 76': 7, Widowmaker: 7, Hanzo: 7, Sojourn: 7 },
      support: { Ana: 7, 'Jetpack Cat': 5 },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Reaper',
    counterpicks: {
      tank: {
        'D.Va': 5,
        Roadhog: 5,
        Sigma: 5,
      },
      dps: {
        Widowmaker: 7,
        Echo: 7,
        Pharah: 7,
      },
      support: {
        Zenyatta: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Shion',
    counterpicks: {
      tank: {
        Zarya: 5,
        Domina: 7,
      },
      dps: {
        Pharah: 7,
        Echo: 7,
        Mei: 5,
      },
      support: {
        Brigitte: 7,
        Moira: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Sierra',
    counterpicks: {
      tank: {
        Winston: 7,
      },
      dps: {
        Genji: 7,
        Widowmaker: 7,
      },
      support: {
        Moira: 5,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Sojourn',
    counterpicks: {
      tank: { Winston: 7, Zarya: 7 },
      dps: { Widowmaker: 7 },
      support: { Lucio: 7 },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Soldier 76',
    counterpicks: {
      tank: { Roadhog: 7, Sigma: 7, Winston: 7 },
      dps: {
        Genji: 7,
        Reaper: 5,
      },
      support: {
        Moira: 5,
        Brigitte: 5,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Sombra',
    counterpicks: {
      tank: {},
      dps: { Tracer: 7, Hanzo: 7, Junkrat: 7, Widowmaker: 7 },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Symmetra',
    counterpicks: {
      tank: {
        'D.Va': 3,
        Winston: 3,
        'Junker Queen': 7,
      },
      dps: {
        Pharah: 7,
        Echo: 7,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Torbjorn',
    counterpicks: {
      tank: {},
      dps: {
        Pharah: 7,
        Widowmaker: 7,
        Echo: 7,
      },
      support: {
        Ana: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Tracer',
    counterpicks: {
      tank: {
        Winston: 7,
      },
      dps: { Torbjorn: 7, Widowmaker: 7, Pharah: 7, Echo: 7 },
      support: {
        Moira: 7,
        Tracer: 7,
        Mizuki: 7,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Vendetta',
    counterpicks: {
      tank: {},
      dps: {},
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Venture',
    counterpicks: {
      tank: {},
      dps: { Sombra: 7 },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Widowmaker',
    counterpicks: {
      tank: { Winston: 7, 'Wrecking Ball': 7, Reinhardt: 7 },
      dps: { Sojourn: 7 },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
];
export const supportHeroes: Hero[] = [
  {
    name: 'Ana',
    counterpicks: {
      tank: {
        'D.Va': 5,
        'Wrecking Ball': 5,
        'Junker Queen': 3,
      },
      dps: {
        Widowmaker: 5,
        Tracer: 7,
      },
      support: {
        Kiriko: 5,
      },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Baptiste',
    counterpicks: {
      tank: {
        'D.Va': 7,
        Roadhog: 7,
      },
      dps: {
        Hanzo: 7,
        Genji: 7,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Brigitte',
    counterpicks: {
      tank: {},
      dps: {
        Junkrat: 7,
        Hanzo: 7,
        Pharah: 7,
        Bastion: 7,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Illari',
    counterpicks: {
      tank: {
        'Wrecking Ball': 7,
      },
      dps: {
        Reaper: 7,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Jetpack Cat',
    counterpicks: {
      tank: {},
      dps: {},
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Juno',
    counterpicks: {
      tank: {},
      dps: {},
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Kiriko',
    counterpicks: {
      tank: {
        Reinhardt: 3,
      },
      dps: {
        Widowmaker: 7,
        Sombra: 7,
        Sojourn: 7,
        Tracer: 7,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Lifeweaver',
    counterpicks: {
      tank: {
        Reinhardt: 3,
      },
      dps: {
        Sojourn: 7,
        Sierra: 7,
      },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Lucio',
    counterpicks: {
      tank: {},
      dps: { Pharah: 7, Torbjorn: 7, Bastion: 7 },
      support: { Moira: 7 },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Mercy',
    counterpicks: {
      tank: { Winston: 7, 'Wrecking Ball': 5, Roadhog: 7 },
      dps: { Widowmaker: 7, Sojourn: 7, 'Soldier 76': 7 },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Mizuki',
    counterpicks: {
      tank: {},
      dps: {},
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Moira',
    counterpicks: {
      tank: { 'Wrecking Ball': 7, Winston: 7 },
      dps: {
        Widowmaker: 7,
        Sombra: 7,
      },
      support: { Brigitte: 7 },
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Wuyang',
    counterpicks: {
      tank: {},
      dps: {},
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
  {
    name: 'Zenyatta',
    counterpicks: {
      tank: { 'Junker Queen': 7, Winston: 7, 'Wrecking Ball': 7 },
      dps: { Genji: 7, Widowmaker: 7 },
      support: {},
    },
    synergies: [],
    comps: {
      dive: 1,
      brawl: 1,
      poke: 1,
      rush: 1,
    },
  },
];

export const heroes: Hero[] = [...tankHeroes, ...dpsHeroes, ...supportHeroes];
