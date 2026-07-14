import { NavLink, Outlet } from 'react-router';

import type { Route } from '../+types/root';

type MenuItem = {
  name: string;
  link: string;
};

const menuItems: MenuItem[] = [
  {
    name: 'Counterpick chart',
    link: '/chart',
  },
  {
    name: 'Counterpick finder',
    link: '/finder',
  },
];

export default function MainLayout() {
  return (
    <div>
      <div className="flex justify-center">
        <div className="flex">
          {menuItems.map(({ name, link }) => (
            <NavLink
              key={name}
              className="p-4"
              to={link}
              style={({ isActive, isPending, isTransitioning }) => {
                return {
                  fontWeight: isActive ? 'bold' : '',
                  color: isPending ? 'red' : 'black',
                  viewTransitionName: isTransitioning ? 'slide' : '',
                };
              }}>
              {name}
            </NavLink>
          ))}
        </div>
      </div>
      <Outlet></Outlet>
    </div>
  );
}
