import GamePage from './components/GamePage';
import { monsterHunterWildsServices } from './data/gameServices';

function MonsterHunterWilds() {
  return (
    <GamePage
      title="Monster Hunter Wilds"
      description="Premium Monster Hunter Wilds services at competitive prices. Whether you're experienced or new, our expert hunters help with campaign completion, weapon and armor farming, monster kills, and Hunter Rank progression. Become a legendary hunter with our professional carry services."
      services={monsterHunterWildsServices}
      icon="/icon-monster-hunter-wilds-colored.svg"
    />
  );
}

export default MonsterHunterWilds;
