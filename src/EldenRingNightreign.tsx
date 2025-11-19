import GamePage from './components/GamePage';
import { eldenRingNightReignServices } from './data/gameServices';

function EldenRingNightreign() {
  return (
    <GamePage
      title="Elden Ring Nightreign"
      description="Look to your blade, Tarnished, and let us forge your legend. Choose expert Elden Ring Nightreign services from meta PvE builds to co-op boss carries. Skip the grind with our fast, secure boosting backed by top-tier performance and 24/7 support. Your victories become unstoppable with us."
      services={eldenRingNightReignServices}
      icon="/icon-elden-ring-nightreign-colored.svg"
    />
  );
}

export default EldenRingNightreign;
