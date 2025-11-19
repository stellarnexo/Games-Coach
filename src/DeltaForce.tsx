import GamePage from './components/GamePage';
import { deltaForceServices } from './data/gameServices';

function DeltaForce() {
  return (
    <GamePage
      title="Delta Force"
      description="Buy cheap Delta Force boost and skip the grind. Get game currency, raid completions, level boosts, and more — all at unbeatable prices. We provide any possible Delta Force boosting to make your life easier."
      services={deltaForceServices}
      icon="/icon-delta-force-colored.svg"
    />
  );
}

export default DeltaForce;
