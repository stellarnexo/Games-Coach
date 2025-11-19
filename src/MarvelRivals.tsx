import GamePage from './components/GamePage';

function MarvelRivals() {
  const services = [
    {
      name: 'Rank Boost',
      description: 'Get any desired rank with Eternity boost available and any role queue',
      price: 'from $2.79'
    },
    {
      name: 'Rent a Booster',
      description: 'Any rank options available, play with your friends, average 2 wins per hour',
      price: 'from $6.79'
    },
    {
      name: 'Top 100 World Booster',
      description: 'Hire Top 100 World player for any rank and game mode with hourly rental service',
      price: 'from $35.99'
    },
    {
      name: 'Zombies',
      description: 'Skip the grind, complete all clears fast and safe, and get all rewards today',
      price: 'from $5.25'
    },
    {
      name: 'Hero Proficiency',
      description: 'Dominate with Gambit, stay ahead of rivals, exclusive rewards for any hero',
      price: 'from $9.99'
    },
    {
      name: 'One Above All',
      description: 'Reach the maximal rank, get exclusive rewards with fast and secure completion',
      price: 'from $400.49'
    },
    {
      name: 'Battle Pass Leveling',
      description: 'Grab exclusive skins, focus on fun not grind, fully leveled Battle Pass available',
      price: 'from $14.00'
    },
    {
      name: 'Account Care',
      description: 'Hire a pro player for up to 24 weeks to take care about your account',
      price: 'from $15.99'
    },
    {
      name: 'Unlock Competitive',
      description: 'Join Pro players in Ranked, reach level 15',
      price: 'from $17.99'
    },
    {
      name: 'Challenges',
      description: 'Any challenge, save your time, skip the grind',
      price: 'from $12.00'
    },
    {
      name: 'Event Challenges',
      description: 'Any event challenge, save your time, skip the grind',
      price: 'from $2.00'
    },
    {
      name: 'Coaching',
      description: 'Improve your skills, master your game knowledge',
      price: 'from $14.00'
    },
    {
      name: 'Achievements',
      description: 'Any achievements, earn exclusive titles, skip the grind',
      price: 'from $5.00'
    },
    {
      name: 'Skins Unlock',
      description: 'Any skin, earn exclusive titles, skip the grind',
      price: 'from $5.00'
    },
    {
      name: 'Account Leveling',
      description: 'Get any desired level, unlock achievements, any role queue',
      price: 'from $18.99'
    },
    {
      name: 'Custom order',
      description: 'Create a custom request for any in-game task, objective, or challenge. Tell us what you need, and we\'ll deliver it.',
      price: 'Negotiable'
    }
  ];

  return (
    <GamePage
      title="Marvel Rivals"
      description="Professional boosting services for Marvel Rivals. Skip the grind and dominate the battlefield with expert help."
      services={services}
      icon="/icon-marvel-rivals-colored.svg"
    />
  );
}

export default MarvelRivals;
