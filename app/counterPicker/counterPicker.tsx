import { useMemo, useState } from 'react';

import { HeroCard } from './components/heroCard';

import { tankHeroes, damageHeroes, supportHeroes } from './heroes';

import Counterpicks from './assets/Counterpicks.jpg';
import TeamSynergy from './assets/Team synergy.jpg';

export function CounterPicker() {
  return (
    <main className="flex flex-col gap-40 items-center justify-center pt-16 pb-16">
      {/* <img src={Counterpicks} />
      <img src={TeamSynergy} /> */}

      <CounterPickChart />
      <CounterPickFinder />
    </main>
  );
}

function CounterPickChart() {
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
    <div className="w-11/12">
      <input
        className="mb-4 text-black"
        style={{ background: '#c8ddf8' }}
        type="text"
        value={heroSearch}
        onChange={(e) => setHeroSearch(e.target.value)}
      />

      <div className="flex flex-col gap-8 w-full items-center">
        {Object.entries(filteredHeroesByRole).map(([role, heroes]) => (
          <details className="flex flex-col gap-4  w-full">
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
    </div>
  );
}

function CounterPickFinder() {
  return (
    <div className='w-11/12'>
      <div className=" w-full">
        <div className="flex flex-col gap-4">
          <div className="flex gap-1">
            <img
              className="w-40 h-40 rounded-2xl"
              style={{ background: '#c8ddf8' }}
              src={`./Hero Images/${'Shion'}.png`}
            />
            <div
              className="w-40 rounded-2xl p-2"
              style={{ background: '#c8ddf8' }}>
              <div className="text-2xl">Shion</div>
            </div>
          </div>
          <div className="flex gap-1">
            <img
              className="w-40 h-40 rounded-2xl"
              style={{ background: '#c8ddf8' }}
              src={`./Hero Images/${'Shion'}.png`}
            />
            <div
              className="w-40 rounded-2xl p-2"
              style={{ background: '#c8ddf8' }}>
              <div className="text-2xl">Shion</div>
            </div>
          </div>
          <div className="flex gap-1">
            <img
              className="w-40 h-40 rounded-2xl"
              style={{ background: '#c8ddf8' }}
              src={`./Hero Images/${'Shion'}.png`}
            />
            <div
              className="w-40 rounded-2xl p-2"
              style={{ background: '#c8ddf8' }}>
              <div className="text-2xl">Shion</div>
            </div>
          </div>
          <div className="flex gap-1">
            <img
              className="w-40 h-40 rounded-2xl"
              style={{ background: '#c8ddf8' }}
              src={`./Hero Images/${'Shion'}.png`}
            />
            <div
              className="w-40 rounded-2xl p-2"
              style={{ background: '#c8ddf8' }}>
              <div className="text-2xl">Shion</div>
            </div>
          </div>
          <div className="flex gap-1">
            <img
              className="w-40 h-40 rounded-2xl"
              style={{ background: '#c8ddf8' }}
              src={`./Hero Images/${'Shion'}.png`}
            />
            <div
              className="w-40 rounded-2xl p-2"
              style={{ background: '#c8ddf8' }}>
              <div className="text-2xl">Shion</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
