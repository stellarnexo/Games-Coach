import GamePage from './components/GamePage';
import { teamfightTacticsServices } from './data/gameServices';

function TeamfightTactics() {
  return (
    <GamePage
      title="Teamfight Tactics"
      description="Professional TFT boosting services to climb the ranks fast. From ELO boosts to Hyper Roll and Double Up modes, get expert assistance to reach Master rank. Secure wins, complete placement matches, and dominate the competition."
      services={teamfightTacticsServices}
      icon="/teamfight-tactics-logo-png.png"
    />
  );
}

export default TeamfightTactics;
