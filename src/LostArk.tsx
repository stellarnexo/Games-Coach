import GamePage from './components/GamePage';
import { lostArkServices } from './data/gameServices';

function LostArk() {
  return (
    <GamePage
      title="Lost Ark"
      description="Top-tier Lost Ark services from professional boosters. Purchase Gold, complete all raids and dungeons, level your character, and progress through endgame content. Speed up your progression with our reliable boosting service and say goodbye to grinding forever."
      services={lostArkServices}
      icon="/icon-lost-ark-colored.svg"
    />
  );
}

export default LostArk;
