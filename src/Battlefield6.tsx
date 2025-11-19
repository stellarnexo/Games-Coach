import GamePage from './components/GamePage';
import { battlefield6Services } from './data/gameServices';

function Battlefield6() {
  return (
    <GamePage
      title="Battlefield 6"
      description="Skip the grind, unlock rewards, and dominate every mode with pro Battlefield 6 boosting! Start in minutes to rank up fast & unlock weapons. Safe premium services."
      services={battlefield6Services}
      icon="/icon-bf6-colored.svg"
    />
  );
}

export default Battlefield6;
