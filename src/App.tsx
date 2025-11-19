import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, Shield, Zap, Clock, Trophy, ChevronDown, Gamepad2, MessageCircle, CheckCircle, ChevronLeft, ChevronRight, Gift, Video, Play, Monitor, Grid3x3, UserCheck, Rocket, Briefcase, Menu, X, MessageSquare } from 'lucide-react';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showAllGames, setShowAllGames] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);
  const [onlineBoosters, setOnlineBoosters] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<NodeJS.Timeout | null>(null);

  // Generate stable random number based on date (changes every hour)
  useEffect(() => {
    const generateStableRandom = () => {
      const now = new Date();
      const seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate() * 10 + Math.floor(now.getHours() / 2);
      const x = Math.sin(seed) * 10000;
      return x - Math.floor(x);
    };

    const baseCount = 500;
    const range = 200; // 500-700 range
    const stable = Math.floor(baseCount + generateStableRandom() * range);
    setOnlineBoosters(stable);

    // Simulate small fluctuations every 10-15 seconds
    const interval = setInterval(() => {
      setOnlineBoosters(prev => {
        const change = Math.floor(Math.random() * 7) - 3; // -3 to +3
        const newCount = prev + change;
        return Math.max(500, Math.min(700, newCount)); // Keep within 500-700
      });
    }, 12000 + Math.random() * 6000); // 12-18 seconds

    return () => clearInterval(interval);
  }, []);

  const reviews = [
    {
      initials: 'F',
      name: 'Fernymx',
      text: 'Great booster! Friendly, quick completion, would happily use again!',
      time: '4 hours ago'
    },
    {
      initials: 'K',
      name: 'Kore',
      text: 'Safe and fast, totally recommend',
      time: '12 hours ago'
    },
    {
      initials: 'P',
      name: 'Prot3ct',
      text: 'Love this site',
      time: '2 days ago'
    },
    {
      initials: 'R',
      name: 'Renni',
      text: 'Only service I will endorse. Fast, reliable and accessible',
      time: '5 days ago'
    },
    {
      initials: 'S',
      name: 'SkaDI',
      text: 'Love using this service for things I either can\'t complete or require extra fireteam members',
      time: '2 weeks ago'
    },
    {
      initials: 'S',
      name: 'Sona',
      text: 'Easy going and good communication!!!',
      time: '3 weeks ago'
    },
    {
      initials: 'V',
      name: 'Venom',
      text: '100% Legit, these guys are cracked. The absolute best players can be found here!',
      time: '1 month ago'
    },
    {
      initials: 'A',
      name: 'Ariand',
      text: 'I highly recommend this service. It\'s very quick and simple',
      time: '2 months ago'
    }
  ];

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const visibleReviews = isMobile ? 1 : 4;
  const maxSlides = reviews.length - visibleReviews;

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % maxSlides);
  };

  // How It Works animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting);
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
      setActiveStep(null);
      return;
    }

    const runAnimation = () => {
      let currentIndex = 0;

      const animateNext = () => {
        if (currentIndex < 4) {
          setActiveStep(currentIndex + 1);
          currentIndex++;
          animationRef.current = setTimeout(animateNext, 1500);
        } else {
          currentIndex = 0;
          animationRef.current = setTimeout(animateNext, 500);
        }
      };

      animateNext();
    };

    runAnimation();

    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, [isInView]);

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + maxSlides) % maxSlides);
  };

  const games = [
    'Marvel Rivals',
    'Overwatch 2',
    'Apex Legends',
    'Fellowship',
    'Arc Raiders',
    'Path of Exile',
    'Battlefield 6',
    'Diablo 4',
    'Path of Exile 2',
    'Escape from Tarkov',
    'Destiny 2',
    'Call of Duty',
    'Last Epoch',
    'New World',
    'Delta Force',
    'Active Matter',
    'World of Tanks',
    'Sea of Thieves',
    'Albion Online',
    'Clash Royale',
    'Brawl Stars',
    'Roblox',
    'The Elder Scrolls Online',
    'Destiny Rising',
    'Monster Hunter Wilds',
    'Elden Ring Nightreign',
    'Lost Ark',
    'League of Legends',
    'Genshin Impact',
    'Helldivers 2',
    'Rainbow Six Siege',
    'Valorant',
    'The First Descendant',
    'The Finals',
    'Arena Breakout Infinite',
    'Dune Awaking',
    'FragPunk',
    'Teamfight Tactics',
    'Diablo Immortal',
    'FC26'
  ];

  const filteredGames = games.filter(game =>
    game.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-chatgpt-bg text-chatgpt-text">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-chatgpt-bg/80 backdrop-blur-md border-b border-chatgpt-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4">
          <div className="flex items-center justify-between gap-3">
            <Link to="/" className="inline-flex items-center gap-2 group">
              <img src="/rocket.png" alt="Stellar Coach" className="w-7 h-7 md:w-8 md:h-8 group-hover:scale-110 transition-transform duration-200" />
              <span className="text-base md:text-xl font-light tracking-tight text-chatgpt-text">Stellar Coach</span>
            </Link>

            {/* Navigation Links - Desktop */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              <a
                href="https://discord.gg/stellarcoach"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-chatgpt-text-secondary hover:text-chatgpt-text transition-colors"
              >
                <img
                  src="/discord.png"
                  alt="Discord"
                  className="w-4 h-4 brightness-0 invert opacity-70"
                />
                Discord
              </a>
              <Link
                to="/work-with-us"
                className="flex items-center gap-2 text-sm text-chatgpt-text-secondary hover:text-chatgpt-text transition-colors"
              >
                <Briefcase className="w-4 h-4" />
                Work with us
              </Link>
              <Link
                to="/free-boost"
                className="flex items-center gap-2 text-sm text-chatgpt-text-secondary hover:text-chatgpt-text transition-colors"
              >
                <Gift className="w-4 h-4" />
                Free Boost
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-chatgpt-text hover:text-chatgpt-accent transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-chatgpt-border bg-chatgpt-bg/95 backdrop-blur-md">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3">
              <a
                href="https://discord.gg/stellarcoach"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 bg-chatgpt-bg-light border border-chatgpt-border rounded-md text-sm text-chatgpt-text hover:bg-chatgpt-bg-hover transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <img
                  src="/discord.png"
                  alt="Discord"
                  className="w-4 h-4 brightness-0 invert opacity-70"
                />
                Discord
              </a>
              <Link
                to="/work-with-us"
                className="flex items-center gap-3 px-4 py-3 bg-chatgpt-bg-light border border-chatgpt-border rounded-md text-sm text-chatgpt-text hover:bg-chatgpt-bg-hover transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Briefcase className="w-4 h-4" />
                Work with us
              </Link>
              <Link
                to="/free-boost"
                className="flex items-center gap-3 px-4 py-3 bg-chatgpt-bg-light border border-chatgpt-border rounded-md text-sm text-chatgpt-text hover:bg-chatgpt-bg-hover transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Gift className="w-4 h-4" />
                Free Boost
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative w-full mx-auto px-6 pt-24 pb-16 overflow-hidden">
        {/* Ambient Glow Effects */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top Left Glow */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-chatgpt-accent/20 rounded-full blur-[120px] opacity-50"></div>
          {/* Top Right Glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-chatgpt-accent-secondary/20 rounded-full blur-[120px] opacity-50"></div>
          {/* Center Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-chatgpt-accent/10 rounded-full blur-[150px] opacity-60"></div>
        </div>

        {/* Main Content */}
        <div className="relative max-w-7xl mx-auto text-center space-y-8 z-10">

          {/* Online Boosters Pill */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2 md:py-2.5 bg-chatgpt-bg-light border border-chatgpt-accent/30 rounded-full">
              <div className="relative flex items-center">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-chatgpt-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-chatgpt-accent"></span>
                </span>
              </div>
              <span className="text-xs md:text-sm text-chatgpt-text font-light whitespace-nowrap">
                24/7 Availability  •  <span className="font-normal gradient-accent-text">{onlineBoosters}</span> Online Boosters
              </span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tight leading-tight px-2">
            Get <span className="bg-gradient-to-r from-chatgpt-accent to-chatgpt-accent-secondary bg-clip-text text-transparent">items, currency, and progression</span>{' '}
            faster, safer, and without wasting time
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-chatgpt-text-secondary font-light tracking-wide px-2">
            Get support by pro players for any in-game tasks you can't or don't want to handle yourself — items, levels, quests, challenges and more.
          </p>

          {/* Social Proof - Reviews Badge */}
          <a
            href="https://www.reviews.io/company-reviews/store/levelupper.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-wrap items-center justify-center gap-2 md:gap-3 hover:opacity-80 transition-opacity mx-auto px-2"
          >
            <img src="/download.svg" alt="LevelUpper" className="w-24 h-8 md:w-32 md:h-10" />
            <span className="text-xs md:text-sm font-light text-chatgpt-text-secondary">Payment Partner</span>
            <div className="hidden sm:block w-px h-6 bg-chatgpt-border"></div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-4 h-4 md:w-5 md:h-5 fill-chatgpt-accent text-chatgpt-accent" />
              ))}
            </div>
            <div className="flex flex-col">
              <span className="text-xs md:text-sm font-semibold text-chatgpt-text leading-tight">Based on <span className="text-chatgpt-accent">1679 reviews</span></span>
            </div>
            <img src="/reviewsio-logo1.BdH_nPMt (1).svg" alt="Reviews.io" className="w-20 h-4 md:w-24 md:h-5" />
          </a>

          {/* Search Bar */}
          <div className="pt-8">
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-chatgpt-text-muted" />
              <input
                type="text"
                placeholder="Search for a game..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-chatgpt-bg-light border border-chatgpt-border rounded-md py-4 pl-12 pr-4 text-base text-chatgpt-text placeholder-chatgpt-text-muted focus:outline-none focus:border-chatgpt-text-muted transition-colors"
              />
            </div>
          </div>

          {/* Games List */}
          <div className="pt-12 pb-16">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mx-auto">
              {(searchQuery ? filteredGames : showAllGames ? filteredGames : filteredGames.slice(0, 15)).map((game) => {
                const gameRoutes: Record<string, string> = {
                  'Marvel Rivals': '/marvel-rivals',
                  'Call of Duty': '/call-of-duty',
                  'Overwatch 2': '/overwatch-2',
                  'Apex Legends': '/apex-legends',
                  'Fellowship': '/fellowship',
                  'Arc Raiders': '/arc-raiders',
                  'Path of Exile': '/path-of-exile',
                  'Battlefield 6': '/battlefield-6',
                  'Diablo 4': '/diablo-4',
                  'Path of Exile 2': '/path-of-exile-2',
                  'Escape from Tarkov': '/escape-from-tarkov',
                  'Destiny 2': '/destiny-2',
                  'Last Epoch': '/last-epoch',
                  'New World': '/new-world',
                  'Delta Force': '/delta-force',
                  'Active Matter': '/active-matter',
                  'World of Tanks': '/world-of-tanks',
                  'Sea of Thieves': '/sea-of-thieves',
                  'Albion Online': '/albion-online',
                  'Clash Royale': '/clash-royale',
                  'Brawl Stars': '/brawl-stars',
                  'Roblox': '/roblox',
                  'ESO': '/eso',
                  'The Elder Scrolls Online': '/eso',
                  'Destiny Rising': '/destiny-rising',
                  'Monster Hunter Wilds': '/monster-hunter-wilds',
                  'Elden Ring Nightreign': '/elden-ring-nightreign',
                  'Lost Ark': '/lost-ark',
                  'League of Legends': '/league-of-legends',
                  'Genshin Impact': '/genshin-impact',
                  'Helldivers 2': '/helldivers-2',
                  'Rainbow Six Siege': '/rainbow-six-siege',
                  'Valorant': '/valorant',
                  'The First Descendant': '/the-first-descendant',
                  'The Finals': '/the-finals',
                  'Arena Breakout Infinite': '/arena-breakout-infinite',
                  'Dune Awaking': '/dune-awakening',
                  'FragPunk': '/fragpunk',
                  'Diablo Immortal': '/diablo-immortal',
                  'FC26': '/fc26',
                  'Teamfight Tactics': '/teamfight-tactics'
                };

                const gameIcons: Record<string, string> = {
                  'Marvel Rivals': '/icon-marvel-rivals-colored.svg',
                  'Call of Duty': '/icon-bo7-colored.svg',
                  'Overwatch 2': '/icon-overwatch-colored.svg',
                  'Apex Legends': '/icon-apex-legends-colored.svg',
                  'Fellowship': '/icon-fellowship-colored.svg',
                  'Arc Raiders': '/icon-arc-raiders-colored.svg',
                  'Path of Exile': '/icon-poe-colored.svg',
                  'Battlefield 6': '/icon-bf6-colored.svg',
                  'Diablo 4': '/icon-diablo-4-colored.svg',
                  'Path of Exile 2': '/icon-poe-2-colored.svg',
                  'Escape from Tarkov': '/icon-escape-from-tarkov-colored.svg',
                  'Destiny 2': '/icon-destiny-2-colored.svg',
                  'Last Epoch': '/icon-last-epoch-colored.svg',
                  'New World': '/icon-new-world-colored.svg',
                  'Delta Force': '/icon-delta-force-colored.svg',
                  'Active Matter': '/active_matter.png',
                  'World of Tanks': '/icon-world-of-tanks-colored.svg',
                  'Sea of Thieves': '/icon-sea-of-thieves-colored.svg',
                  'Albion Online': '/icon-albion-online-colored.svg',
                  'Clash Royale': '/icon-clash-royale-colored.svg',
                  'Brawl Stars': '/icon-brawl-stars-colored.svg',
                  'Clash of Clans': '/icon-clash-of-clans-colored.svg',
                  'Roblox': '/roblox.webp',
                  'The Elder Scrolls Online': '/icon-eso-colored.svg',
                  'Destiny Rising': '/icon-destiny-rising-colored.svg',
                  'Monster Hunter Wilds': '/icon-monster-hunter-wilds-colored.svg',
                  'Elden Ring Nightreign': '/icon-elden-ring-nightreign-colored.svg',
                  'Lost Ark': '/icon-lost-ark-colored.svg',
                  'League of Legends': '/icon-league-of-legends-colored.svg',
                  'Genshin Impact': '/icon-genshin-impact-colored.svg',
                  'Helldivers 2': '/icon-helldivers-colored.svg',
                  'Rainbow Six Siege': '/icon-rainbow-six-siege-colored.svg',
                  'Valorant': '/icon-valorant-colored.svg',
                  'The First Descendant': '/icon-the-first-descendant-colored.svg',
                  'The Finals': '/icon-finals-colored.svg',
                  'Arena Breakout Infinite': '/icon-arena-breakout-infinite-colored.svg',
                  'Dune Awaking': '/icon-dune-awakening-colored.svg',
                  'FragPunk': '/icon-fragpunk-colored.svg',
                  'Teamfight Tactics': '/teamfight-tactics-logo-png.png',
                  'Diablo Immortal': '/icon-diablo-immortal-colored.svg',
                  'FC26': '/FC26.svg'
                };

                const route = gameRoutes[game];
                const icon = gameIcons[game];
                const GameButton = route ? Link : 'button';
                const extraProps = route ? { to: route } : {};

                return (
                  <GameButton
                    key={game}
                    className="py-4 px-4 bg-chatgpt-bg-light border border-chatgpt-border rounded-md text-sm font-light tracking-wide text-chatgpt-text hover:bg-chatgpt-bg-hover hover:border-chatgpt-text-muted transition-all duration-200 flex flex-col items-center gap-2"
                    {...extraProps}
                  >
                    {icon && (
                      <img src={icon} alt={game} className="w-8 h-8 object-contain" />
                    )}
                    <span className="text-center">{game}</span>
                  </GameButton>
                );
              })}
            </div>
            {filteredGames.length === 0 && (
              <p className="text-chatgpt-text-muted text-sm mt-8">No games found</p>
            )}
            {!searchQuery && filteredGames.length > 15 && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={() => setShowAllGames(!showAllGames)}
                  className="flex items-center gap-2 px-6 py-3 bg-chatgpt-bg-light border border-chatgpt-border rounded-md text-sm font-light text-chatgpt-text hover:bg-chatgpt-bg-hover hover:border-chatgpt-text-muted transition-all duration-200"
                >
                  <Gamepad2 className="w-4 h-4" />
                  {showAllGames ? 'Show Less' : 'Show More Games'}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" ref={sectionRef} className="relative max-w-7xl mx-auto px-6 pb-32 overflow-hidden">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-center mb-4">
            How It Works
          </h2>
          <p className="text-lg text-chatgpt-text-secondary text-center mb-20">
            Get started in minutes with our simple four-step process
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Step 1 */}
            <div className="relative">
              {/* Connector Line */}
              <div className="hidden lg:block absolute top-20 left-full w-6 h-0.5 z-0">
                <div className="w-full h-full bg-chatgpt-border">
                  <div
                    className={`h-full bg-gradient-to-r from-chatgpt-accent to-chatgpt-accent-secondary transition-all duration-700 ${
                      activeStep === 1 ? 'w-full' : 'w-0'
                    }`}
                  ></div>
                </div>
              </div>

              <div
                className={`relative p-6 rounded-2xl bg-chatgpt-bg-light border transition-all duration-500 h-full flex items-center gap-6 ${
                  activeStep === 1
                    ? 'border-chatgpt-accent/50 shadow-lg shadow-chatgpt-accent/20 scale-[1.02]'
                    : 'border-chatgpt-border'
                }`}
              >
                {/* Glow Effect */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br transition-all duration-500 pointer-events-none ${
                    activeStep === 1
                      ? 'from-chatgpt-accent/10 to-chatgpt-accent-secondary/10'
                      : 'from-chatgpt-accent/0 to-chatgpt-accent-secondary/0'
                  }`}
                ></div>

                {/* Step Number */}
                <div className="absolute -top-3 -left-3 z-10">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-base border-4 border-chatgpt-bg transition-all duration-500 ${
                      activeStep === 1
                        ? 'bg-gradient-to-br from-chatgpt-accent to-chatgpt-accent-secondary text-white shadow-lg shadow-chatgpt-accent/50'
                        : 'bg-chatgpt-bg-light text-chatgpt-text-muted'
                    }`}
                  >
                    1
                  </div>
                </div>

                {/* Icon */}
                <div className="relative flex-shrink-0">
                  <div
                    className={`relative z-10 w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-500 border-2 ${
                      activeStep === 1
                        ? 'bg-gradient-to-br from-chatgpt-accent/30 to-chatgpt-accent-secondary/30 border-chatgpt-accent/50 shadow-lg shadow-chatgpt-accent/30'
                        : 'bg-chatgpt-bg border-chatgpt-border'
                    }`}
                  >
                    <Grid3x3
                      className={`w-7 h-7 transition-all duration-500 ${
                        activeStep === 1
                          ? 'text-chatgpt-accent scale-110'
                          : 'text-chatgpt-text-muted'
                      }`}
                    />
                  </div>
                  <div
                    className={`absolute inset-0 rounded-xl blur-xl transition-all duration-500 ${
                      activeStep === 1
                        ? 'bg-chatgpt-accent/30'
                        : 'bg-transparent'
                    }`}
                  ></div>
                </div>

                {/* Content */}
                <div className="relative z-10 text-left flex-1">
                  <h3
                    className={`text-lg font-normal mb-2 transition-colors duration-500 ${
                      activeStep === 1
                        ? 'text-chatgpt-text'
                        : 'text-chatgpt-text-secondary'
                    }`}
                  >
                    Choose Your Game & Service
                  </h3>
                  <p
                    className={`text-sm leading-relaxed transition-colors duration-500 ${
                      activeStep === 1
                        ? 'text-chatgpt-text-secondary'
                        : 'text-chatgpt-text-muted'
                    }`}
                  >
                    Browse our catalog, pick your game, and select the service that fits your goals.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              {/* Connector Line */}
              <div className="hidden lg:block absolute top-20 left-full w-6 h-0.5 z-0">
                <div className="w-full h-full bg-chatgpt-border">
                  <div
                    className={`h-full bg-gradient-to-r from-chatgpt-accent to-chatgpt-accent-secondary transition-all duration-700 ${
                      activeStep === 2 ? 'w-full' : 'w-0'
                    }`}
                  ></div>
                </div>
              </div>

              <div
                className={`relative p-6 rounded-2xl bg-chatgpt-bg-light border transition-all duration-500 h-full flex items-center gap-6 ${
                  activeStep === 2
                    ? 'border-chatgpt-accent/50 shadow-lg shadow-chatgpt-accent/20 scale-[1.02]'
                    : 'border-chatgpt-border'
                }`}
              >
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br transition-all duration-500 pointer-events-none ${
                    activeStep === 2
                      ? 'from-chatgpt-accent/10 to-chatgpt-accent-secondary/10'
                      : 'from-chatgpt-accent/0 to-chatgpt-accent-secondary/0'
                  }`}
                ></div>

                <div className="absolute -top-3 -left-3 z-10">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-base border-4 border-chatgpt-bg transition-all duration-500 ${
                      activeStep === 2
                        ? 'bg-gradient-to-br from-chatgpt-accent to-chatgpt-accent-secondary text-white shadow-lg shadow-chatgpt-accent/50'
                        : 'bg-chatgpt-bg-light text-chatgpt-text-muted'
                    }`}
                  >
                    2
                  </div>
                </div>

                <div className="relative flex-shrink-0">
                  <div
                    className={`relative z-10 w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-500 border-2 ${
                      activeStep === 2
                        ? 'bg-gradient-to-br from-chatgpt-accent/30 to-chatgpt-accent-secondary/30 border-chatgpt-accent/50 shadow-lg shadow-chatgpt-accent/30'
                        : 'bg-chatgpt-bg border-chatgpt-border'
                    }`}
                  >
                    <MessageCircle
                      className={`w-7 h-7 transition-all duration-500 ${
                        activeStep === 2
                          ? 'text-chatgpt-accent scale-110'
                          : 'text-chatgpt-text-muted'
                      }`}
                    />
                  </div>
                  <div
                    className={`absolute inset-0 rounded-xl blur-xl transition-all duration-500 ${
                      activeStep === 2
                        ? 'bg-chatgpt-accent/30'
                        : 'bg-transparent'
                    }`}
                  ></div>
                </div>

                <div className="relative z-10 text-left flex-1">
                  <h3
                    className={`text-lg font-normal mb-2 transition-colors duration-500 ${
                      activeStep === 2
                        ? 'text-chatgpt-text'
                        : 'text-chatgpt-text-secondary'
                    }`}
                  >
                    Contact Us
                  </h3>
                  <p
                    className={`text-sm leading-relaxed transition-colors duration-500 ${
                      activeStep === 2
                        ? 'text-chatgpt-text-secondary'
                        : 'text-chatgpt-text-muted'
                    }`}
                  >
                    Reach out to confirm details and pricing — once everything is agreed, you'll proceed with payment.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              {/* Connector Line */}
              <div className="hidden lg:block absolute top-20 left-full w-6 h-0.5 z-0">
                <div className="w-full h-full bg-chatgpt-border">
                  <div
                    className={`h-full bg-gradient-to-r from-chatgpt-accent to-chatgpt-accent-secondary transition-all duration-700 ${
                      activeStep === 3 ? 'w-full' : 'w-0'
                    }`}
                  ></div>
                </div>
              </div>

              <div
                className={`relative p-6 rounded-2xl bg-chatgpt-bg-light border transition-all duration-500 h-full flex items-center gap-6 ${
                  activeStep === 3
                    ? 'border-chatgpt-accent/50 shadow-lg shadow-chatgpt-accent/20 scale-[1.02]'
                    : 'border-chatgpt-border'
                }`}
              >
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br transition-all duration-500 pointer-events-none ${
                    activeStep === 3
                      ? 'from-chatgpt-accent/10 to-chatgpt-accent-secondary/10'
                      : 'from-chatgpt-accent/0 to-chatgpt-accent-secondary/0'
                  }`}
                ></div>

                <div className="absolute -top-3 -left-3 z-10">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-base border-4 border-chatgpt-bg transition-all duration-500 ${
                      activeStep === 3
                        ? 'bg-gradient-to-br from-chatgpt-accent to-chatgpt-accent-secondary text-white shadow-lg shadow-chatgpt-accent/50'
                        : 'bg-chatgpt-bg-light text-chatgpt-text-muted'
                    }`}
                  >
                    3
                  </div>
                </div>

                <div className="relative flex-shrink-0">
                  <div
                    className={`relative z-10 w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-500 border-2 ${
                      activeStep === 3
                        ? 'bg-gradient-to-br from-chatgpt-accent/30 to-chatgpt-accent-secondary/30 border-chatgpt-accent/50 shadow-lg shadow-chatgpt-accent/30'
                        : 'bg-chatgpt-bg border-chatgpt-border'
                    }`}
                  >
                    <UserCheck
                      className={`w-7 h-7 transition-all duration-500 ${
                        activeStep === 3
                          ? 'text-chatgpt-accent scale-110'
                          : 'text-chatgpt-text-muted'
                      }`}
                    />
                  </div>
                  <div
                    className={`absolute inset-0 rounded-xl blur-xl transition-all duration-500 ${
                      activeStep === 3
                        ? 'bg-chatgpt-accent/30'
                        : 'bg-transparent'
                    }`}
                  ></div>
                </div>

                <div className="relative z-10 text-left flex-1">
                  <h3
                    className={`text-lg font-normal mb-2 transition-colors duration-500 ${
                      activeStep === 3
                        ? 'text-chatgpt-text'
                        : 'text-chatgpt-text-secondary'
                    }`}
                  >
                    Get Matched With a Pro
                  </h3>
                  <p
                    className={`text-sm leading-relaxed transition-colors duration-500 ${
                      activeStep === 3
                        ? 'text-chatgpt-text-secondary'
                        : 'text-chatgpt-text-muted'
                    }`}
                  >
                    We'll assign a verified, ID-checked booster or coach who starts working on your order right away.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div
                className={`relative p-6 rounded-2xl bg-chatgpt-bg-light border transition-all duration-500 h-full flex items-center gap-6 ${
                  activeStep === 4
                    ? 'border-chatgpt-accent/50 shadow-lg shadow-chatgpt-accent/20 scale-[1.02]'
                    : 'border-chatgpt-border'
                }`}
              >
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br transition-all duration-500 pointer-events-none ${
                    activeStep === 4
                      ? 'from-chatgpt-accent/10 to-chatgpt-accent-secondary/10'
                      : 'from-chatgpt-accent/0 to-chatgpt-accent-secondary/0'
                  }`}
                ></div>

                <div className="absolute -top-3 -left-3 z-10">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-base border-4 border-chatgpt-bg transition-all duration-500 ${
                      activeStep === 4
                        ? 'bg-gradient-to-br from-chatgpt-accent to-chatgpt-accent-secondary text-white shadow-lg shadow-chatgpt-accent/50'
                        : 'bg-chatgpt-bg-light text-chatgpt-text-muted'
                    }`}
                  >
                    4
                  </div>
                </div>

                <div className="relative flex-shrink-0">
                  <div
                    className={`relative z-10 w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-500 border-2 ${
                      activeStep === 4
                        ? 'bg-gradient-to-br from-chatgpt-accent/30 to-chatgpt-accent-secondary/30 border-chatgpt-accent/50 shadow-lg shadow-chatgpt-accent/30'
                        : 'bg-chatgpt-bg border-chatgpt-border'
                    }`}
                  >
                    <Trophy
                      className={`w-7 h-7 transition-all duration-500 ${
                        activeStep === 4
                          ? 'text-chatgpt-accent scale-110'
                          : 'text-chatgpt-text-muted'
                      }`}
                    />
                  </div>
                  <div
                    className={`absolute inset-0 rounded-xl blur-xl transition-all duration-500 ${
                      activeStep === 4
                        ? 'bg-chatgpt-accent/30'
                        : 'bg-transparent'
                    }`}
                  ></div>
                </div>

                <div className="relative z-10 text-left flex-1">
                  <h3
                    className={`text-lg font-normal mb-2 transition-colors duration-500 ${
                      activeStep === 4
                        ? 'text-chatgpt-text'
                        : 'text-chatgpt-text-secondary'
                    }`}
                  >
                    Enjoy Fast Results
                  </h3>
                  <p
                    className={`text-sm leading-relaxed transition-colors duration-500 ${
                      activeStep === 4
                        ? 'text-chatgpt-text-secondary'
                        : 'text-chatgpt-text-muted'
                    }`}
                  >
                    Track progress and get your rewards effortlessly — no grind, no stress, just results.
                  </p>
                </div>
              </div>
            </div>
          </div>
      </section>

      {/* Features Section */}
      <section id="premium-benefits" className="max-w-7xl mx-auto px-6 pb-32">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-center mb-3">
            Premium Benefits
          </h2>
          <p className="text-chatgpt-text-secondary text-center mb-16 text-lg font-light">
            Additional features included with your order
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md p-8 hover:bg-chatgpt-bg-hover transition-colors duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent/20 to-chatgpt-accent-secondary/20 rounded-md flex items-center justify-center mb-5">
                <Shield className="w-6 h-6 text-chatgpt-accent" />
              </div>
              <h3 className="text-lg font-normal text-chatgpt-text mb-3">
                Secure & Safe
              </h3>
              <p className="text-sm text-chatgpt-text-secondary leading-relaxed">
                Account protection is our top priority. Every service uses VPN security and offline mode when available.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md p-8 hover:bg-chatgpt-bg-hover transition-colors duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent/20 to-chatgpt-accent-secondary/20 rounded-md flex items-center justify-center mb-5">
                <Zap className="w-6 h-6 text-chatgpt-accent" />
              </div>
              <h3 className="text-lg font-normal text-chatgpt-text mb-3">
                Fast Delivery
              </h3>
              <p className="text-sm text-chatgpt-text-secondary leading-relaxed">
                Quick order fulfillment with our elite team of expert players ready to assist around the clock.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md p-8 hover:bg-chatgpt-bg-hover transition-colors duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent/20 to-chatgpt-accent-secondary/20 rounded-md flex items-center justify-center mb-5">
                <Clock className="w-6 h-6 text-chatgpt-accent" />
              </div>
              <h3 className="text-lg font-normal text-chatgpt-text mb-3">
                Live Support
              </h3>
              <p className="text-sm text-chatgpt-text-secondary leading-relaxed">
                Receive immediate help from our dedicated support staff. Available at every stage of your journey.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md p-8 hover:bg-chatgpt-bg-hover transition-colors duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent/20 to-chatgpt-accent-secondary/20 rounded-md flex items-center justify-center mb-5">
                <Trophy className="w-6 h-6 text-chatgpt-accent" />
              </div>
              <h3 className="text-lg font-normal text-chatgpt-text mb-3">
                Pro Players
              </h3>
              <p className="text-sm text-chatgpt-text-secondary leading-relaxed">
                Every booster is a certified top-tier player with documented success and outstanding performance.
              </p>
            </div>

            {/* Feature 5 - Cashback */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md p-8 hover:bg-chatgpt-bg-hover transition-colors duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent/20 to-chatgpt-accent-secondary/20 rounded-md flex items-center justify-center mb-5">
                <Gift className="w-6 h-6 text-chatgpt-accent" />
              </div>
              <h3 className="text-lg font-normal text-chatgpt-text mb-3">
                3-10% Cashback
              </h3>
              <p className="text-sm text-chatgpt-text-secondary leading-relaxed">
                Receive cashback on every purchase. Redeem it to unlock lootboxes containing Accounts, Skins, and exclusive rewards!
              </p>
            </div>

            {/* Feature 6 - Livestream */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md p-8 hover:bg-chatgpt-bg-hover transition-colors duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent/20 to-chatgpt-accent-secondary/20 rounded-md flex items-center justify-center mb-5">
                <Video className="w-6 h-6 text-chatgpt-accent" />
              </div>
              <h3 className="text-lg font-normal text-chatgpt-text mb-3">
                Livestream
              </h3>
              <p className="text-sm text-chatgpt-text-secondary leading-relaxed">
                Watch your booster in action with live streaming of each match throughout the entire service process.
              </p>
            </div>

            {/* Feature 7 - Instant Start */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md p-8 hover:bg-chatgpt-bg-hover transition-colors duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent/20 to-chatgpt-accent-secondary/20 rounded-md flex items-center justify-center mb-5">
                <Play className="w-6 h-6 text-chatgpt-accent" />
              </div>
              <h3 className="text-lg font-normal text-chatgpt-text mb-3">
                Instant Start
              </h3>
              <p className="text-sm text-chatgpt-text-secondary leading-relaxed">
                Begin your boost immediately once payment is confirmed. No waiting, no delays — just immediate action.
              </p>
            </div>

            {/* Feature 8 - Multiplatform */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md p-8 hover:bg-chatgpt-bg-hover transition-colors duration-200">
              <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent/20 to-chatgpt-accent-secondary/20 rounded-md flex items-center justify-center mb-5">
                <Monitor className="w-6 h-6 text-chatgpt-accent" />
              </div>
              <h3 className="text-lg font-normal text-chatgpt-text mb-3">
                Multiplatform Support
              </h3>
              <p className="text-sm text-chatgpt-text-secondary leading-relaxed">
                PC, PlayStation, Xbox, Mobile — full compatibility with all major gaming platforms for smooth service delivery.
              </p>
            </div>
          </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="max-w-7xl mx-auto px-6 pb-32">
        <h2 className="text-3xl md:text-4xl font-light tracking-tight text-center mb-3">
          Verified experiences from real players
        </h2>
        <p className="text-chatgpt-text-secondary text-center mb-16 text-lg font-light">
          Honest reviews from users who completed their orders safely and successfully.
        </p>
        <div className="relative px-6">
            {/* Review Slider */}
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentReview * (100 / visibleReviews)}%)` }}
              >
                {reviews.map((review, index) => (
                  <div key={index} className="w-full md:w-1/4 flex-shrink-0 px-3">
                    <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md p-6 md:p-8 aspect-square flex flex-col relative">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-chatgpt-accent to-chatgpt-accent-secondary flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-medium text-sm">{review.name.slice(0, 2).toUpperCase()}</span>
                        </div>
                        <div className="flex flex-col flex-1">
                          <p className="text-chatgpt-text font-normal text-base">{review.name}</p>
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-chatgpt-accent text-chatgpt-accent" />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 mb-4">
                        <CheckCircle className="w-3.5 h-3.5 text-chatgpt-accent" />
                        <p className="gradient-accent-text text-xs font-normal">Verified Customer</p>
                      </div>
                      <p className="text-chatgpt-text-secondary leading-relaxed text-sm flex-grow overflow-hidden">
                        {review.text}
                      </p>
                      <div className="text-chatgpt-text-muted text-xs text-right mt-4">
                        {review.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevReview}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-10 h-10 bg-chatgpt-bg-light border border-chatgpt-border rounded-full flex items-center justify-center hover:bg-chatgpt-bg-hover transition-colors z-10"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5 text-chatgpt-text" />
            </button>
            <button
              onClick={nextReview}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 w-10 h-10 bg-chatgpt-bg-light border border-chatgpt-border rounded-full flex items-center justify-center hover:bg-chatgpt-bg-hover transition-colors z-10"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5 text-chatgpt-text" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {[...Array(maxSlides)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReview(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentReview
                      ? 'w-8 bg-gradient-to-r from-chatgpt-accent to-chatgpt-accent-secondary'
                      : 'bg-chatgpt-border hover:bg-chatgpt-text-muted'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="max-w-7xl mx-auto px-6 pb-32">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-center mb-16">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {/* FAQ 1 */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md overflow-hidden transition-all duration-300">
              <button
                onClick={() => setOpenFaq(openFaq === 0 ? null : 0)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-chatgpt-bg-hover transition-colors duration-200"
              >
                <span className="text-chatgpt-text font-normal">What is boosting?</span>
                <ChevronDown className={`w-5 h-5 text-chatgpt-text-muted transition-transform duration-300 ${openFaq === 0 ? 'rotate-180' : ''}`} />
              </button>
              <div className={`transition-all duration-300 ease-in-out ${openFaq === 0 ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="px-8 pb-6">
                  <p className="text-chatgpt-text-secondary leading-relaxed">
                    Boosting is simply getting help from skilled players to complete difficult or time-consuming in-game tasks. Our pros handle the grind, challenges, and skill-checks you don't want to deal with — so you can enjoy the rewards and play the game the way you want.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ 2 */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md overflow-hidden transition-all duration-300">
              <button
                onClick={() => setOpenFaq(openFaq === 1 ? null : 1)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-chatgpt-bg-hover transition-colors duration-200"
              >
                <span className="text-chatgpt-text font-normal">Why buy boosting?</span>
                <ChevronDown className={`w-5 h-5 text-chatgpt-text-muted transition-transform duration-300 ${openFaq === 1 ? 'rotate-180' : ''}`} />
              </button>
              <div className={`transition-all duration-300 ease-in-out ${openFaq === 1 ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="px-8 pb-6">
                  <p className="text-chatgpt-text-secondary leading-relaxed">
                    Many players don't have enough free time to level up, farm rewards, or push through hard challenges — work, studies, and responsibilities get in the way. Boosting lets you skip the grind and still get the items, ranks, and exclusive rewards you want. You save time, avoid stress, and never need to rely on random teammates. A skilled pro handles the hard part for you, and you enjoy the results instantly.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ 3 */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md overflow-hidden transition-all duration-300">
              <button
                onClick={() => setOpenFaq(openFaq === 2 ? null : 2)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-chatgpt-bg-hover transition-colors duration-200"
              >
                <span className="text-chatgpt-text font-normal">How is the boosting service done?</span>
                <ChevronDown className={`w-5 h-5 text-chatgpt-text-muted transition-transform duration-300 ${openFaq === 2 ? 'rotate-180' : ''}`} />
              </button>
              <div className={`transition-all duration-300 ease-in-out ${openFaq === 2 ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="px-8 pb-6">
                  <p className="text-chatgpt-text-secondary leading-relaxed">
                    All services are completed manually by our verified pro players using only legitimate gameplay. Every booster passes a strict identity check and a long trial period before joining our team. No bots, cheats, or third-party tools are ever used. We monitor each order to ensure full safety, privacy, and 100% anonymity throughout the process.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ 4 */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md overflow-hidden transition-all duration-300">
              <button
                onClick={() => setOpenFaq(openFaq === 3 ? null : 3)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-chatgpt-bg-hover transition-colors duration-200"
              >
                <span className="text-chatgpt-text font-normal">How long does it take to complete my boost?</span>
                <ChevronDown className={`w-5 h-5 text-chatgpt-text-muted transition-transform duration-300 ${openFaq === 3 ? 'rotate-180' : ''}`} />
              </button>
              <div className={`transition-all duration-300 ease-in-out ${openFaq === 3 ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="px-8 pb-6">
                  <p className="text-chatgpt-text-secondary leading-relaxed">
                    Most orders start instantly and are finished within a single gaming session. Tasks that depend on RNG or long grinds may take longer, but we keep you updated and notify you the moment your order is completed.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ 5 */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md overflow-hidden transition-all duration-300">
              <button
                onClick={() => setOpenFaq(openFaq === 4 ? null : 4)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-chatgpt-bg-hover transition-colors duration-200"
              >
                <span className="text-chatgpt-text font-normal">Is boosting safe?</span>
                <ChevronDown className={`w-5 h-5 text-chatgpt-text-muted transition-transform duration-300 ${openFaq === 4 ? 'rotate-180' : ''}`} />
              </button>
              <div className={`transition-all duration-300 ease-in-out ${openFaq === 4 ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="px-8 pb-6">
                  <p className="text-chatgpt-text-secondary leading-relaxed">
                    Yes. Your account details are shared only with your assigned booster and are never stored or given to third parties. All work is done securely, anonymously, and with VPN protection if needed.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ 6 */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md overflow-hidden transition-all duration-300">
              <button
                onClick={() => setOpenFaq(openFaq === 5 ? null : 5)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-chatgpt-bg-hover transition-colors duration-200"
              >
                <span className="text-chatgpt-text font-normal">What payment methods do you accept?</span>
                <ChevronDown className={`w-5 h-5 text-chatgpt-text-muted transition-transform duration-300 ${openFaq === 5 ? 'rotate-180' : ''}`} />
              </button>
              <div className={`transition-all duration-300 ease-in-out ${openFaq === 5 ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="px-8 pb-6">
                  <p className="text-chatgpt-text-secondary leading-relaxed">
                    We accept Visa, MasterCard, Apple Pay, Google Pay, PayPal, and cryptocurrencies. All payments are processed through secure, encrypted gateways with full buyer protection.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ 7 */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md overflow-hidden transition-all duration-300">
              <button
                onClick={() => setOpenFaq(openFaq === 6 ? null : 6)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-chatgpt-bg-hover transition-colors duration-200"
              >
                <span className="text-chatgpt-text font-normal">I can't find my game or the service I need. What should I do?</span>
                <ChevronDown className={`w-5 h-5 text-chatgpt-text-muted transition-transform duration-300 ${openFaq === 6 ? 'rotate-180' : ''}`} />
              </button>
              <div className={`transition-all duration-300 ease-in-out ${openFaq === 6 ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="px-8 pb-6">
                  <p className="text-chatgpt-text-secondary leading-relaxed">
                    If your game or the exact service you want isn't listed, we handle custom requests for any title. Our pro players can complete any in-game task, challenge, or goal — even unique or advanced ones. Just tell us what you need, and we'll assign the right expert to fulfill your in-game wish.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ 8 */}
            <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md overflow-hidden transition-all duration-300">
              <button
                onClick={() => setOpenFaq(openFaq === 7 ? null : 7)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-chatgpt-bg-hover transition-colors duration-200"
              >
                <span className="text-chatgpt-text font-normal">How can I trust you?</span>
                <ChevronDown className={`w-5 h-5 text-chatgpt-text-muted transition-transform duration-300 ${openFaq === 7 ? 'rotate-180' : ''}`} />
              </button>
              <div className={`transition-all duration-300 ease-in-out ${openFaq === 7 ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="px-8 pb-6">
                  <p className="text-chatgpt-text-secondary leading-relaxed">
                    We are official partners of LevelUpper — one of the most reputable boosting platforms on the market. Our boosters work directly with them, and all payments go through their secure system with full buyer protection. LevelUpper has <span className="text-chatgpt-text font-medium">1500+ verified positive reviews</span> (check yourself: <a href="https://www.reviews.io/company-reviews/store/levelupper.com#page:Qr" target="_blank" rel="noopener noreferrer" className="text-chatgpt-accent hover:underline">reviews.io/company-reviews/store/levelupper.com</a>), which means you're 100% safe and protected by a trusted, established service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://discord.gg/stellarcoach"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-chatgpt-accent to-chatgpt-accent-secondary rounded-md text-white font-normal tracking-wide hover:shadow-[0_0_40px_rgba(255,107,157,0.4)] transition-all duration-300"
          >
            <img
              src="/discord.png"
              alt="Discord"
              className="w-5 h-5 brightness-0 invert"
            />
            <span>Contact Us</span>
          </a>
          <button
            onClick={() => {
              if (window.Tawk_API) {
                window.Tawk_API.toggle();
              }
            }}
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-chatgpt-bg-light border border-chatgpt-accent/30 rounded-md text-chatgpt-text font-normal tracking-wide hover:bg-chatgpt-bg-hover hover:border-chatgpt-accent transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,107,157,0.2)]"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Chat with Us</span>
          </button>
        </div>
      </section>
    </div>
  );
}

export default App;
