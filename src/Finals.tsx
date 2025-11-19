import GamePage from './components/GamePage';
import { finalsServices } from './data/gameServices';

function Finals() {
  return (
    <GamePage
      title="The Finals"
      description="Boost your Finals progress effortlessly with professional services. From league boosting to comprehensive coaching, we handle all mechanics. Get cheap VR, unlock equipment, play with pros, and enjoy the experience. Available 24/7 with custom order options."
      services={finalsServices}
      icon="/icon-finals-colored.svg"
    />
  );
}

export default Finals;
