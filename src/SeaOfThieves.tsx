import GamePage from './components/GamePage';
import { seaOfThievesServices } from './data/gameServices';

function SeaOfThieves() {
  return (
    <GamePage
      title="Sea of Thieves"
      description="Navigate the seas with confidence using our premium Sea of Thieves boosting services. From maxing out PvP reputations to unlocking the legendary Skeleton Curse, our experienced pirates will help you reach Pirate Legend status and dominate the high seas. Fast, safe, and reliable carries guaranteed."
      services={seaOfThievesServices}
      icon="/icon-sea-of-thieves-colored.svg"
    />
  );
}

export default SeaOfThieves;
