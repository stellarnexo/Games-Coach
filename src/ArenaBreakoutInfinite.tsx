import GamePage from './components/GamePage';
import { arenaBreakoutServices } from './data/gameServices';

function ArenaBreakoutInfinite() {
  return (
    <GamePage
      title="Arena Breakout Infinite"
      description="Get top-tier Arena Breakout Infinite boosting services! Purchase game currency (koens), raid completion, leveling, and coaching. Stop losing your equipment and acquire high-tier gear faster than ever. 24/7 support available for all services."
      services={arenaBreakoutServices}
      icon="/icon-arena-breakout-infinite-colored.svg"
    />
  );
}

export default ArenaBreakoutInfinite;
