import GamePage from './components/GamePage';
import { valorantServices } from './data/gameServices';

function Valorant() {
  return (
    <GamePage
      title="Valorant"
      description="Revolutionary Valorant boosting services at competitive prices. Squad boosts, cheap rates, and 24/7 breakthrough support. Save time with professional Valorant boost services and enjoy great prices with excellent service quality."
      services={valorantServices}
      icon="/icon-valorant-colored.svg"
    />
  );
}

export default Valorant;
