import type { Route } from './+types/counterpickFinder';

import CounterPickFinder from '../counterpickFinder/counterpickFinder';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Overwatch counterpick finder' }];
}

export default function CounterpickFinder() {
  return <CounterPickFinder />;
}
