import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import MarvelRivals from './MarvelRivals.tsx';
import CallOfDuty from './CallOfDuty.tsx';
import Overwatch2 from './Overwatch2.tsx';
import ApexLegends from './ApexLegends.tsx';
import Fellowship from './Fellowship.tsx';
import ArcRaiders from './ArcRaiders.tsx';
import PathOfExile from './PathOfExile.tsx';
import Battlefield6 from './Battlefield6.tsx';
import Diablo4 from './Diablo4.tsx';
import PathOfExile2 from './PathOfExile2.tsx';
import EscapeFromTarkov from './EscapeFromTarkov.tsx';
import Destiny2 from './Destiny2.tsx';
import LastEpoch from './LastEpoch.tsx';
import NewWorld from './NewWorld.tsx';
import DeltaForce from './DeltaForce.tsx';
import ActiveMatter from './ActiveMatter.tsx';
import WorldOfTanks from './WorldOfTanks.tsx';
import SeaOfThieves from './SeaOfThieves.tsx';
import AlbionOnline from './AlbionOnline.tsx';
import ClashRoyale from './ClashRoyale.tsx';
import BrawlStars from './BrawlStars.tsx';
import Roblox from './Roblox.tsx';
import ESO from './ESO.tsx';
import DestinyRising from './DestinyRising.tsx';
import MonsterHunterWilds from './MonsterHunterWilds.tsx';
import EldenRingNightreign from './EldenRingNightreign.tsx';
import LostArk from './LostArk.tsx';
import LeagueOfLegends from './LeagueOfLegends.tsx';
import GenshinImpact from './GenshinImpact.tsx';
import Helldivers2 from './Helldivers2.tsx';
import RainbowSixSiege from './RainbowSixSiege.tsx';
import Valorant from './Valorant.tsx';
import FirstDescendant from './FirstDescendant.tsx';
import Finals from './Finals.tsx';
import ArenaBreakoutInfinite from './ArenaBreakoutInfinite.tsx';
import DuneAwakening from './DuneAwakening.tsx';
import FragPunk from './FragPunk.tsx';
import DiabloImmortal from './DiabloImmortal.tsx';
import FC26 from './FC26.tsx';
import TeamfightTactics from './TeamfightTactics.tsx';
import FreeBoost from './FreeBoost.tsx';
import WorkWithUs from './WorkWithUs.tsx';
import ScrollToTop from './ScrollToTop.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/marvel-rivals" element={<MarvelRivals />} />
        <Route path="/call-of-duty" element={<CallOfDuty />} />
        <Route path="/overwatch-2" element={<Overwatch2 />} />
        <Route path="/apex-legends" element={<ApexLegends />} />
        <Route path="/fellowship" element={<Fellowship />} />
        <Route path="/arc-raiders" element={<ArcRaiders />} />
        <Route path="/path-of-exile" element={<PathOfExile />} />
        <Route path="/battlefield-6" element={<Battlefield6 />} />
        <Route path="/diablo-4" element={<Diablo4 />} />
        <Route path="/path-of-exile-2" element={<PathOfExile2 />} />
        <Route path="/escape-from-tarkov" element={<EscapeFromTarkov />} />
        <Route path="/destiny-2" element={<Destiny2 />} />
        <Route path="/last-epoch" element={<LastEpoch />} />
        <Route path="/new-world" element={<NewWorld />} />
        <Route path="/delta-force" element={<DeltaForce />} />
        <Route path="/active-matter" element={<ActiveMatter />} />
        <Route path="/world-of-tanks" element={<WorldOfTanks />} />
        <Route path="/sea-of-thieves" element={<SeaOfThieves />} />
        <Route path="/albion-online" element={<AlbionOnline />} />
        <Route path="/clash-royale" element={<ClashRoyale />} />
        <Route path="/brawl-stars" element={<BrawlStars />} />
        <Route path="/roblox" element={<Roblox />} />
        <Route path="/eso" element={<ESO />} />
        <Route path="/destiny-rising" element={<DestinyRising />} />
        <Route path="/monster-hunter-wilds" element={<MonsterHunterWilds />} />
        <Route path="/elden-ring-nightreign" element={<EldenRingNightreign />} />
        <Route path="/lost-ark" element={<LostArk />} />
        <Route path="/league-of-legends" element={<LeagueOfLegends />} />
        <Route path="/genshin-impact" element={<GenshinImpact />} />
        <Route path="/helldivers-2" element={<Helldivers2 />} />
        <Route path="/rainbow-six-siege" element={<RainbowSixSiege />} />
        <Route path="/valorant" element={<Valorant />} />
        <Route path="/the-first-descendant" element={<FirstDescendant />} />
        <Route path="/the-finals" element={<Finals />} />
        <Route path="/arena-breakout-infinite" element={<ArenaBreakoutInfinite />} />
        <Route path="/dune-awakening" element={<DuneAwakening />} />
        <Route path="/fragpunk" element={<FragPunk />} />
        <Route path="/diablo-immortal" element={<DiabloImmortal />} />
        <Route path="/fc26" element={<FC26 />} />
        <Route path="/teamfight-tactics" element={<TeamfightTactics />} />
        <Route path="/free-boost" element={<FreeBoost />} />
        <Route path="/work-with-us" element={<WorkWithUs />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
