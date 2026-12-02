import Link from "next/link";
import { CollectionBrowser } from "@/components/collection-browser";

const mapDirections = "https://www.google.com/maps/dir/?api=1&destination=24.859854,67.0727787";

export default function HomePage() {
  return <main className="home-page">
    <section className="hero" id="home">
      <div className="hero-copy" data-reveal>
        <p className="eyebrow"><span /> YOUR DAY, YOUR STORY</p>
        <h1>Find the look<br />you’ll remember.</h1>
        <p className="hero-description">A thoughtfully chosen bridal look for every part of your celebration. Discover the collection, then find the one that feels like you.</p>
        <div className="hero-actions"><Link className="button button-dark" href="/collections">Explore the collection <span>→</span></Link><Link className="text-link" href="#how-it-works">How renting works <span>→</span></Link></div>
        <div className="hero-note"><span className="note-mark">✳</span><span>Because your wedding look should feel unforgettable<br />and finding it should feel easy.</span></div>
      </div>
      <div className="hero-art" data-reveal>
        <img className="hero-image" src="https://images.unsplash.com/photo-1721324807072-784ab8ddf166?auto=format&fit=crop&w=1500&q=90" alt="Bride in a red and gold embroidered bridal look" />
        <div className="hero-photo-frame" />
        <div className="hero-stamp"><span>THE</span><strong>BRIDAL<br />EDIT</strong><small>EST. WITH LOVE</small></div>
        <div className="hero-caption"><span>THE CELEBRATION COLLECTION</span><span>KARACHI</span></div>
      </div>
      <div className="hero-side-note">MADE FOR YOUR MOMENT <span>✳</span></div>
    </section>

    <section className="benefit-strip" aria-label="Rental services" data-reveal>
      <div><span className="benefit-icon">✦</span><p>Curated bridal looks</p></div><i />
      <div><span className="benefit-icon">◌</span><p>Fitting by appointment</p></div><i />
      <div><span className="benefit-icon">♡</span><p>Made for your celebration</p></div>
    </section>

    <section className="collection-section section-shell" id="collections">
      <div className="section-heading" data-reveal><div><p className="eyebrow"><span /> THE BRIDAL EDIT</p><h2>Looks for every <em>“I do.”</em></h2></div><p className="section-intro">From the first celebration to the final farewell, discover a look for every beautiful moment.</p></div>
      <CollectionBrowser />
      <div className="collection-cta" data-reveal><Link className="text-link" href="/collections">View the full collection <span>→</span></Link></div>
    </section>

    <section className="occasion-section" id="how-it-works">
      <div className="occasion-inner section-shell">
        <div className="occasion-heading" data-reveal><p className="eyebrow eyebrow-light"><span /> THE WEDDING CALENDAR</p><h2>Every event deserves<br />its <em>own moment.</em></h2><p>Four celebrations. A hundred ways to make them yours.</p></div>
        <div className="occasion-list" data-reveal>
          {[["01", "Nikkah", "Soft, graceful and all your own."], ["02", "Mehndi", "A little colour. A lot of joy."], ["03", "Barat", "The entrance you’ve always imagined."], ["04", "Walima", "Your next chapter, dressed beautifully."]].map(([number, title, description]) => <Link className="occasion-row" href="/collections" key={title}><span className="occasion-number">{number}</span><span className="occasion-title">{title}</span><span className="occasion-description">{description}</span><span aria-hidden="true">↗</span></Link>)}
        </div>
      </div>
    </section>

    <section className="rental-section section-shell">
      <div className="rental-image-wrap" data-reveal><img src="https://images.unsplash.com/photo-1721324807083-e9ddaa99310e?auto=format&fit=crop&w=1100&q=85" alt="Traditional bridal outfit with detailed embroidery" loading="lazy" /><div className="rental-image-note"><span>YOUR MOMENT</span><strong>Worn with love.<br />Remembered forever.</strong></div></div>
      <div className="rental-copy" data-reveal><p className="eyebrow"><span /> A LOVELY WAY TO RENT</p><h2>Your dream look,<br /><em>made simpler.</em></h2><p className="rental-lead">Finding your bridal outfit should be one of the lovely parts of getting married. We’ll help you explore the collection and plan the next step.</p><div className="steps-list"><div className="step"><span>01</span><div><h3>Find your favourite</h3><p>Browse the looks and add your favourites to your bag.</p></div></div><div className="step"><span>02</span><div><h3>Ask about your date</h3><p>Share your event date so availability can be checked.</p></div></div><div className="step"><span>03</span><div><h3>Plan a fitting</h3><p>Visit the studio to see your chosen look in person.</p></div></div></div><Link className="button button-outline" href="/collections">Start with the collection <span>→</span></Link></div>
    </section>

    <section className="story-section" id="our-story" data-reveal><div className="story-ornament">✳</div><p className="eyebrow eyebrow-light"><span /> A NOTE FROM THE BRIDE’S PRIDE</p><h2>For the feeling you’ll<br />carry <em>long after.</em></h2><p>Every bride deserves to feel like herself at her most beautiful. The Bride’s Pride brings you a considered edit of bridal looks to discover, try and make part of your own story.</p><Link href="/collections" className="light-link">Discover the bridal edit <span>→</span></Link></section>

    <section className="visit-section section-shell" id="visit">
      <div className="visit-copy" data-reveal><p className="eyebrow"><span /> COME SAY HELLO</p><h2>Your bridal look<br />starts <em>here.</em></h2><p>Visit The Bride’s Pride in Karachi to explore the collection and arrange a fitting. We recommend getting in touch before your visit so your preferred looks and dates can be checked.</p><div className="visit-location"><span className="location-pin">⌖</span><div><strong>Karachi, Pakistan</strong><small>Open the map for the exact location</small></div></div><div className="visit-actions"><a className="button button-dark" href={mapDirections} target="_blank" rel="noreferrer">Get directions <span>↗</span></a><Link className="underlined-link" href="/track-order">Track a rental request</Link></div></div>
      <div className="map-card" data-reveal><iframe title="The Bride's Pride location in Karachi" src="https://www.google.com/maps?q=24.859854,67.0727787&z=15&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a className="map-card-link" href={mapDirections} target="_blank" rel="noreferrer"><span className="map-dot" /><span><strong>The Bride’s Pride</strong><small>Bridal dresses on rent · Karachi</small></span><span aria-hidden="true">↗</span></a></div>
    </section>

    <section className="newsletter-section" data-reveal><div className="newsletter-mark">✳</div><div><p className="eyebrow eyebrow-light"><span /> A LITTLE BRIDAL INSPIRATION</p><h2>Let’s make this <em>special.</em></h2><p>Have a look in mind? Explore the collection and send us a rental request.</p></div><Link className="button button-light" href="/collections">Start planning <span>→</span></Link></section>
  </main>;
}
