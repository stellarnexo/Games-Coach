import GamePage from './components/GamePage';
import { worldOfTanksServices } from './data/gameServices';

function WorldOfTanks() {
  return (
    <GamePage
      title="World of Tanks"
      description="Expert World of Tanks boosting services delivered by veteran players. Whether you need tier progression, Personal Missions completion, or Credits farming, we've got you covered. Achieve your WoT goals efficiently with our professional carry team and unlock exclusive tanks and rewards."
      services={worldOfTanksServices}
      icon="/icon-world-of-tanks-colored.svg"
    />
  );
}

export default WorldOfTanks;
