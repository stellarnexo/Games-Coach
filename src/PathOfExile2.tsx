import GamePage from './components/GamePage';
import { poe2Services } from './data/gameServices';

function PathOfExile2() {
  return (
    <GamePage
      title="Path of Exile 2"
      description="Level up faster or take down hard bosses. Forget about gear or currency worries — we've got it covered. Keep your progress smooth and stress-free."
      services={poe2Services}
      icon="/icon-poe-2-colored.svg"
    />
  );
}

export default PathOfExile2;
