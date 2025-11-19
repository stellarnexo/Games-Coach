import GamePage from './components/GamePage';
import { duneAwakeningServices } from './data/gameServices';

function DuneAwakening() {
  return (
    <GamePage
      title="Dune Awakening"
      description="Welcome to the harsh and beautiful world of Arrakis. In Dune: Awakening, survival demands strategy, power, and preparation. Navigate sandstorms, battle for spice control, and build influence among factions. Professional boosting services to ease your journey through this open-world survival MMO."
      services={duneAwakeningServices}
      icon="/icon-dune-awakening-colored.svg"
    />
  );
}

export default DuneAwakening;
