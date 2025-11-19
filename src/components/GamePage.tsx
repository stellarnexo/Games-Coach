import { ArrowLeft, Rocket, ChevronRight, Briefcase, Gift, Star, Menu, X, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

interface Service {
  name: string;
  description: string;
  price: string;
  tag?: string;
}

interface GamePageProps {
  title: string;
  description: string;
  services: Service[];
  icon?: string;
}

function GamePage({ title, description, services, icon }: GamePageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Clean title by removing all boosting-related words
  const cleanTitle = title
    .replace(/\s+(Boost|Boosting|Service|Services|and Coaching Services)+$/gi, '')
    .trim();

  // For breadcrumbs, use the clean title
  const breadcrumbTitle = cleanTitle;

  const getTagColor = (tag: string) => {
    if (tag === 'Sold Out') return 'bg-red-500/20 text-red-400 border-red-500/30';
    if (tag === 'Preorder') return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    if (tag === 'Sale') return 'bg-green-500/20 text-green-400 border-green-500/30';
    if (tag === 'Hot Offer!' || tag === 'Bundle') return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
    if (tag === 'Updated' || tag === 'In Rotation' || tag === 'Weekly Offer') return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    if (tag === 'Gift Inside') return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    if (tag === 'Seasonal') return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
    return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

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
      <section className="relative max-w-7xl mx-auto px-4 md:px-6 pt-32 md:pt-24 pb-12 overflow-hidden">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm mb-8 relative z-10">
          <Link
            to="/"
            className="text-chatgpt-text-secondary hover:text-chatgpt-text transition-colors"
          >
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-chatgpt-text-secondary" />
          <span className="text-chatgpt-text font-normal">{breadcrumbTitle}</span>
        </nav>

        {/* Ambient Glow Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-chatgpt-accent/20 rounded-full blur-[120px] opacity-50"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-chatgpt-accent-secondary/20 rounded-full blur-[120px] opacity-50"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-chatgpt-accent/10 rounded-full blur-[150px] opacity-60"></div>
        </div>
        <div className="relative text-center space-y-6 z-10">
          {icon && (
            <div className="flex justify-center">
              <img src={icon} alt={title} className="w-20 h-20 md:w-24 md:h-24 object-contain" />
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight px-2">
            {cleanTitle} Boosting Services
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-chatgpt-text-secondary font-light max-w-3xl mx-auto px-2">
            {description}
          </p>

          {/* Social Proof */}
          <div className="flex items-center justify-center gap-3 text-chatgpt-text-secondary pt-4">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-chatgpt-accent text-chatgpt-accent" />
              ))}
            </div>
            <a
              href="https://www.reviews.io/company-reviews/store/levelupper.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <img src="/reviewsio-logo1.BdH_nPMt (1).svg" alt="Reviews.io" className="w-24 h-5" />
            </a>
            <span className="text-sm font-light">Rated <span className="text-chatgpt-accent font-semibold">4.9</span> of 5.0 (1679)</span>
            <a
              href="https://www.reviews.io/company-reviews/store/levelupper.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-chatgpt-accent hover:text-chatgpt-accent-secondary transition-colors font-normal"
            >
              See reviews
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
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

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12">
        <div className="bg-chatgpt-bg-light border border-chatgpt-border rounded-md overflow-hidden">
          {/* Desktop Table Header */}
          <div className="hidden md:grid grid-cols-3 gap-4 px-8 py-4 bg-chatgpt-bg-hover border-b border-chatgpt-border">
            <div className="text-sm font-normal text-chatgpt-text">Service</div>
            <div className="text-sm font-normal text-chatgpt-text">Description</div>
            <div className="text-sm font-normal text-chatgpt-text">Price</div>
          </div>

          <div className="divide-y divide-chatgpt-border">
            {services.map((service, index) => (
              <div
                key={index}
                className="grid md:grid-cols-3 gap-3 md:gap-4 px-4 md:px-8 py-4 md:py-6 hover:bg-chatgpt-bg-hover transition-colors"
              >
                {/* Mobile Layout */}
                <div className="md:hidden flex flex-col gap-2">
                  {service.tag && (
                    <span className={`self-start px-2 py-0.5 rounded text-xs font-normal border ${getTagColor(service.tag)}`}>
                      {service.tag}
                    </span>
                  )}
                  <div className="text-chatgpt-text font-normal text-lg">
                    {service.name}
                  </div>
                  <div className="text-sm text-chatgpt-text-secondary leading-relaxed">
                    {service.description}
                  </div>
                  <div className="text-chatgpt-text font-normal gradient-accent-text text-lg">
                    {service.price}
                  </div>
                </div>

                {/* Desktop Layout */}
                <div className="hidden md:flex text-chatgpt-text font-normal items-center gap-2">
                  {service.name}
                  {service.tag && (
                    <span className={`px-2 py-0.5 rounded text-xs font-normal border ${getTagColor(service.tag)}`}>
                      {service.tag}
                    </span>
                  )}
                </div>
                <div className="hidden md:block text-sm text-chatgpt-text-secondary leading-relaxed">
                  {service.description}
                </div>
                <div className="hidden md:block text-chatgpt-text font-normal gradient-accent-text">
                  {service.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default GamePage;
