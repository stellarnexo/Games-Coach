import GamePage from './components/GamePage';
import { lastEpochServices } from './data/gameServices';

function LastEpoch() {
  return (
    <GamePage
      title="Last Epoch"
      description="We offer a range of Last Epoch boosting services at the Best Prices Fast & Secure. Power Leveling, Character Boost, Dungeon, Arena or Monolith Carry, and many other services. Enjoy the game and play in style!"
      services={lastEpochServices}
      icon="/icon-last-epoch-colored.svg"
    />
  );
}

export default LastEpoch;
