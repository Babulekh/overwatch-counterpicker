import { useMemo, useReducer } from 'react';

import { type Team, type Heroes, heroesNames, heroesByRoles } from '../data/heroes';

import TeamMember from './teamMember';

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

  function teamReducer(yourTeam: Team, action: { type: 'changed' | 'deleted'; heroName?: Heroes; position: number }) {
    switch (action.type) {
      case 'changed': {
        return yourTeam.map((teamMember, position) => {
          if (position === action.position) {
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
        return yourTeam.map((teamMember, position) => {
          if (position === action.position) {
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

  function handleChangeYourTeam(heroName: Heroes, position: number) {
    yourTeamdispatch({
      type: 'changed',
      heroName,
      position,
    });
  }

  function handleDeleteYourTeam(position: number) {
    yourTeamdispatch({
      type: 'deleted',
      position,
    });
  }

  return (
    <div className="flex flex-col gap-2 items-center justify-center pt-16 pb-16">
      <div className="w-11/12 flex gap-20">
        <div className="w-2/5 flex flex-col gap-4">
          {yourTeam.map(({ role, name }, position) => (
            <TeamMember
              key={position}
              name={name}
              role={role}
              onSelect={(heroName) => handleChangeYourTeam(heroName, position)}
              onDelete={() => handleDeleteYourTeam(position)}
            />
          ))}
        </div>
        {teamCounters.length > 0 && (
          <div className="flex flex-col gap-2 justify-center items-center w-full h-full">
            <div className="text-2xl">Counters</div>
            <div className="grid grid-cols-4 gap-2">
              {teamCounters.map(([hero, strength]) => (
                <div className="flex items-end gap-2">
                  <div className="w-30 flex flex-col gap-2 items-center">
                    <div className="text-2xl whitespace-nowrap">{hero}</div>
                    <img
                      className="w-30 h-30 rounded-2xl"
                      style={{ background: '#c8ddf8' }}
                      src={`./Hero Images/${hero}.png`}
                    />
                  </div>
                  <div
                    className="w-30 h-30 rounded-2xl flex justify-center items-start relative text-black p-2"
                    style={{ background: '#c8ddf8' }}>
                    <div>Strength</div>
                    <div className="text-4xl w-full h-full absolute flex justify-center items-center inset-0">{strength}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
