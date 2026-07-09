import { useMemo, useState } from 'react';

import { heroes } from './heroes';

import TankUrl from './tank.svg';
import DamageUrl from './damage.svg';
import SupportUrl from './support.svg';

import Counterpicks from './Counterpicks.jpg';
import TeamSynergy from './Team synergy.jpg';

export function CounterPicker() {
  const [heroSearch, setHeroSearch] = useState('');

  const filteredHeroes = useMemo(() => {
    return heroes.filter(({ name }) => name.match(new RegExp(heroSearch, 'i')));
  }, [heroSearch]);

  return (
    <main className="flex flex-col items-center justify-center pt-16 pb-4">
      {/* <img src={Counterpicks} />
      <img src={TeamSynergy} /> */}

      <input
        className="mb-4 text-black"
        style={{ background: '#c8ddf8' }}
        type="text"
        value={heroSearch}
        onChange={(e) => setHeroSearch(e.target.value)}
      />

      <div className="grid grid-cols-4 gap-4">
        {filteredHeroes.map((hero) => (
          <div
            className="flex flex-col gap-2"
            key={hero.name}>
            <img
              className="w-40 rounded-2xl"
              style={{ background: '#c8ddf8' }}
              src={`./Hero Images/${hero.name}.png`}
            />
            <div
              className="rounded-2xl flex flex-col gap-1 text-black p-1"
              style={{ background: '#c8ddf8' }}>
              <div className="text-2xl">{hero.name}</div>
              <div className="countersSubtitle">Counters</div>
              <div className="flex flex-col">
                {Object.keys(hero.counterpicks.tank).length > 0 && (
                  <div className="flex gap-1 items-center">
                    <img src={TankUrl} /> {Object.keys(hero.counterpicks.tank).join(', ')}
                  </div>
                )}
                {Object.keys(hero.counterpicks.dps).length > 0 && (
                  <div className="flex gap-1 items-center">
                    <img src={DamageUrl} /> {Object.keys(hero.counterpicks.dps).join(', ')}
                  </div>
                )}
                {Object.keys(hero.counterpicks.support).length > 0 && (
                  <div className="flex gap-1 items-center">
                    <img src={SupportUrl} /> {Object.keys(hero.counterpicks.support).join(', ')}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
