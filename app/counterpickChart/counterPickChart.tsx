import { useMemo, useReducer, useState } from 'react';

import HeroCard from './heroCard';

import { tankHeroes, damageHeroes, supportHeroes, type Team, type Heroes, heroesNames, heroesByRoles } from '../data/heroes';

export default function Component() {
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
    <div className="pt-16 pb-16 flex flex-col gap-2 items-center justify-center">
      <input
        className="mb-4 text-black"
        style={{ background: '#c8ddf8' }}
        type="text"
        value={heroSearch}
        onChange={(e) => setHeroSearch(e.target.value)}
      />

      <div className="w-11/12 flex flex-col gap-8 items-center">
        {Object.entries(filteredHeroesByRole).map(([role, heroes]) => (
          <details
            key={role}
            className="flex flex-col gap-4  w-full">
            <summary className="text-6xl cursor-pointer select-none">{role}</summary>
            <div className="grid grid-cols-4 gap-4">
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
    </div>
  );
}
