export type Heroes =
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

export type Roles = 'tank' | 'damage' | 'support';

export type TeamMember = {
  role: Roles;
  name?: Heroes;
};

export type Team = TeamMember[];

export type Counterpicks = {
  tank: HeroCounterPicks;
  damage: HeroCounterPicks;
  support: HeroCounterPicks;
};

export type Hero = {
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

export const heroesNames: Record<Roles, Heroes[]> = {
  tank: ['D.Va', 'Domina', 'Doomfist', 'Hazard', 'Junker Queen', 'Mauga', 'Orisa', 'Ramattra', 'Reinhardt', 'Roadhog', 'Sigma', 'Winston', 'Wrecking Ball', 'Zarya'],
  damage: [
    'Anran',
    'Ashe',
    'Bastion',
    'Cassidy',
    'Echo',
    'Emre',
    'Freja',
    'Genji',
    'Hanzo',
    'Junkrat',
    'Mei',
    'Pharah',
    'Reaper',
    'Shion',
    'Sierra',
    'Sojourn',
    'Soldier 76',
    'Sombra',
    'Symmetra',
    'Torbjorn',
    'Tracer',
    'Vendetta',
    'Venture',
    'Widowmaker',
  ],
  support: ['Ana', 'Baptiste', 'Brigitte', 'Illari', 'Jetpack Cat', 'Juno', 'Kiriko', 'Lifeweaver', 'Lucio', 'Mercy', 'Mizuki', 'Moira', 'Wuyang', 'Zenyatta'],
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
      damage: {
        Sombra: 7,
        Junkrat: 7,
      },
      support: {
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
    name: 'Domina',
    counterpicks: {
      tank: {
        Ramattra: 7,
        'D.Va': 7,
        'Junker Queen': 7,
      },
      damage: {
        Symmetra: 7,
        Bastion: 7,
        Junkrat: 7,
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
    name: 'Doomfist',
    counterpicks: {
      tank: {
        Orisa: 7,
        Roadhog: 5,
      },
      damage: {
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
      damage: {
        Pharah: 7,
        Sombra: 7,
        Echo: 7,
        Ashe: 7,
      },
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
      damage: {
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
      tank: {
        Sigma: 7,
        Roadhog: 7,
      },
      damage: {
        Sombra: 7,
      },
      support: {
        Kiriko: 7,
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
    name: 'Orisa',
    counterpicks: {
      tank: {
        Zarya: 7,
        Winston: 7,
      },
      damage: {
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
      tank: {
        Roadhog: 7,
      },
      damage: {
        Widowmaker: 5,
        Reaper: 5,
        Tracer: 7,
        Pharah: 5,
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
    name: 'Reinhardt',
    counterpicks: {
      tank: {
        Roadhog: 7,
        'Wrecking Ball': 7,
      },
      damage: {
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
      tank: {
        Zarya: 7,
      },
      damage: {
        Widowmaker: 7,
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
    name: 'Sigma',
    counterpicks: {
      tank: {
        Orisa: 7,
        Reinhardt: 7,
      },
      damage: {
        Symmetra: 7,
        Anran: 7,
      },
      support: {
        Lucio: 7,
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
    name: 'Winston',
    counterpicks: {
      tank: {
        Roadhog: 7,
        Mauga: 7,
      },
      damage: {
        Reaper: 7,
        Junkrat: 7,
      },
      support: {
        Ana: 7,
        Moira: 7,
        Mizuki: 5,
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
    name: 'Wrecking Ball',
    counterpicks: {
      tank: {
        Roadhog: 7,
        Mauga: 7,
      },
      damage: {
        Sombra: 7,
        Reaper: 7,
        Bastion: 7,
        Tracer: 7,
      },
      support: {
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
    name: 'Zarya',
    counterpicks: {
      tank: {
        Reinhardt: 7,
      },
      damage: {
        Pharah: 7,
        Bastion: 7,
        Widowmaker: 7,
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
];
export const damageHeroes: Hero[] = [
  {
    name: 'Anran',
    counterpicks: {
      tank: {
        Zarya: 5,
        Domina: 7,
        Orisa: 7,
      },
      damage: {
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
      damage: {
        Widowmaker: 7,
        Hanzo: 5,
        Tracer: 7,
      },
      support: {
        Ana: 7,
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
    name: 'Bastion',
    counterpicks: {
      tank: {
        Roadhog: 7,
        Sigma: 7,
      },
      damage: {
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
      damage: {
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
      tank: {
        Winston: 7,
        Zarya: 7,
      },
      damage: {
        Widowmaker: 7,
        Sojourn: 7,
        Hanzo: 7,
        Sombra: 7,
      },
      support: {
        Illari: 7,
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
    name: 'Emre',
    counterpicks: {
      tank: {
        Winston: 7,
      },
      damage: {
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
    name: 'Freja',
    counterpicks: {
      tank: {
        Winston: 7,
        Zarya: 7,
      },
      damage: {
        Widowmaker: 7,
        Sojourn: 7,
        Hanzo: 7,
        Sombra: 7,
      },
      support: {
        Illari: 7,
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
    name: 'Genji',
    counterpicks: {
      tank: {
        Zarya: 5,
        Domina: 7,
      },
      damage: {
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
      damage: {
        Widowmaker: 7,
        Genji: 7,
      },
      support: {
        Lucio: 7,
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
    name: 'Junkrat',
    counterpicks: {
      tank: {
        Zarya: 7,
        'Wrecking Ball': 7,
      },
      damage: {
        Pharah: 7,
        Echo: 7,
        Widowmaker: 7,
      },
      support: {
        Kiriko: 7,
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
    name: 'Mei',
    counterpicks: {
      tank: {
        'D.Va': 7,
      },
      damage: {
        Pharah: 7,
        Sombra: 7,
        Widowmaker: 7,
        'Soldier 76': 7,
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
    name: 'Pharah',
    counterpicks: {
      tank: {
        'D.Va': 7,
        'Wrecking Ball': 7,
      },
      damage: {
        'Soldier 76': 7,
        Widowmaker: 7,
        Hanzo: 7,
        Sojourn: 7,
      },
      support: {
        Ana: 7,
        'Jetpack Cat': 5,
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
    name: 'Reaper',
    counterpicks: {
      tank: {
        'D.Va': 5,
        Roadhog: 5,
        Sigma: 5,
      },
      damage: {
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
      damage: {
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
      damage: {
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
      tank: {
        Winston: 7,
        Zarya: 7,
      },
      damage: {
        Widowmaker: 7,
      },
      support: {
        Lucio: 7,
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
    name: 'Soldier 76',
    counterpicks: {
      tank: {
        Roadhog: 7,
        Sigma: 7,
        Winston: 7,
      },
      damage: {
        Genji: 7,
        Reaper: 5,
        Vendetta: 7,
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
      tank: {
        Orisa: 7,
      },
      damage: {
        Tracer: 7,
        Hanzo: 7,
        Junkrat: 7,
        Widowmaker: 7,
      },
      support: {
        Ana: 7,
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
    name: 'Symmetra',
    counterpicks: {
      tank: {
        'D.Va': 3,
        Winston: 3,
        'Junker Queen': 7,
      },
      damage: {
        Pharah: 7,
        Echo: 7,
      },
      support: {
        Illari: 7,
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
    name: 'Torbjorn',
    counterpicks: {
      tank: {
        'D.Va': 7,
      },
      damage: {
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
      damage: {
        Torbjorn: 7,
        Widowmaker: 7,
        Pharah: 7,
        Echo: 7,
      },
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
      tank: {
        Mauga: 7,
        Orisa: 7,
      },
      damage: {
        Cassidy: 7,
        Pharah: 7,
        Mei: 5,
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
    name: 'Venture',
    counterpicks: {
      tank: {
        Orisa: 7,
        'Wrecking Ball': 7,
        Zarya: 7,
      },
      damage: {
        Sombra: 7,
        Pharah: 7,
        Echo: 7,
        Cassidy: 7,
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
    name: 'Widowmaker',
    counterpicks: {
      tank: {
        Winston: 7,
        'Wrecking Ball': 7,
        Reinhardt: 7,
      },
      damage: {
        Sojourn: 7,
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
      damage: {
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
      damage: {
        Hanzo: 7,
        Genji: 7,
      },
      support: {
        Wuyang: 7,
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
    name: 'Brigitte',
    counterpicks: {
      tank: {
        Ramattra: 7,
      },
      damage: {
        Junkrat: 7,
        Hanzo: 7,
        Pharah: 7,
        Bastion: 7,
      },
      support: {
        Wuyang: 7,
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
    name: 'Illari',
    counterpicks: {
      tank: {
        'Wrecking Ball': 7,
      },
      damage: {
        Reaper: 7,
      },
      support: {
        Wuyang: 7,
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
    name: 'Jetpack Cat',
    counterpicks: {
      tank: {
        'D.Va': 7,
        Winston: 5,
        'Wrecking Ball': 7,
      },
      damage: {
        'Soldier 76': 7,
        Sierra: 7,
        Cassidy: 7,
        Ashe: 7,
      },
      support: {
        Ana: 5,
        Illari: 5,
        Juno: 7,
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
    name: 'Juno',
    counterpicks: {
      tank: {
        Winston: 7,
      },
      damage: {
        'Soldier 76': 7,
        Sierra: 7,
        Emre: 7,
      },
      support: {
        Illari: 7,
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
    name: 'Kiriko',
    counterpicks: {
      tank: {
        Reinhardt: 3,
      },
      damage: {
        Widowmaker: 7,
        Sombra: 7,
        Sojourn: 7,
        Tracer: 7,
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
    name: 'Lifeweaver',
    counterpicks: {
      tank: {
        'Wrecking Ball': 7,
        Winston: 7,
      },
      damage: {
        Sojourn: 7,
        Sierra: 7,
      },
      support: {
        Illari: 7,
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
    name: 'Lucio',
    counterpicks: {
      tank: {
        Winston: 7,
        'Wrecking Ball': 7,
      },
      damage: {
        Pharah: 7,
        Torbjorn: 7,
        Bastion: 7,
      },
      support: {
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
    name: 'Mercy',
    counterpicks: {
      tank: {
        Winston: 7,
        'Wrecking Ball': 5,
        Roadhog: 7,
      },
      damage: {
        Widowmaker: 7,
        Sojourn: 7,
        'Soldier 76': 7,
      },
      support: {
        Illari: 7,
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
    name: 'Mizuki',
    counterpicks: {
      tank: {
        Ramattra: 7,
        Zarya: 7,
      },
      damage: {
        Pharah: 7,
        Echo: 7,
        Mei: 7,
        'Soldier 76': 7,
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
    name: 'Moira',
    counterpicks: {
      tank: {
        'Wrecking Ball': 7,
        Winston: 7,
      },
      damage: {
        Widowmaker: 7,
        Sombra: 7,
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
    name: 'Wuyang',
    counterpicks: {
      tank: {
        Winston: 7,
        'Wrecking Ball': 7,
        Doomfist: 7,
      },
      damage: {
        Tracer: 7,
      },
      support: {
        'Jetpack Cat': 5,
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
    name: 'Zenyatta',
    counterpicks: {
      tank: {
        'Junker Queen': 7,
        Winston: 7,
        'Wrecking Ball': 7,
      },
      damage: {
        Genji: 7,
        Widowmaker: 7,
      },
      support: {
        Wuyang: 7,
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
];

export const heroesByRoles: Record<Roles, Hero[]> = {
  tank: tankHeroes,
  damage: damageHeroes,
  support: supportHeroes,
};

export const heroes: Hero[] = [...tankHeroes, ...damageHeroes, ...supportHeroes];
