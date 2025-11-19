import GamePage from './components/GamePage';
import { fragPunkServices } from './data/gameServices';

function FragPunk() {
  return (
    <GamePage
      title="FragPunk"
      description="Premium FragPunk boosting services with competitive pricing! Save time with professional FragPunk boost featuring the best boosters in the community. Great prices and excellent service quality guaranteed."
      services={fragPunkServices}
      icon="/icon-fragpunk-colored.svg"
    />
  );
}

export default FragPunk;
