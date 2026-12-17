import { log } from '../log.js';

export default function Header() {
  log('<Header /> rendered', 1);

  return (
    <header id="main-header">
      <h1>React - Behind The Scenes</h1>
    </header>
  );
}
