import GamePage from './components/GamePage';
import { diabloImmortalServices } from './data/gameServices';

function DiabloImmortal() {
  return (
    <GamePage
      title="Diablo Immortal"
      description="Conquer Sanctuary with professional Diablo Immortal boosting! Level up Characters and Paragon, complete Campaigns, farm high-tier Gear, or conquer Challenge Rifts. Skip the routine tasks and become the strongest player—slay Demons with ease!"
      services={diabloImmortalServices}
      icon="/icon-diablo-immortal-colored.svg"
    />
  );
}

export default DiabloImmortal;
