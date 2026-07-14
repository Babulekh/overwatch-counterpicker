import { heroesNames, type Heroes, type Roles } from '~/data/heroes';

type ComponentProps = {
  name?: string;
  role: Roles;
  onSelect: (heroName: Heroes) => void;
  onDelete: () => void;
};

export default function Component({ name, role, onSelect, onDelete }: ComponentProps) {
  return (
    <div className="flex gap-1 items-center">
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
            onClick={onDelete}>
            Clear selection
          </div>
        </div>
      ) : (
        <div className="h-20 flex items-center">
          <select
            className="cursor-pointer"
            onChange={(e) => onSelect((e.target as HTMLSelectElement).value as Heroes)}>
            <option>Select a hero...</option>
            {heroesNames[role].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
