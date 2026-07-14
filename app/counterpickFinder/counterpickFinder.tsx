import { useMemo, useReducer } from 'react';

import { type Team, type Heroes, heroesNames, heroesByRoles } from '../data/heroes';

export default function Component() {
  const [yourTeam, yourTeamdispatch] = useReducer(teamReducer, [
    {
      role: 'tank',
      name: undefined,
    },
    {
      role: 'damage',
      name: undefined,
    },
    {
      role: 'damage',
      name: undefined,
    },
    {
      role: 'support',
      name: undefined,
    },
    {
      role: 'support',
      name: undefined,
    },
  ]);

  const teamCounters = useMemo(() => {
    const counters: Partial<Record<Heroes, number>> = {};

    yourTeam.forEach(({ name, role }) => {
      Object.entries(Object.values(heroesByRoles[role].find((hero) => hero.name === name)?.counterpicks ?? {}).reduce((prev, curr) => ({ ...prev, ...curr }), {})).forEach(([hero, strength]) => {
        if (counters[hero as Heroes] !== undefined) {
          counters[hero as Heroes] += strength;
        } else {
          counters[hero as Heroes] = strength;
        }
      });
    });

    return Object.entries(counters).sort((a, b) => b[1] - a[1]);
  }, [yourTeam]);

  function teamReducer(yourTeam: Team, action: { type: 'changed' | 'deleted'; heroName?: Heroes; index: number }) {
    switch (action.type) {
      case 'changed': {
        return yourTeam.map((teamMember, index) => {
          if (index === action.index) {
            return {
              ...teamMember,
              name: action.heroName,
            };
          } else {
            return teamMember;
          }
        });
      }
      case 'deleted': {
        return yourTeam.map((teamMember, index) => {
          if (index === action.index) {
            return {
              ...teamMember,
              name: undefined,
            };
          } else {
            return teamMember;
          }
        });
      }
      default: {
        throw Error('Unknown action: ' + action.type);
      }
    }
  }

  function handleChangeYourTeam(heroName: Heroes, index: number) {
    yourTeamdispatch({
      type: 'changed',
      heroName,
      index,
    });
  }

  function handleDeleteYourTeam(index: number) {
    yourTeamdispatch({
      type: 'deleted',
      index,
    });
  }

  return (
    <div className="flex flex-col gap-2 items-center justify-center pt-16 pb-16">
      <div className="w-11/12 flex gap-20">
        <div className="w-1/3 flex flex-col gap-4">
          {yourTeam.map(({ role, name }, index) => (
            <div
              key={index}
              className="flex gap-1 items-center">
              <img src={`./Role Icons/${role}.svg`} />

              {name ? (
                <div className="flex gap-1 items-center">
                  <img
                    className="w-20 h-20 rounded-2xl"
                    style={{ background: '#c8ddf8' }}
                    src={`./Hero Images/${name}.png`}
                  />
                  <div
                    className="rounded-2xl p-2"
                    style={{ background: '#c8ddf8' }}>
                    <div className="text-2xl">{name}</div>
                  </div>
                  <div
                    className="rounded-full p-2 border cursor-pointer select-none"
                    onClick={() => handleDeleteYourTeam(index)}>
                    Clear selection
                  </div>
                </div>
              ) : (
                <div className="h-20 flex items-center">
                  <select
                    className="cursor-pointer"
                    onChange={(e) => handleChangeYourTeam((e.target as HTMLSelectElement).value as Heroes, index)}>
                    <option>Select a hero...</option>
                    {heroesNames[role].map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          ))}
        </div>
        {teamCounters.length > 0 && (
          <div className="flex flex-col justify-center">
            Counters{' '}
            {teamCounters.map(([hero, strength]) => (
              <div className="flex gap-1">
                <div>{hero}: </div>
                <div>{strength}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
