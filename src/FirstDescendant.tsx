import GamePage from './components/GamePage';
import { firstDescendantServices } from './data/gameServices';

function FirstDescendant() {
  return (
    <GamePage
      title="The First Descendant"
      description="Elevate your First Descendant experience with comprehensive boosting services. From leveling and character unlocks to rent-a-booster assistance, we cover everything. Get currencies, unlock characters, play with pros, and enjoy the gameplay hassle-free."
      services={firstDescendantServices}
      icon="/icon-the-first-descendant-colored.svg"
    />
  );
}

export default FirstDescendant;
