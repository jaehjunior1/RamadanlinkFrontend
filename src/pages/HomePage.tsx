
import { useState } from 'react'
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  Heart,
  HeartHandshake,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react'

const opportunities = [
  {
    type: 'IFTAR DISTRIBUTION',
    title: 'Ramadan Iftar Food Distribution',
    organisation: 'Ramadan Food Foundation',
    location: 'Abuja, Nigeria',
    date: 'February 10, 2027',
    volunteers: '15 volunteers needed',
    description:
      'Help distribute iftar meals to vulnerable families in our community.',
  },
  {
    type: 'FOOD PACKAGES',
    title: 'Food Packages for Families',
    organisation: 'Community Care Initiative',
    location: 'Abuja, Nigeria',
    date: 'February 15, 2027',
    volunteers: '20 volunteers needed',
    description:
      'Support the preparation and distribution of essential Ramadan food packages.',
  },
  {
    type: 'COMMUNITY SUPPORT',
    title: 'Community Ramadan Outreach',
    organisation: 'Hope and Mercy Foundation',
    location: 'Katsina, Nigeria',
    date: 'February 18, 2027',
    volunteers: '10 volunteers needed',
    description:
      'Join a community outreach initiative supporting people in need.',
  },
]

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="app">
      <div className="announcement">
        <Sparkles size={15} />
        <span>Connecting hearts through service this Ramadan</span>
      </div>

      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <HeartHandshake size={25} />
          </span>
          <span>Ramadan<span className="brand-highlight">Link</span></span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#opportunities" onClick={closeMenu}>Opportunities</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#about" onClick={closeMenu}>About us</a>

          <div className="nav-actions">
            <a className="login-link" href="/login" onClick={closeMenu}>
              Log in
            </a>

            <a
              className="button button-primary nav-cta"
              href="/register"
              onClick={closeMenu}
            >
              Get started <ArrowRight size={17} />
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              A COMMUNITY UNITED BY GIVING
            </div>

            <h1>
              Make your Ramadan
              <span className="heading-accent"> more meaningful.</span>
            </h1>

            <p className="hero-description">
              Discover meaningful volunteering opportunities, connect with
              organisations, and make a difference in the lives of people
              around you this Ramadan.
            </p>

            <div className="hero-actions">
              <a className="button button-primary button-large" href="#opportunities">
                Explore opportunities <ArrowRight size={19} />
              </a>
              <a className="button button-outline button-large" href="#how-it-works">
                How it works
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">
                <ShieldCheck size={19} />
              </div>
              <span>Connecting volunteers with verified organisations</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="visual-circle circle-one" />
            <div className="visual-circle circle-two" />

            <div className="hero-quote-card">
              <div className="quote-symbol">“</div>
              <p>
                The most beloved of people to Allah are those who are most
                beneficial to people.
              </p>
              <span>— Prophetic teaching</span>
            </div>

            <div className="floating-card volunteer-card">
              <div className="floating-icon">
                <Heart size={21} />
              </div>
              <div>
                <strong>Give with purpose</strong>
                <span>Make every act of service count</span>
              </div>
            </div>

            <div className="floating-card community-card">
              <div className="avatar-stack">
                <span>V</span>
                <span>O</span>
                <span>+</span>
              </div>
              <div>
                <strong>One community</strong>
                <span>United through kindness</span>
              </div>
            </div>

            <div className="crescent-decoration">☾</div>
            <div className="star-decoration star-one">✦</div>
            <div className="star-decoration star-two">✧</div>
          </div>
        </section>

        <section className="impact-strip" aria-label="Our mission">
          <div className="impact-item">
            <HeartHandshake size={25} />
            <div>
              <strong>Give your time</strong>
              <span>Make a meaningful impact</span>
            </div>
          </div>
          <div className="impact-item">
            <Building2 size={25} />
            <div>
              <strong>Support organisations</strong>
              <span>Strengthen community efforts</span>
            </div>
          </div>
          <div className="impact-item">
            <Users size={25} />
            <div>
              <strong>Build connections</strong>
              <span>Bring people together</span>
            </div>
          </div>
        </section>

        <section className="opportunities-section section-container" id="opportunities">
          <div className="section-heading">
            <div>
              <span className="section-kicker">MAKE A DIFFERENCE</span>
              <h2>Find an opportunity to <span>give back.</span></h2>
              <p>
                Every helping hand matters. Find a volunteering opportunity
                that matches your passion and availability.
              </p>
            </div>

            <a className="text-link" href="/register">
              Explore all opportunities <ArrowRight size={17} />
            </a>
          </div>

          <div className="opportunity-grid">
            {opportunities.map((opportunity) => (
              <article className="opportunity-card" key={opportunity.title}>
                <div className="opportunity-card-top">
                  <span className="opportunity-type">{opportunity.type}</span>
                  <span className="opportunity-heart">
                    <Heart size={18} />
                  </span>
                </div>

                <h3>{opportunity.title}</h3>

                <div className="organisation-name">
                  <ShieldCheck size={15} />
                  {opportunity.organisation}
                </div>

                <p className="opportunity-description">
                  {opportunity.description}
                </p>

                <div className="opportunity-details">
                  <span><MapPin size={16} />{opportunity.location}</span>
                  <span><CalendarDays size={16} />{opportunity.date}</span>
                  <span><Users size={16} />{opportunity.volunteers}</span>
                </div>

                <a className="opportunity-link" href="/register">
                  View opportunity <ArrowRight size={17} />
                </a>
              </article>
            ))}
          </div>

          <p className="preview-note">
            Sample opportunities shown for the homepage preview. Live opportunities
            will be loaded from RamadanLink's backend.
          </p>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-container">
            <div className="center-heading">
              <span className="section-kicker">GET INVOLVED</span>
              <h2>Making a difference is <span>simple.</span></h2>
              <p>Three simple steps to turn your intention into action.</p>
            </div>

            <div className="steps-grid">
              <div className="step-card">
                <div className="step-number">01</div>
                <div className="step-icon"><Users size={27} /></div>
                <h3>Create your account</h3>
                <p>
                  Join RamadanLink as a volunteer or register your organisation.
                </p>
              </div>

              <div className="step-card">
                <div className="step-number">02</div>
                <div className="step-icon"><HeartHandshake size={27} /></div>
                <h3>Find your opportunity</h3>
                <p>
                  Discover community initiatives and apply to opportunities that inspire you.
                </p>
              </div>

              <div className="step-card">
                <div className="step-number">03</div>
                <div className="step-icon"><CheckCircle2 size={27} /></div>
                <h3>Make an impact</h3>
                <p>
                  Connect with the organisation and contribute to your community.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section section-container" id="about">
          <div className="about-mark">
            <HeartHandshake size={54} />
            <span>RamadanLink</span>
          </div>

          <div className="about-copy">
            <span className="section-kicker">OUR PURPOSE</span>
            <h2>Good intentions deserve a <span>place to grow.</span></h2>
            <p>
              RamadanLink is being built to make it easier for people who want
              to serve their communities to find organisations that need their
              help. We believe that when people come together with a shared
              purpose, small acts of kindness can create lasting impact.
            </p>
          </div>
        </section>

        <section className="final-cta" id="get-started">
          <div className="cta-decoration">✦</div>
          <span className="section-kicker">YOUR COMMUNITY NEEDS YOU</span>
          <h2>Let your good intentions <span>become action.</span></h2>
          <p>
            Be part of a community making a difference, one act of service at a time.
          </p>

          <div className="hero-actions">
            <a className="button button-light button-large" href="/register">
              Join RamadanLink <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand footer-brand">
          <span className="brand-icon">
            <HeartHandshake size={23} />
          </span>
          <span>Ramadan<span className="brand-highlight">Link</span></span>
        </a>

        <p>Connecting hearts. Serving communities.</p>
        <span className="copyright">© 2026 RamadanLink. Built with purpose.</span>
      </footer>
    </div>
  )
}

export default HomePage
