import { useMemo, useState } from 'react';

import Counterpicks from './Counterpicks.jpg';
import TeamSynergy from './Team synergy.jpg';
import { heroes } from './heroes';

export function CounterPicker() {
  const [heroSearch, serHeroSearch] = useState('aaa');

  const filteredHeroes = useMemo(() => {
    return heroes.filter(({ name }) => name.includes(heroSearch));
  }, [heroSearch]);

  return (
    <main className="flex flex-col items-center justify-center pt-16 pb-4">
      {/* <img src={Counterpicks} />
      <img src={TeamSynergy} /> */}

      <input
        type="text"
        value={heroSearch}
        onChange={(e) => serHeroSearch(e.target.value)}
      />

      <div>
        {filteredHeroes.map((hero) => (
          <div key={hero.name}>{hero.name}</div>
        ))}
      </div>
    </main>
  );
}
