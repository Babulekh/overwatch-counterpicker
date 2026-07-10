import type { Counterpicks, Heroes } from '../heroes';

type Props = {
  name: Heroes;
  counterpicks: Counterpicks;
};

export function HeroCard({ name, counterpicks }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <img
        className="w-40 rounded-2xl"
        style={{ background: '#c8ddf8' }}
        src={`./Hero Images/${name}.png`}
      />
      <div
        className="rounded-2xl flex flex-col gap-1 text-black p-1"
        style={{ background: '#c8ddf8' }}>
        <div className="text-2xl">{name}</div>
        <div className="countersSubtitle">Counters</div>
        <div className="flex flex-col">
          {Object.entries(counterpicks).map(
            ([role, heroes]) =>
              Object.keys(heroes).length > 0 && (
                <div
                  key={role}
                  className="flex gap-1 items-center">
                  <img src={`./Role Icons/${role}.svg`} /> {Object.keys(heroes).join(', ')}
                </div>
              ),
          )}
        </div>
      </div>
    </div>
  );
}
