import GamePage from './components/GamePage';
import { robloxServices } from './data/gameServices';

function Roblox() {
  return (
    <GamePage
      title="Roblox"
      description="Enhance your Roblox gaming experience with our comprehensive boosting services. From Pets and Brainrots to Robux and rare items, we provide safe and fast delivery across all popular Roblox games. Get ready-to-play accounts, farm currencies, and access exclusive items at competitive prices."
      services={robloxServices}
      icon="/roblox.webp"
    />
  );
}

export default Roblox;
