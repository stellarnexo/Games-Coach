import GamePage from './components/GamePage';
import { destinyRisingServices } from './data/gameServices';

function DestinyRising() {
  return (
    <GamePage
      title="Destiny Rising"
      description="Accelerate your Destiny Rising progress with our premium carry services. Complete The Expanse, Strikes, and Gauntlet encounters quickly. Secure Lumina Leaves, exotic artifacts, and legendary weapons with our trusted professional team available around the clock."
      services={destinyRisingServices}
      icon="/icon-destiny-rising-colored.svg"
    />
  );
}

export default DestinyRising;
