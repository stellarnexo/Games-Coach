import GamePage from './components/GamePage';
import { tarkovServices } from './data/gameServices';

function EscapeFromTarkov() {
  return (
    <GamePage
      title="Escape from Tarkov"
      description="Budget-friendly Escape from Tarkov boost services to help you survive, thrive, and dominate. Instantly buy in-game currency — and let top-tier Tarkov pros handle the grind."
      services={tarkovServices}
      icon="/icon-escape-from-tarkov-colored.svg"
    />
  );
}

export default EscapeFromTarkov;
