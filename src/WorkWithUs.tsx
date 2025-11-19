import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Menu, X, Gift, Briefcase, DollarSign, Clock, TrendingUp, Shield, CheckCircle, Users, Video, MessageCircle, Calendar, Target, Star, Zap, Award, Sparkles } from 'lucide-react';

function WorkWithUs() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const boosterRequirements = [
    'High skill level in at least one supported game',
    'Good communication and responsibility',
    'Ability to complete orders on time',
    'No cheating, no bans, clean history'
  ];

  const boosterBenefits = [
    'Fixed percentage per order',
    'Reliable and fast payouts',
    'Work whenever you want',
    'Priority access to new orders',
    '24/7 support from our team'
  ];

  const influencerTypes = [
    'Streamers (Twitch, YouTube, Kick)',
    'YouTube creators',
    'TikTok creators',
    'Discord community owners',
    'Instagram gaming pages'
  ];

  const influencerBenefits = [
    'High commission per referred customer',
    'Exclusive promo codes for your audience',
    'Personal partner manager',
    'Monthly bonuses for top partners',
    'Long-term collaboration opportunities'
  ];

  const features = [
    {
      icon: DollarSign,
      title: 'Fast Payouts',
      description: 'Same-day or weekly payouts.'
    },
    {
      icon: Clock,
      title: 'Flexible Schedule',
      description: 'Work anytime, no required hours.'
    },
    {
      icon: TrendingUp,
      title: 'Consistent Orders',
      description: 'Stable traffic and customer flow.'
    },
    {
      icon: Shield,
      title: 'No Risk',
      description: 'We handle payments, support, and disputes.'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Submit Your Application',
      description: 'Choose booster or influencer and send us your details.'
    },
    {
      number: '02',
      title: 'Get Approved',
      description: 'We review your profile and reach out.'
    },
    {
      number: '03',
      title: 'Start Earning',
      description: 'Complete orders or share your referral link — get paid instantly.'
    }
  ];

  return (
    <div className="min-h-screen bg-chatgpt-bg text-chatgpt-text">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-chatgpt-bg/80 backdrop-blur-md">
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
                className="flex items-center gap-2 text-sm text-chatgpt-accent transition-colors"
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
                className="flex items-center gap-3 px-4 py-3 bg-chatgpt-bg-light border border-chatgpt-accent/50 rounded-md text-sm text-chatgpt-accent transition-colors"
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
      <section className="relative pt-32 md:pt-40 pb-20 md:pb-32 px-4 md:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-chatgpt-accent/5 via-transparent to-transparent pointer-events-none"></div>
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-chatgpt-accent/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-chatgpt-accent-secondary/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-chatgpt-bg-light border border-chatgpt-accent/30 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-chatgpt-accent" />
            <span className="text-sm gradient-accent-text font-light">Join Our Team</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6">
            Join the <span className="gradient-accent-text">Stellar Team</span>
          </h1>
          <p className="text-lg md:text-xl text-chatgpt-text-secondary font-light max-w-3xl mx-auto mb-12 leading-relaxed">
            Earn money by doing what you love — gaming. We're looking for skilled boosters and creators to work with us.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://discord.gg/stellarcoach"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-chatgpt-accent to-chatgpt-accent-secondary rounded-md text-white font-normal tracking-wide hover:shadow-[0_0_40px_rgba(255,107,157,0.4)] transition-all duration-300"
            >
              <Award className="w-5 h-5" />
              <span>Apply as Booster</span>
            </a>
            <a
              href="https://discord.gg/stellarcoach"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-chatgpt-bg-light border border-chatgpt-accent/30 rounded-md text-chatgpt-text font-normal tracking-wide hover:bg-chatgpt-bg-hover hover:border-chatgpt-accent transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,107,157,0.2)]"
            >
              <Users className="w-5 h-5" />
              <span>Apply as Influencer</span>
            </a>
          </div>
        </div>
      </section>

      {/* Booster Recruitment Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-20 md:pb-32">
        <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-lg p-8 md:p-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent to-chatgpt-accent-secondary rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight">
              Become a <span className="gradient-accent-text">Booster</span>
            </h2>
          </div>

          <p className="text-lg text-chatgpt-text-secondary font-light mb-8 leading-relaxed max-w-4xl">
            If you're a high-level player with strong knowledge of your game, you can complete orders and earn money with us. We offer stable payouts, flexibility, and a fair partnership model.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-normal mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-chatgpt-accent" />
                Requirements
              </h3>
              <ul className="space-y-3">
                {boosterRequirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-3 text-chatgpt-text-secondary">
                    <CheckCircle className="w-5 h-5 text-chatgpt-accent flex-shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-normal mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-chatgpt-accent" />
                Benefits
              </h3>
              <ul className="space-y-3">
                {boosterBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3 text-chatgpt-text-secondary">
                    <CheckCircle className="w-5 h-5 text-chatgpt-accent flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href="https://discord.gg/stellarboosting"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-chatgpt-accent to-chatgpt-accent-secondary rounded-md text-white font-normal tracking-wide hover:shadow-[0_0_40px_rgba(255,107,157,0.4)] transition-all duration-300"
          >
            <span>Apply Now</span>
          </a>
        </div>
      </section>

      {/* Influencer Recruitment Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-20 md:pb-32">
        <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-lg p-8 md:p-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent to-chatgpt-accent-secondary rounded-lg flex items-center justify-center">
              <Video className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight">
              Partner With Us as an <span className="gradient-accent-text">Influencer</span>
            </h2>
          </div>

          <p className="text-lg text-chatgpt-text-secondary font-light mb-8 leading-relaxed max-w-4xl">
            If you create gaming content or run gaming communities, we would love to collaborate with you. Earn commissions from every order your audience makes.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-normal mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-chatgpt-accent" />
                Who This Is For
              </h3>
              <ul className="space-y-3">
                {influencerTypes.map((type, index) => (
                  <li key={index} className="flex items-start gap-3 text-chatgpt-text-secondary">
                    <CheckCircle className="w-5 h-5 text-chatgpt-accent flex-shrink-0 mt-0.5" />
                    <span>{type}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-normal mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-chatgpt-accent" />
                Benefits
              </h3>
              <ul className="space-y-3">
                {influencerBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3 text-chatgpt-text-secondary">
                    <CheckCircle className="w-5 h-5 text-chatgpt-accent flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href="https://discord.gg/stellarboosting"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-chatgpt-accent to-chatgpt-accent-secondary rounded-md text-white font-normal tracking-wide hover:shadow-[0_0_40px_rgba(255,107,157,0.4)] transition-all duration-300"
          >
            <span>Become a Partner</span>
          </a>
        </div>
      </section>

      {/* Why Work With Us Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-20 md:pb-32">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-4">
            Why <span className="gradient-accent-text">Stellar</span>?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 bg-chatgpt-bg-light border border-chatgpt-border rounded-lg hover:bg-chatgpt-bg-hover hover:border-chatgpt-accent/30 transition-all duration-200"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-chatgpt-accent to-chatgpt-accent-secondary rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-normal mb-2">{feature.title}</h3>
              <p className="text-sm text-chatgpt-text-secondary font-light">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How to Apply Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-20 md:pb-32">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-4">
            How It <span className="gradient-accent-text">Works</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="p-8 bg-chatgpt-bg-light border border-chatgpt-border rounded-lg hover:bg-chatgpt-bg-hover hover:border-chatgpt-accent/30 transition-all duration-200">
                <div className="text-6xl font-light gradient-accent-text mb-4 opacity-50">{step.number}</div>
                <h3 className="text-xl font-normal mb-3">{step.title}</h3>
                <p className="text-chatgpt-text-secondary font-light leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-chatgpt-accent/50 to-transparent"></div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative max-w-7xl mx-auto px-4 md:px-6 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-chatgpt-accent/5 to-transparent pointer-events-none rounded-lg"></div>

        <div className="relative z-10 text-center py-20 px-8 bg-chatgpt-bg-light border border-chatgpt-accent/30 rounded-lg">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-6">
            Ready to <span className="gradient-accent-text">Join Us</span>?
          </h2>
          <p className="text-lg text-chatgpt-text-secondary font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            Start earning money today. Apply as a booster or influencer and become part of our growing team.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://discord.gg/stellarcoach"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-chatgpt-accent to-chatgpt-accent-secondary rounded-md text-white font-normal tracking-wide hover:shadow-[0_0_40px_rgba(255,107,157,0.4)] transition-all duration-300"
            >
              <Award className="w-5 h-5" />
              <span>Apply as Booster</span>
            </a>
            <a
              href="https://discord.gg/stellarcoach"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-chatgpt-bg-light border border-chatgpt-accent/30 rounded-md text-chatgpt-text font-normal tracking-wide hover:bg-chatgpt-bg-hover hover:border-chatgpt-accent transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,107,157,0.2)]"
            >
              <Users className="w-5 h-5" />
              <span>Apply as Influencer</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default WorkWithUs;
