import GamePage from './components/GamePage';
import { rainbowSixSiegeServices } from './data/gameServices';

function RainbowSixSiege() {
  return (
    <GamePage
      title="Rainbow Six Siege"
      description="Dominate opponents with Rainbow Six Siege boosting services! Climb ranks fast, secure wins, skip the battle pass and profile level grind. Get coaching sessions with professionals and level up your game knowledge. Become unstoppable in R6."
      services={rainbowSixSiegeServices}
      icon="/icon-rainbow-six-siege-colored.svg"
    />
  );
}

export default RainbowSixSiege;
