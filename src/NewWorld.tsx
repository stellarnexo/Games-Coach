import GamePage from './components/GamePage';
import { newWorldServices } from './data/gameServices';

function NewWorld() {
  return (
    <GamePage
      title="New World"
      description="Get any desired New World boost service! Coins, Power Leveling, Weapons Masteries, and professions boost. Lowest prices possible and 24/7 support. Our team of professional players is ready to boost you!"
      services={newWorldServices}
      icon="/icon-new-world-colored.svg"
    />
  );
}

export default NewWorld;
