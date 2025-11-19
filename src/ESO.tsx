import GamePage from './components/GamePage';
import { esoServices } from './data/gameServices';

function ESO() {
  return (
    <GamePage
      title="ESO"
      description="Professional Elder Scrolls Online boosting services tailored to your character. From power leveling and dungeon runs to PvP progression, mount farming, and skyshards collection, our experienced boosters handle everything. Skip the endless grind and dive straight into the adventure across Tamriel."
      services={esoServices}
      icon="/icon-eso-colored.svg"
    />
  );
}

export default ESO;
