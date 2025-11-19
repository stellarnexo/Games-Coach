import GamePage from './components/GamePage';
import { brawlStarsServices } from './data/gameServices';

function BrawlStars() {
  return (
    <GamePage
      title="Brawl Stars"
      description="Skip the endless trophy grind with our professional Brawl Stars boosting. Whether you want prestige icons, leaderboard rankings, or maxed battle passes, we deliver results. From trophy pushing and rank climbing to seasonal rewards and brawler mastery, we handle your competitive needs efficiently and securely."
      services={brawlStarsServices}
      icon="/icon-brawl-stars-colored.svg"
    />
  );
}

export default BrawlStars;
