import GamePage from './components/GamePage';
import { genshinImpactServices } from './data/gameServices';

function GenshinImpact() {
  return (
    <GamePage
      title="Genshin Impact"
      description="Explore Teyvat with professional Genshin Impact boosting services. From leveling and exploration to regular grinding, we handle everything—unlock Teleport Waypoints, find Statues of The Seven, collect Oculi, guide Seelie home, and open all Chests without the boredom."
      services={genshinImpactServices}
      icon="/icon-genshin-impact-colored.svg"
    />
  );
}

export default GenshinImpact;
