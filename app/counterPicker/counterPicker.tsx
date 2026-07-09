import { useMemo, useState } from 'react';

import Counterpicks from './Counterpicks.jpg';
import TeamSynergy from './Team synergy.jpg';
import { heroes } from './heroes';

export function CounterPicker() {
  const [heroSearch, setHeroSearch] = useState('aaa');

  const filteredHeroes = useMemo(() => {
    return heroes.filter(({ name }) => name.match(new RegExp(heroSearch, 'i')));
  }, [heroSearch]);

  return (
    <main className="flex flex-col items-center justify-center pt-16 pb-4">
      {/* <img src={Counterpicks} />
      <img src={TeamSynergy} /> */}

      <input
        type="text"
        value={heroSearch}
        onChange={(e) => setHeroSearch(e.target.value)}
      />

      <div className="grid grid-cols-4 gap-4">
        {filteredHeroes.map((hero) => (
          <div
            className="flex flex-col"
            key={hero.name}>
            <img
              className="w-40 rounded-2xl"
              style={{ background: '#c8ddf8' }}
              src={`./Hero Images/${hero.name}.png`}
            />
            <div className="text-2xl">{hero.name}</div>
            <div className="countersSubtitle">Counters</div>
            <div className="flex flex-col pl-1 pt-1">
              {Object.keys(hero.counterpicks.tank).length > 0 && <div>Tank: {Object.keys(hero.counterpicks.tank).join(', ')}</div>}
              {Object.keys(hero.counterpicks.dps).length > 0 && <div>DPS: {Object.keys(hero.counterpicks.dps).join(', ')}</div>}
              {Object.keys(hero.counterpicks.support).length > 0 && <div>Support: {Object.keys(hero.counterpicks.support).join(', ')}</div>}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
