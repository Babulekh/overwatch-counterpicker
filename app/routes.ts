import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

export default [
  index('./routes/home.tsx'),
  layout('./routes/mainLayout.tsx', [
    route('chart', './routes/counterpickChart.tsx'),
    route('finder', './routes/counterpickFinder.tsx'),
  ])

] satisfies RouteConfig;
