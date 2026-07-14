import type { Route } from './+types/counterpickChart';

import CounterPickChart from '../counterpickChart/counterPickChart';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Overwatch counterpick chart' }];
}

export default function CounterpickChart() {
  return <CounterPickChart />;
}
