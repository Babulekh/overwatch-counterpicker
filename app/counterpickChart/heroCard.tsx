import type { Counterpicks, Heroes } from '../data/heroes';

type Props = {
  name: Heroes;
  counterpicks: Counterpicks;
};

export default function Component({ name, counterpicks }: Props) {
  return (
    <div className="flex items-start gap-2">
      <img
        className="w-40 h-40 rounded-2xl"
        style={{ background: '#c8ddf8' }}
        src={`./Hero Images/${name}.png`}
      />
      <div
        className="rounded-2xl w-full flex flex-col gap-1 text-black p-2"
        style={{ background: '#c8ddf8' }}>
        <div className="text-2xl">{name}</div>
        <div>Counters</div>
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
