import { useMemo, useState } from 'react';

import { HeroCard } from './components/heroCard';

import { tankHeroes, damageHeroes, supportHeroes } from './heroes';

import Counterpicks from './assets/Counterpicks.jpg';
import TeamSynergy from './assets/Team synergy.jpg';

export function CounterPicker() {
  const [heroSearch, setHeroSearch] = useState('');

  const filteredHeroesByRole = useMemo(() => {
    const sanitizedHeroSearch = heroSearch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return {
      Tank: tankHeroes.filter(({ name }) => name.match(new RegExp(sanitizedHeroSearch, 'i'))),
      Damage: damageHeroes.filter(({ name }) => name.match(new RegExp(sanitizedHeroSearch, 'i'))),
      Support: supportHeroes.filter(({ name }) => name.match(new RegExp(sanitizedHeroSearch, 'i'))),
    };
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

      <div className="flex flex-col gap-8 w-full items-center">
        {Object.entries(filteredHeroesByRole).map(([role, heroes]) => (
          <details
            className="flex flex-col gap-4 max-w-3/5 w-full"
            open>
            <summary className="text-6xl cursor-pointer select-none">{role}</summary>
            <div
              key={role}
              className="grid grid-cols-4 gap-4">
              {heroes.map((hero) => (
                <HeroCard
                  key={hero.name}
                  name={hero.name}
                  counterpicks={hero.counterpicks}
                />
              ))}
            </div>
          </details>
        ))}
      </div>
    </main>
  );
}
