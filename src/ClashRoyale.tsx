import GamePage from './components/GamePage';
import { clashRoyaleServices } from './data/gameServices';

function ClashRoyale() {
  return (
    <GamePage
      title="Clash Royale"
      description="Dominate the arena with our elite Clash Royale boosting services. From trophy pushing to Path of Legends progression, we offer everything you need to climb the ranks. Our professional players will help you complete challenges, earn exclusive rewards, and reach Ultimate Champion status efficiently and securely."
      services={clashRoyaleServices}
      icon="/icon-clash-royale-colored.svg"
    />
  );
}

export default ClashRoyale;
