import type { Route } from "./+types/home";
import { CounterPicker } from "../counterPicker/counterPicker";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Overwatch counterpicker" },
  ];
}

export default function Home() {
  return <CounterPicker />;
}
