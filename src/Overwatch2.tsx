import GamePage from './components/GamePage';

function Overwatch2() {
  const services = [
    { name: 'Rank Boost', description: 'Competitive Weapon Skins. High-end service for elite tiers. Top 500 boost available.', price: 'from $13.00', tag: 'Sale' },
    { name: 'Stadium Rank Boost', description: 'Climb higher. Conquer the ladder. Unlock what others can\'t.', price: 'from $3.00', tag: 'Hot Offer!' },
    { name: 'Wuyang Bundle', description: 'Rise with Wuyang: earn sprays and reach 55 level, fast.', price: 'from $142.20', tag: 'Hot Offer!' },
    { name: 'Duo Boost', description: 'Play the role you like. Choose up to 4 boosters. Many wins with high K/D.', price: 'from $55.00' },
    { name: 'Hero Skill Rating Boost', description: 'Climb any hero\'s HSR to the top — fast, safe, and powered by pros.', price: 'from $18.00', tag: 'Sale' },
    { name: 'Rent a Booster', description: 'Team up with the best — outsmart, outplay, outrank.', price: 'from $8.40', tag: 'Sale' },
    { name: 'FACEIT Boosting', description: 'ELO & LVL Boost. High K/D games. Specific characters.', price: 'from $13.00' },
    { name: 'Stadium Win Boosting', description: 'Victory awaits — rise, win, and conquer the Stadium.', price: 'from $3.99' },
    { name: 'Placement Matches', description: 'Start higher with hand-played placements by elite PROs.', price: 'from $5.95', tag: 'Sale' },
    { name: 'Galactic Weapon', description: 'Wield Galaxy — unlock rare weapons and show your mastery.', price: 'from $399.99' },
    { name: 'Rank Boost Bundle', description: 'Reach Master 5. Skip the grind. Earn tons of XP.', price: 'from $190.79', tag: 'Sale' },
    { name: 'Coaching', description: 'Improve your skills. In-game tips & tricks. Become a PRO.', price: 'from $14.00' },
    { name: 'Jade Weapon', description: 'Ascend beyond ordinary — claim your Jade arsenal and stand apart.', price: 'from $399.99' },
    { name: 'Freja Bundle', description: 'Complete All Challenges. Reach lvl 55. Tons of experience.', price: 'from $142.20', tag: 'Hot Offer!' },
    { name: 'Hazard Bundle', description: 'Complete All Challenges. Reach lvl 55. Tons of experience.', price: 'from $142.20' },
    { name: 'Invasion Missions', description: 'Rewards for each mission. Legendary difficulty available.', price: 'from $15.00' },
    { name: 'Unlock Competitive', description: 'Step into Ranked — prove your skill from day one.', price: 'from $100.00' },
    { name: 'Hero Mastery', description: 'Various heroes options. Complete all challenges. Get tons of rewards.', price: 'from $47.00' },
    { name: 'Win Boosting', description: 'Guaranteed wins. Any quantity of wins. Stream and self-play available.', price: 'from $3.00' },
    { name: 'Top 500 Rank', description: 'Reach Champion rank. Earn point for Jade Weapons. Enter the top 500.', price: 'from $800.00' },
    { name: 'Quick Play Boost', description: 'Up to 100 wins at a time. Account and BP progression. Pick wins instead of games.', price: 'from $2.00' },
    { name: 'Gold Weapon', description: 'Fanciest weapons in the game. Get straight to fun. Bonus XP boost included.', price: 'from $399.99' },
    { name: 'Battle Pass Leveling', description: 'Get Legendary Skins. Earn up to 80 Mythic Prisms. Fully leveled Battle Pass available.', price: 'from $134.99' },
    { name: 'Challenges', description: 'Complete All Challenges. Weekly, Daily, Seasonal. Tons of experience.', price: 'from $19.99' },
    { name: 'Hero Progression Leveling', description: 'Rise beyond limits — level up and reap the rewards.', price: 'from $45.76' },
    { name: 'Hero Achievements Boost', description: 'All characters and achievements. Get hero sprays. Lots of experience.', price: 'from $8.99' },
    { name: 'General & Maps Achievements', description: 'Complete achievement. Get spray reward. Lots of experience.', price: 'from $5.99' },
    { name: 'Custom order', description: 'Create a custom request for any in-game task, objective, or challenge. Tell us what you need, and we\'ll deliver it.', price: 'Negotiable' }
  ];

  return (
    <GamePage
      title="Overwatch 2"
      description="Full range of high-quality Overwatch boosting services, including competitive rank climbs. Enjoy fair prices, top performance, and 24/7 live support. Skip the grind and save time."
      services={services}
      icon="/icon-overwatch-colored.svg"
    />
  );
}

export default Overwatch2;
