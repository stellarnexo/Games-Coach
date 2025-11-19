import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Menu, X, Gift, Briefcase, Users, ArrowRight, CheckCircle, Trophy, Sparkles, Star, Coins, Crown, Sword, Shield, Zap, MessageSquare } from 'lucide-react';

function FreeBoost() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const platforms = [
    { name: 'Discord', icon: '/discord.png' },
    { name: 'Steam', icon: '🎮' },
    { name: 'Battle.net', icon: '⚔️' },
    { name: 'Facebook', icon: '📘' },
    { name: 'Instagram', icon: '📷' },
    { name: 'TikTok', icon: '🎵' },
    { name: 'WhatsApp', icon: '💬' },
  ];

  const steps = [
    {
      number: '01',
      title: 'Invite a Friend',
      description: 'Share our website link with your friend.',
      icon: Users,
    },
    {
      number: '02',
      title: 'Friend Makes a Purchase',
      description: 'They buy any boosting service from our store.',
      icon: Gift,
    },
    {
      number: '03',
      title: 'Receive Your Free Boost',
      description: "Contact us with your friend's in-game nickname. We instantly grant your free boost.",
      icon: Sparkles,
    },
  ];

  const rewards = [
    {
      title: 'In-Game Currency',
      icon: Coins,
      description: 'Earn premium currency for any game',
    },
    {
      title: 'Rank Boosting',
      icon: Trophy,
      description: 'Climb the competitive ladder',
    },
    {
      title: 'Quest Completion',
      icon: CheckCircle,
      description: 'Complete difficult campaigns',
    },
    {
      title: 'Rare Items',
      icon: Crown,
      description: 'Get exclusive loot and gear',
    },
    {
      title: 'Premium Skins',
      icon: Star,
      description: 'Unlock legendary cosmetics',
    },
    {
      title: 'Any Service',
      icon: Zap,
      description: 'Choose from our full catalog',
    },
  ];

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
                className="flex items-center gap-2 text-sm text-chatgpt-accent hover:text-chatgpt-accent-secondary transition-colors"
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
                className="flex items-center gap-3 px-4 py-3 bg-chatgpt-bg-light border border-chatgpt-accent rounded-md text-sm text-chatgpt-accent hover:bg-chatgpt-bg-hover transition-colors"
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
      <section className="relative w-full mx-auto px-4 md:px-6 pt-28 md:pt-32 pb-20 md:pb-32 overflow-hidden">
        {/* Cosmic Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-chatgpt-accent/20 rounded-full blur-[120px] opacity-50"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-chatgpt-accent-secondary/20 rounded-full blur-[120px] opacity-50"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-chatgpt-accent/10 rounded-full blur-[150px] opacity-60"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center space-y-6 z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-chatgpt-bg-light border border-chatgpt-accent/30 rounded-full mb-4">
            <Gift className="w-4 h-4 text-chatgpt-accent" />
            <span className="text-sm text-chatgpt-text-secondary">Referral Program</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight px-2">
            Get a <span className="gradient-accent-text">Free Boost</span>
            <br />
            Just Invite a Friend
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-chatgpt-text-secondary font-light max-w-3xl mx-auto px-2 leading-relaxed">
            Your friend makes a purchase. You instantly receive a free boost of your choice.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center">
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
        </div>
      </section>

      {/* Who Can You Invite Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-20 md:pb-32">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-4">
            Invite <span className="gradient-accent-text">Anyone You Want</span>
          </h2>
          <p className="text-lg text-chatgpt-text-secondary font-light max-w-3xl mx-auto leading-relaxed">
            Invite friends, teammates, and players from any platform:
            <br />
            Discord, Steam, Battle.net, Facebook, Instagram, TikTok, WhatsApp
            <br />
            <span className="gradient-accent-text font-normal">anyone can participate.</span>
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
          {platforms.map((platform, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-3 p-6 bg-chatgpt-bg-light border border-chatgpt-border rounded-md hover:bg-chatgpt-bg-hover hover:border-chatgpt-accent/30 transition-all duration-200"
            >
              {platform.icon.startsWith('/') ? (
                <img
                  src={platform.icon}
                  alt={platform.name}
                  className="w-10 h-10 brightness-0 invert opacity-70"
                />
              ) : (
                <span className="text-3xl">{platform.icon}</span>
              )}
              <span className="text-sm text-chatgpt-text-secondary">{platform.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-20 md:pb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-4">
            How to Get Your <span className="gradient-accent-text">Free Boost</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md p-8 hover:bg-chatgpt-bg-hover transition-all duration-200 h-full">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent/20 to-chatgpt-accent-secondary/20 rounded-md flex items-center justify-center flex-shrink-0">
                    <step.icon className="w-6 h-6 text-chatgpt-accent" />
                  </div>
                  <span className="text-5xl font-light text-chatgpt-text-muted">{step.number}</span>
                </div>
                <h3 className="text-xl font-normal text-chatgpt-text mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-chatgpt-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <ArrowRight className="w-8 h-8 text-chatgpt-accent opacity-30" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* How Much Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-20 md:pb-32">
        <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-6">
            How Much Can You <span className="gradient-accent-text">Earn?</span>
          </h2>
          <p className="text-lg text-chatgpt-text-secondary font-light max-w-3xl mx-auto mb-12 leading-relaxed">
            It depends on the purchase amount of your friend.
            <br />
            <span className="gradient-accent-text font-normal text-xl">The more they buy, the bigger your free boost reward.</span>
          </p>

          {/* Tier Visual Indicator */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-chatgpt-bg border border-chatgpt-border rounded-md p-6 hover:border-chatgpt-accent/30 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent/20 to-chatgpt-accent-secondary/20 rounded-md flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-chatgpt-accent" />
              </div>
              <h3 className="text-xl font-normal text-chatgpt-text mb-2">Bronze Tier</h3>
              <p className="text-sm text-chatgpt-text-secondary">Small purchase = Small boost</p>
            </div>
            <div className="bg-chatgpt-bg border border-chatgpt-accent/50 rounded-md p-6 hover:border-chatgpt-accent transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent/30 to-chatgpt-accent-secondary/30 rounded-md flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-6 h-6 text-chatgpt-accent" />
              </div>
              <h3 className="text-xl font-normal text-chatgpt-text mb-2">Silver Tier</h3>
              <p className="text-sm text-chatgpt-text-secondary">Medium purchase = Medium boost</p>
            </div>
            <div className="bg-chatgpt-bg border border-chatgpt-accent rounded-md p-6 shadow-[0_0_30px_rgba(255,107,157,0.2)]">
              <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent/40 to-chatgpt-accent-secondary/40 rounded-md flex items-center justify-center mx-auto mb-4">
                <Crown className="w-6 h-6 text-chatgpt-accent" />
              </div>
              <h3 className="text-xl font-normal gradient-accent-text mb-2">Gold Tier</h3>
              <p className="text-sm text-chatgpt-text-secondary">Large purchase = Large boost</p>
            </div>
          </div>
        </div>
      </section>

      {/* What Can You Get Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-20 md:pb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-4">
            What Can You <span className="gradient-accent-text">Receive for Free?</span>
          </h2>
          <p className="text-lg text-chatgpt-text-secondary font-light max-w-3xl mx-auto leading-relaxed">
            Choose any service from our catalog
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map((reward, index) => (
            <div
              key={index}
              className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md p-8 hover:bg-chatgpt-bg-hover hover:border-chatgpt-accent/30 transition-all duration-200"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent/20 to-chatgpt-accent-secondary/20 rounded-md flex items-center justify-center mb-5">
                <reward.icon className="w-6 h-6 text-chatgpt-accent" />
              </div>
              <h3 className="text-lg font-normal text-chatgpt-text mb-3">
                {reward.title}
              </h3>
              <p className="text-sm text-chatgpt-text-secondary leading-relaxed">
                {reward.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative w-full mx-auto px-4 md:px-6 pb-32 overflow-hidden">
        {/* Cosmic Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-chatgpt-accent/20 rounded-full blur-[120px] opacity-50"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-chatgpt-accent-secondary/20 rounded-full blur-[120px] opacity-50"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center space-y-8 z-10 bg-chatgpt-bg-light border border-chatgpt-accent/30 rounded-md p-12 md:p-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight">
            Ready to Get Your <span className="gradient-accent-text">Free Boost?</span>
          </h2>
          <p className="text-lg text-chatgpt-text-secondary font-light">
            Start inviting friends today and unlock unlimited free rewards
          </p>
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
        </div>
      </section>
    </div>
  );
}

export default FreeBoost;
