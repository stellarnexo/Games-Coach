import GamePage from './components/GamePage';
import { poeServices } from './data/gameServices';

function PathOfExile() {
  return (
    <GamePage
      title="Path of Exile"
      description="Jump straight into the action! Want to progress fast in the Mercenaries of Trarthus League without the grind? From leveling to challenge completion. Skip the farming and let us handle the hard part."
      services={poeServices}
      icon="/icon-poe-colored.svg"
    />
  );
}

export default PathOfExile;
