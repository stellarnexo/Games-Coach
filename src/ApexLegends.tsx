import GamePage from './components/GamePage';

function ApexLegends() {
  const services = [
    {
      name: 'Rank Boost',
      description: 'Rank up fast, safe, and stress-free — let pros win for you.',
      price: 'from $4.00'
    },
    {
      name: 'RP Farm',
      description: 'Any number of RP. Master+ service. Secure Predator Rank.',
      price: 'from $78.00'
    },
    {
      name: 'Predator Rank',
      description: 'TOP 750, TOP 300 or TOP 100. Any legend is available. Get it done within 2 weeks.',
      price: 'from $399.20'
    },
    {
      name: 'Wake & Wrath Bundle',
      description: '2 rare badges with a discount. Kill 20 enemies in one game. Deal 4,000 damage.',
      price: 'from $10.99'
    },
    {
      name: 'Badges of Carnage Bundle',
      description: 'Unlock 4 ultra-rare badges. Wake, Wrath IV, Recall & Wipe. No grind, no stress.',
      price: 'from $16.49',
      tag: 'Hot Offer!'
    },
    {
      name: '5000 RP + 4 FREE Wake&Wrath Bundle',
      description: '4 Wake&Wrath bundles for free. Skyrocket through ladderboard. No grind, no stress.',
      price: 'from $309.99',
      tag: 'Hot Offer!'
    },
    {
      name: 'Rent a Booster',
      description: 'Any number of hours. Up to 2 professionals. Play with your friend.',
      price: 'from $13.00'
    },
    {
      name: 'Top 100 World Booster',
      description: 'Hire Top 100 World player. Any in-game activity. Hourly rental service.',
      price: 'from $35.99'
    },
    {
      name: 'Wake & Wrath Bundle Self-play',
      description: 'Get 2 rare badges. Self-play unique offer. Join 4k20 club.',
      price: 'from $39.99',
      tag: 'Hot Offer!'
    },
    {
      name: 'Ranked Ladders',
      description: 'Earn Ladder Champion Dive Trail. Buy 5 games, become a champ. Personal stream option.',
      price: 'from $6.00',
      tag: 'Updated'
    },
    {
      name: 'Wild and Dangerous Badge',
      description: 'Upgradable Badge for you. Reach Top 1 in Wild Card Mode. Save tons of your time.',
      price: 'from $9.99'
    },
    {
      name: 'Arenas Badges',
      description: 'Any Badge. Fast and stress-free. Stream available.',
      price: 'from $19.99'
    },
    {
      name: 'Sparrow Bundle',
      description: 'Get all the tasty badges. 4k20 Wake & Wrath. And more!',
      price: 'from $60.97'
    },
    {
      name: 'Account Care',
      description: 'Hire a pro player. Up to 24 weeks. Take care about your account.',
      price: 'from $15.99',
      tag: 'Hot Offer!'
    },
    {
      name: 'Arenas Wins',
      description: 'Up to 500 wins. Self-play available. Personal stream option.',
      price: 'from $5.00'
    },
    {
      name: 'Event Challenges',
      description: 'Supersonic Event. Time-limited tasks. Cosmetic rewards.',
      price: 'from $12.00'
    },
    {
      name: 'Ranked Unlock',
      description: 'Join Pros in Ranked. Reach level 20. Fast and safe.',
      price: 'from $55.00'
    },
    {
      name: 'All Badges',
      description: 'Get the rarest badges. Wide selection is available.',
      price: 'from $10.99'
    },
    {
      name: 'Legend\'s Wake Badge',
      description: '20 kills in a single match. Available for any legend. One of the rarest badges.',
      price: 'from $10.99'
    },
    {
      name: 'Legend\'s Wrath Badge',
      description: 'Deal up to 4k damage. Available for any legend. All Wraith\'s Wrath badges.',
      price: 'from $10.99'
    },
    {
      name: 'Coaching',
      description: 'Hourly gaming session. In-game tips & tricks. Become a PRO.',
      price: 'from $14.00'
    },
    {
      name: 'Elite Bundle',
      description: 'Rookie 4 - Master+ (16.5K RP). Power Pack: 7 Badges Gift. Legend\'s Wake, Wrath & more.',
      price: 'from $320.38',
      tag: 'Gift Inside'
    },
    {
      name: 'Professional Bundle',
      description: 'Platinum 4 - Master+ (16.5K RP). Big Save, Big Win: 5 Badges Gift. Legend\'s Wake, Wrath & more.',
      price: 'from $191.16',
      tag: 'Gift Inside'
    },
    {
      name: 'Rookie Bundle',
      description: 'Rookie 4 - Platinum 4. 5 Badges Gift: Wake & Wrath and more. Save your time & money.',
      price: 'from $127.28',
      tag: 'Gift Inside'
    },
    {
      name: 'Unranked Wins',
      description: 'Up to 30 wins. Self-play available. Personal stream option.',
      price: 'from $9.00'
    },
    {
      name: 'Weapon Mastery',
      description: 'Gun leveling up to 100. Complete Weapon Trials. All the weapons available.',
      price: 'from $40.00'
    },
    {
      name: 'Prestige Skins',
      description: 'Upgrade mythic skins. Account experience. Battle pass progress.',
      price: 'from $75.00'
    },
    {
      name: 'Kills Farm',
      description: 'Up to 500 kills. High K/D games. Stream option available.',
      price: 'from $10.00'
    },
    {
      name: 'Legend\'s Tokens',
      description: 'Any number of tokens. Purchase new legends. Obtain Apex packs.',
      price: 'from $4.80'
    },
    {
      name: 'Weekly Challenges',
      description: 'Any number of weeks. Get Battle Pass rewards. Customize your order.',
      price: 'from $19.00'
    },
    {
      name: 'Daily Challenges',
      description: 'Any number of days. Get Battle Pass rewards. Customize your order.',
      price: 'from $12.00'
    },
    {
      name: 'Battle Pass Leveling',
      description: 'The desired battle pass level. Unique Battle Pass Skins. Stream option is available.',
      price: 'from $19.63'
    },
    {
      name: 'Legends Unlock',
      description: 'Any legends unlocked. Get Legend Tokens. Obtain Apex packs.',
      price: 'from $90.00'
    },
    {
      name: 'Account Leveling',
      description: 'Get up to level 2000. Apex Packs for each level. Unlock legends.',
      price: 'from $49.97'
    },
    {
      name: 'Custom order',
      description: 'Create a custom request for any in-game task, objective, or challenge. Tell us what you need, and we\'ll deliver it.',
      price: 'Negotiable'
    }
  ];

  return (
    <GamePage
      title="Apex Legends"
      description="Get ahead fast with reliable service. Whether you need rank climbs, badge unlocks, kill/win farming, battle pass progress, or account leveling — we've got you covered."
      services={services}
      icon="/icon-apex-legends-colored.svg"
    />
  );
}

export default ApexLegends;
