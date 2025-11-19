import GamePage from './components/GamePage';
import { leagueOfLegendsServices } from './data/gameServices';

function LeagueOfLegends() {
  return (
    <GamePage
      title="League of Legends"
      description="Sick of games with ADCs farming jungle and supports forgetting wards? ELO hell is over. From Gold to Challenger, our expert LoL boosters carry, climb, and conquer with pure LP gains—no feeders, no losing streaks, just results."
      services={leagueOfLegendsServices}
      icon="/icon-league-of-legends-colored.svg"
    />
  );
}

export default LeagueOfLegends;
