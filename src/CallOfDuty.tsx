import GamePage from './components/GamePage';

function CallOfDuty() {
  const services = [
    { name: 'Military Rank', description: 'Reach any rank fast. Unlock all base weapons. Various game modes.', price: 'from $2.99' },
    { name: 'Weapons Leveling', description: 'Weapon level up to max. Unlock attachments. Fast delivery and fair price.', price: 'from $23.99' },
    { name: 'Campaign', description: 'Get all the rewards. Choose the difficulty. Save your time.', price: 'from $7.99' },
    { name: 'Military Camo', description: '9 Military Skins. MP, RBZ, WZ, Campaign camos. Only Legit Matchmaking.', price: 'from $5.99' },
    { name: 'Special Camo', description: '9 military and 3 Special Camo. Fast Challenges Completion. Only Legit Matchmaking.', price: 'from $8.99' },
    { name: 'Shattered Gold Camo', description: 'Flex your expertise with the 1st MP Mastery Camo, fast & safe.', price: 'from $14.99' },
    { name: 'Golden Dragon Camo', description: 'Grab 1st RBZ Mastery Camo lightning fast & without the grind.', price: 'from $14.99' },
    { name: 'Molten Gold Camo', description: 'Drip in rare 1st Campaign Mastery Camo, flex your style.', price: 'from $19.99' },
    { name: 'Weapon Prestige Boost', description: 'Level your Weapon Prestige. Exclusive weapon camo. Fast delivery and fair price.', price: 'from $24.49' },
    { name: 'Weapon Master Prestige Boost', description: 'Level your Master Prestige. Exclusive weapon camo. Fast delivery and fair price.', price: 'from $1.50' },
    { name: 'Prestige Boost', description: 'Max out your Prestige. Grab all the Rewards. Unlocks & Upgrades.', price: 'from $55.99' },
    { name: 'Coaching', description: 'Any game mode tips. Equipment & loadouts. Become a PRO.', price: 'from $14.00' },
    { name: 'KD Boost', description: 'Fixed minimum KD per game. 40+ kills per match. Choose 2, 3 or 4 minimum KD.', price: 'from $3.00' },
    { name: 'Arclight Camo', description: '2nd MP Mastery Camo. More affordable with progress. Only manual & legit farm.', price: 'from $5.99' },
    { name: 'Tempest Camo', description: '3rd MP Mastery Camo. Progress discount inside. Only Legit Matchmaking.', price: 'from $5.99' },
    { name: 'Singularity Camo', description: 'Ultimate 4th MP Camo. Get a discount for your progress. Only legit & safe matchmaking.', price: 'from $559.99', tag: 'Sold Out' },
    { name: 'Tempest Camo Challenges Only', description: '3rd MP Mastery Camo. Text us for a progress discount. Requires all Arclight Camo.', price: 'from $5.99' },
    { name: 'Singularity Camo Challenges', description: '4th MP Mastery Camo. Text us for a progress discount. Requires all Tempest Camo.', price: 'from $5.99' },
    { name: 'Bloodstone Camo', description: 'Grab 2nd RBZ Mastery Camo. Discounts with camo progress. Only safe, legit and manual farm.', price: 'from $5.99' },
    { name: 'Doomsteel Camo', description: '3rd RBZ Camo. Progress discount inside. Only Legit Matchmaking.', price: 'from $5.99' },
    { name: 'Infestation Camo', description: 'Supreme 4th RBZ Camo. Discount for progress. Only safe manual farm.', price: 'from $559.99', tag: 'Sold Out' },
    { name: 'Doomsteel Camo Challenges', description: '3rd RBZ Mastery Camo. Text us for a progress discount. Requires all Bloodstone Camo.', price: 'from $5.99' },
    { name: 'Infestation Camo Challenges', description: '4th RBZ Mastery Camo. Text us for a progress discount. Requires all Doomsteel Camo.', price: 'from $5.99' },
    { name: 'Moonstone Camo', description: '2nd Campaign Mastery Camo. Progress discount inside. Fast, safe & sweat free!', price: 'from $9.99' },
    { name: 'Chroma Flux Camo', description: '3rd Campaign Camo. Cheaper with progress. Only Legit Matchmaking.', price: 'from $9.99' },
    { name: 'Chroma Flux Camo Challenges Only', description: '3rd Campaign Mastery Camo. Have progress? Grab discount. Requires all Moonstone Camo.', price: 'from $9.99' },
    { name: 'Genesis Camo', description: 'Perfect 4th Campaign Camo. Progress discount inside. Only manual, legit farm.', price: 'from $559.99', tag: 'Sold Out' },
    { name: 'Genesis Camo Challenges Only', description: '4th Campaign Mastery Camo. Cheaper if you have progress. Requires all Chroma Flux Camo.', price: 'from $9.99' },
    { name: 'Golden Damascus Camo', description: 'Stand out with 1st WZ Mastery Camo, no sweat required.', price: 'from $19.99', tag: 'Preorder' },
    { name: 'Starglass Camo', description: 'Unlock 2nd WZ Mastery Camo. Discount for your progress. Manual, legit farm only.', price: 'from $9.99', tag: 'Preorder' },
    { name: 'Absolute Zero Camo', description: '3rd WZ Camo. Progress discount inside. Only Legit Matchmaking.', price: 'from $9.99', tag: 'Preorder' },
    { name: 'Absolute Zero Camo Challenges Only', description: '3rd WZ Mastery Camo. Text us for a progress discount. Requires all Starglass Camo.', price: 'from $9.99', tag: 'Preorder' },
    { name: 'Apocalypse Camo', description: 'Paramount 4th WZ Camo. Get it cheaper with progress. Only legit and safe farming.', price: 'from $559.99', tag: 'Sold Out' },
    { name: 'Apocalypse Camo Challenges Only', description: '4th WZ Mastery Camo. Text us for a progress discount. Requires all Absolute Zero Camo.', price: 'from $9.99', tag: 'Preorder' },
    { name: 'Melee Leveling', description: 'Get fully leveled up melee. Account and BP progression. Any knive you want.', price: 'from $27.99' },
    { name: 'Shotguns Leveling', description: 'Get fully leveled up shotgun. Unlock all attachments. Any gun you want.', price: 'from $18.99' },
    { name: 'Assault Rifles Leveling', description: 'Get fully leveled up AR. Unlock all attachments. Any gun you want.', price: 'from $24.49' },
    { name: 'SMGs Leveling', description: 'Get fully leveled up SMG. Unlock all attachments. Any gun you want.', price: 'from $21.99' },
    { name: 'LMG Leveling', description: 'Get fully leveled up LMG. Unlock all attachments. Any weapon you want.', price: 'from $26.99' },
    { name: 'Pistols Leveling', description: 'Get fully leveled up handgun. Unlock all attachments. Any pistol you want.', price: 'from $16.49' },
    { name: 'Sniper Rifles Leveling', description: 'Get fully leveled up SR. Unlock all attachments. Any rifle you want.', price: 'from $23.49' },
    { name: 'Marksman Rifles Leveling', description: 'Get fully leveled up MR. Unlock all attachments. Any rifle you want.', price: 'from $25.99' },
    { name: 'Launchers Leveling', description: 'Get fully leveled up launcher. Unlock all attachments. Any weapon you want.', price: 'from $27.99' },
    { name: 'Unlock All Bundle', description: 'Max out all base weapons. Chance to complete challenges. Get Battle Pass EXP.', price: 'from $209.99' },
    { name: 'Weapons Leveling Bundle', description: 'Max out weapons by category. Earn tons of XP. Save your money.', price: 'from $49.50' },
    { name: 'Infinite Cosmos Blueprint', description: 'STG-44 Assault Rifle skin. Rare Easter Egg reward. Get some Elder Sigils.', price: 'from $99.99' },
    { name: 'Custom order', description: 'Create a custom request for any in-game task, objective, or challenge. Tell us what you need, and we\'ll deliver it.', price: 'Negotiable' }
  ];

  return (
    <GamePage
      title="Call of Duty"
      description="Unlock powerful weapons, rare cosmetics, and fly through your Battle Pass tiers — fast with CoD boosting. Want a higher K/D ratio? We've got you covered."
      services={services}
      icon="/icon-bo7-colored.svg"
    />
  );
}

export default CallOfDuty;
