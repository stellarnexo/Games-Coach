import GamePage from './components/GamePage';
import { arcRaidersServices } from './data/gameServices';

function ArcRaiders() {
  return (
    <GamePage
      title="ARC Raiders"
      description="Elevate your in-game progress effortlessly. We offer all types of ARC Raiders services, from weapon boosting to coaching of all in-game mechanics."
      services={arcRaidersServices}
      icon="/icon-arc-raiders-colored.svg"
    />
  );
}

export default ArcRaiders;
