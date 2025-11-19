import GamePage from './components/GamePage';
import { helldivers2Services } from './data/gameServices';

function Helldivers2() {
  return (
    <GamePage
      title="Helldivers 2"
      description="Time to spread Democracy, soldier! Get top-tier Helldivers 2 services including Medals, Samples, and Super Credits farming. Fastest delivery times and 24/7 customer support with self-play options. Choose your service and leave the grind behind."
      services={helldivers2Services}
      icon="/icon-helldivers-colored.svg"
    />
  );
}

export default Helldivers2;
