import GamePage from './components/GamePage';
import { fc26Services } from './data/gameServices';

function FC26() {
  return (
    <GamePage
      title="EA Sports FC 26"
      description="Professional EA Sports FC 26 boost services from verified experts. Rank up faster across every mode—FUT Champs, Division Rivals, Squad Battles, Drafts, and Objectives. Clear pricing, fast start, and protected orders on PS, Xbox, and PC."
      services={fc26Services}
      icon="/FC26.svg"
    />
  );
}

export default FC26;
