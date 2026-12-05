import { CalendarDays, MapPin, Share2 } from 'lucide-react'
import { wedding } from '../config/wedding'
import { BananaLeaf, Lamp, Lotus, Petals } from './Ornaments'
import Reveal from './Reveal'
export { default as Families } from './family/Families'
export { default as Celebrations } from './celebrations/Celebrations'
export { default as Venue } from './venue/Venue'
export { default as Closing } from './closing/Closing'
export { default as Footer } from './footer/Footer'

export function DivineBlessings() {
  return <section className="blessings-section" aria-label="Divine blessings">
    <div className="blessings-inner shell">
      <div className="blessings-line" />
      <img src={wedding.assets.blessings} className="blessings-art" alt="Sacred symbols of Shiva and Parvati, Lord Ganesha, and Lord Murugan" />
      <div className="blessings-copy"><p className="eyebrow">With divine blessings</p><p>Shiva & Parvati <span>·</span> Ganesha <span>·</span> Murugan</p></div>
      <div className="blessings-line" />
    </div>
  </section>
}

export function Hero({ onShare }) {
  return <section className="hero-section" id="home" aria-labelledby="hero-title">
    <Petals />
    <div className="hero-grid shell">
      <Reveal className="hero-copy">
        <p className="tamil hero-tamil" lang="ta">அன்புடன் அழைக்கிறோம்</p>
        <div className="eyebrow with-line">Our wedding celebration</div>
        <h1 id="hero-title"><span>{wedding.couple.groom}</span><i>&</i><span>{wedding.couple.bride}</span></h1>
        <p className="hero-tagline">Two hearts. One beautiful beginning.</p>
        <p className="hero-message">With the love of our families and the blessings of the divine, we invite you to be a part of our forever.</p>
        <div className="hero-details">
          <div><CalendarDays size={18} strokeWidth={1.4} /><span>{wedding.dateLabel}</span></div>
          <div><MapPin size={18} strokeWidth={1.4} /><span>{wedding.venue.displayLocation}</span></div>
        </div>
        <div className="hero-buttons"><a className="button button-maroon" href="#celebrations"><CalendarDays size={16} />Explore the celebrations</a><button className="button-icon" onClick={onShare} aria-label="Share wedding invitation"><Share2 size={18} /></button></div>
      </Reveal>
      <Reveal className="hero-art" delay={0.15}>
        <div className="art-arch">
          <div className="arch-lines" />
          <img className="arch-thoranam" src={wedding.assets.thoranam} alt="" />
          <div className="arch-sun"><Lotus /></div>
          <BananaLeaf className="hero-banana banana-left" /><BananaLeaf className="hero-banana banana-right" />
          <Lamp className="hero-lamp hero-lamp-left" /><Lamp className="hero-lamp hero-lamp-right" />
          <img className="couple-illustration" src={wedding.assets.couple} alt="An illustration of a Tamil bride in a maroon silk saree and a groom in a traditional ivory veshti" fetchPriority="high" />
          <div className="arch-ground" />
        </div>
        <div className="art-caption"><span />Rooted in tradition. Bound by love.<span /></div>
      </Reveal>
    </div>
    <div className="hero-bottom"><span>{wedding.celebrationDateLabel.toUpperCase()}</span><Lotus /><span>{wedding.familyOrigins.toUpperCase()}</span></div>
  </section>
}

