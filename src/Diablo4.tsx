import GamePage from './components/GamePage';
import { diablo4Services } from './data/gameServices';

function Diablo4() {
  return (
    <GamePage
      title="Diablo 4"
      description="Tired of routine leveling or tough bosses? No matter what your goal is — Build Optimization, Dungeon Clear, or Level up — we've got it covered. Skip the grind."
      services={diablo4Services}
      icon="/icon-diablo-4-colored.svg"
    />
  );
}

export default Diablo4;
