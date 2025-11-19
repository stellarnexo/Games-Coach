import GamePage from './components/GamePage';
import { activeMatterServices } from './data/gameServices';

function ActiveMatter() {
  return (
    <GamePage
      title="Active Matter"
      description="Professional Active Matter boosting services to accelerate your progress. From account leveling to raid completions, we provide comprehensive solutions for all your in-game needs. Skip the tedious grind and jump straight into high-level content with our expert carry services."
      services={activeMatterServices}
      icon="/active_matter.png"
    />
  );
}

export default ActiveMatter;
