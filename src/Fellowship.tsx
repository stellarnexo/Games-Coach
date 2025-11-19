import GamePage from './components/GamePage';

function Fellowship() {
  const services = [
    {
      name: 'Gear level',
      description: 'Guaranteed League unlocks. Endgame gear, join instantly. All slots upgraded.',
      price: 'from $22.12',
      tag: 'Hot Offer!'
    },
    {
      name: 'Eternal Dungeons',
      description: '1–20 Difficulty Options. 10k DR Mount Reward. Fast Eternal Dungeon Runs.',
      price: 'from $16.00'
    },
    {
      name: 'BiS Gear',
      description: 'Get BiS 330 ilvl items. Max stats in every slot. Dominate from day one.',
      price: 'from $1,800.00'
    },
    {
      name: 'Quickplay Matches',
      description: 'Fast dungeon clears. Instant hero progress. Skip repetitive grind.',
      price: 'from $1.99'
    },
    {
      name: 'Gold Farm',
      description: 'Any desired amount. Fast dungeon clears. Powerup your gear.',
      price: 'from $75.00'
    },
    {
      name: 'League Boost',
      description: 'Fast League boost. Top-Tier Ranking. Pro Player Team.',
      price: 'from $35.00'
    },
    {
      name: 'Capstone Dungeons',
      description: 'Full pro team guaranteed. Complete any dungeon fast. More runs = bigger discount.',
      price: 'from $10.00'
    },
    {
      name: 'Dungeon Rating',
      description: 'Unlock top-tier content. Save hours of grinding. Fast dungeon clears.',
      price: 'from $9.90'
    },
    {
      name: 'Adventures',
      description: 'Choose any number of runs. Save more with multiple runs. Select your league & difficulty.',
      price: 'from $10.00'
    },
    {
      name: 'Custom order',
      description: 'Create a custom request for any in-game task, objective, or challenge. Tell us what you need, and we\'ll deliver it.',
      price: 'Negotiable'
    }
  ];

  return (
    <GamePage
      title="Fellowship"
      description="Conquer challenging dungeons, progress through complex story arcs, and unlock powerful gear without endless grinding. Save valuable time and skip repetitive encounters."
      services={services}
      icon="/icon-fellowship-colored.svg"
    />
  );
}

export default Fellowship;
