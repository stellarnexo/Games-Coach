import GamePage from './components/GamePage';
import { destiny2Services } from './data/gameServices';

function Destiny2() {
  return (
    <GamePage
      title="Destiny 2"
      description="Get the best Destiny 2 services: top weapons, latest raids, tough challenges, and more. Level up your Guardian fast with professional D2 boosting - no grind, no matchmaking issues, just results."
      services={destiny2Services}
      icon="/icon-destiny-2-colored.svg"
    />
  );
}

export default Destiny2;
