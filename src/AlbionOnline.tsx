import GamePage from './components/GamePage';
import { albionOnlineServices } from './data/gameServices';

function AlbionOnline() {
  return (
    <GamePage
      title="Albion Online"
      description="Elevate your Albion Online experience with our professional boosting services. Master the player-driven economy with Silver farming, Fame progression, and Destiny Board upgrades. Our expert team helps you unlock your character's full potential in this competitive sandbox MMORPG."
      services={albionOnlineServices}
      icon="/icon-albion-online-colored.svg"
    />
  );
}

export default AlbionOnline;
