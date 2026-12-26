import Header from './header';
import Reveal from './reveal';
import AmbientMotion from './ambient-motion';

export default function Home() {
  return (
    <>
      <Reveal />

  <Header />

  <main>
    <section className="hero">
      <AmbientMotion />
      <div className="hero-shape hero-shape-one" aria-hidden="true" />
      <div className="hero-shape hero-shape-two" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"></span> YOUR PARTNER IN HOSPITALITY GROWTH</div>
          <h1>More than a stay. <em>A story worth sharing.</em></h1>
          <p>We help hotels, villas and resorts get discovered, connect with more guests and make every booking opportunity count.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#contact">Let's grow together</a>
            <a className="text-link" href="#services">Explore our services</a>
          </div>
          <div className="hero-note"><span className="note-dots"><i></i><i></i><i></i></span><span>Made for hotels, resorts &amp; boutique stays</span></div>
        </div>
        <div className="hero-visual" aria-label="A tropical hotel escape">
          <div className="hero-image"></div>
          <div className="hero-orbit hero-orbit-one" aria-hidden="true">✦</div>
          <div className="hero-orbit hero-orbit-two" aria-hidden="true">✳</div>
          <div className="image-overlay"></div>
          <div className="image-caption"><span>HOSPITALITY, ELEVATED</span><strong>Every stay has<br />a story.</strong></div>
          <div className="floating-card"><span className="card-icon" aria-hidden="true">✦</span><span><strong>More visibility.</strong><small>More opportunities to grow.</small></span></div>
          <div className="vertical-label">A BETTER WAY TO GROW &nbsp; / &nbsp; SL HOTEL SOLUTIONS</div>
        </div>
      </div>
      <div className="container hero-bottom"><span>THOUGHTFULLY MADE FOR HOSPITALITY</span><span>SCROLL TO EXPLORE</span></div>
    </section>

    <div className="brand-strip"><div className="container brand-strip-inner"><span>BUILT FOR HOSPITALITY</span><strong>Hotels</strong><i>✦</i><strong>Villas</strong><i>✦</i><strong>Resorts</strong><i>✦</i><strong>Guesthouses</strong></div></div>

    <section className="intro section-pad" id="about">
      <div className="container intro-grid reveal">
        <div><div className="eyebrow"><span className="eyebrow-line"></span> A LITTLE ABOUT US</div><h2>Hospitality is your passion.<br /><em>Growth is ours.</em></h2></div>
        <div className="intro-copy"><p>Running a beautiful property is just the beginning. Getting it seen by the right people? That&apos;s where we come in.</p><p>SL Hotel Solutions brings together hotel distribution, direct booking, digital marketing and revenue support to help hospitality businesses strengthen their online presence.</p><p>Whether you run a boutique villa, a guesthouse or a resort, we focus on the tools and strategies that help guests find you and book with confidence.</p><a className="underlined-link" href="#approach">Get to know our approach</a></div>
      </div>
    </section>

    <section className="video-section section-pad" id="video">
      <div className="container reveal">
        <div className="section-heading video-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-line"></span> WATCH HOW WE HELP</div>
            <h2>Your property, <em>in motion.</em></h2>
          </div>
          <p>Take a quick 30-second look at how we help hotels, villas and resorts grow bookings across online channels.</p>
        </div>
        <div className="video-frame">
          <video
            src="/sl-hotel-solutions-intro.mp4"
            controls
            playsInline
            preload="metadata"
            aria-label="SL Hotel Solutions introduction video"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>

    <section className="services section-pad" id="services">
      <div className="container">
        <div className="section-heading reveal"><div><div className="eyebrow"><span className="eyebrow-line"></span> WHAT WE DO</div><h2>Everything your property<br />needs to <em>shine online.</em></h2></div><p>From online distribution to a beautiful direct booking experience, explore ways to grow your property.</p></div>
        <div className="service-grid">
          <article className="service-card reveal"><div className="service-top"><span className="service-icon">✦</span><span>01 / DISTRIBUTE</span></div><h3>OTA Management</h3><p>Strengthen your listings and reach guests across online travel platforms like Booking.com, Airbnb and Expedia.</p><a href="#contact" aria-label="Ask about OTA management">Ask about this service</a></article>
          <article className="service-card reveal"><div className="service-top"><span className="service-icon">◈</span><span>02 / CONNECT</span></div><h3>Channel Management</h3><p>Bring your distribution together with tools designed to help manage availability and rates across booking channels.</p><a href="#contact" aria-label="Ask about channel management">Ask about this service</a></article>
          <article className="service-card reveal"><div className="service-top"><span className="service-icon">✳</span><span>03 / CONVERT</span></div><h3>Websites &amp; Direct Booking</h3><p>Showcase your property with a hotel-focused website and give guests a direct way to book their stay.</p><a href="#contact" aria-label="Ask about websites and direct booking">Ask about this service</a></article>
          <article className="service-card reveal"><div className="service-top"><span className="service-icon">✦</span><span>04 / GROW</span></div><h3>Revenue Strategy</h3><p>Explore pricing and revenue strategies that help you make informed decisions for your property.</p><a href="#contact" aria-label="Ask about revenue strategy">Ask about this service</a></article>
          <article className="service-card reveal"><div className="service-top"><span className="service-icon">✺</span><span>05 / INSPIRE</span></div><h3>Digital Marketing</h3><p>Build your presence through social media, search visibility and campaigns that tell your property&apos;s story.</p><a href="#contact" aria-label="Ask about digital marketing">Ask about this service</a></article>
          <article className="service-card reveal"><div className="service-top"><span className="service-icon">◎</span><span>06 / CREATE</span></div><h3>Photo &amp; Video Content</h3><p>Bring the guest experience to life with compelling visual content for your website and social channels.</p><a href="#contact" aria-label="Ask about photo and video content">Ask about this service</a></article>
        </div>
      </div>
    </section>

    <section className="solutions section-pad" id="solutions">
      <div className="container solutions-grid">
        <div className="solutions-copy reveal"><div className="eyebrow"><span className="eyebrow-line"></span> SMARTER HOTEL DISTRIBUTION</div><h2>Be seen in more places. <em>Stay connected.</em></h2><p>Today&apos;s guests discover stays in many ways. A clear distribution and direct booking strategy helps your property show up across the journey.</p><a className="button button-dark" href="#contact">Find your solution</a></div>
        <div className="solutions-panel reveal">
          <div className="solutions-panel-top"><span>YOUR DIGITAL ECOSYSTEM</span><span>✳</span></div>
          <div className="solution-row"><span className="solution-number">01</span><div><h3>Online travel platforms</h3><p>Manage your presence on channels including Booking.com, Airbnb and Expedia.</p></div></div>
          <div className="solution-row"><span className="solution-number">02</span><div><h3>Channel &amp; property systems</h3><p>Ask us about connecting your channel manager and property management system.</p></div></div>
          <div className="solution-row"><span className="solution-number">03</span><div><h3>Your own direct channel</h3><p>Give guests a welcoming website and a convenient path to book directly.</p></div></div>
          <p className="solutions-disclaimer">Available integrations and features depend on your property and chosen setup.</p>
        </div>
      </div>
    </section>

    <section className="feature section-pad" id="approach">
      <div className="container feature-grid">
        <div className="feature-visual reveal"><div className="feature-image"></div><div className="feature-tag"><span>✳</span><strong>Made for<br />memorable stays.</strong></div></div>
        <div className="feature-copy reveal"><div className="eyebrow"><span className="eyebrow-line"></span> THE SL HOTEL SOLUTIONS WAY</div><h2>A little more personal.<br /><em>A lot more purposeful.</em></h2><p>No two properties are alike. We take the time to understand yours, then bring the right ideas and tools together to help you move forward.</p>
          <div className="approach-list"><div><span>01</span><strong>We listen first</strong><small>Your goals and your property's story guide the way.</small></div><div><span>02</span><strong>We build with intention</strong><small>Practical digital solutions tailored to your needs.</small></div><div><span>03</span><strong>We grow together</strong><small>A partner to support you beyond the first step.</small></div></div>
        </div>
      </div>
    </section>

    <section className="gallery-section section-pad" id="gallery">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <div className="eyebrow"><span className="eyebrow-line"></span> VISUAL INSPIRATION</div>
            <h2>Stays crafted to <em>remember.</em></h2>
          </div>
          <p>From boutique villas to tropical resorts, great imagery helps every property stand out and inspire bookings.</p>
        </div>
        <div className="gallery-grid reveal">
          <figure className="gallery-card">
            <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=85" alt="Luxury resort suite with serene pool view" loading="lazy" />
            <figcaption>Resort Escapes</figcaption>
          </figure>
          <figure className="gallery-card">
            <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=85" alt="Boutique hotel pool and outdoor lounge" loading="lazy" />
            <figcaption>Boutique Villas</figcaption>
          </figure>
          <figure className="gallery-card">
            <img src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1000&q=85" alt="Warmly lit hotel courtyard and architecture" loading="lazy" />
            <figcaption>Signature Architecture</figcaption>
          </figure>
          <figure className="gallery-card">
            <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=85" alt="Tropical poolside resort at golden hour" loading="lazy" />
            <figcaption>Poolside Experiences</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section className="faq section-pad" id="faq">
      <div className="container faq-grid"><div className="reveal"><div className="eyebrow"><span className="eyebrow-line"></span> GOOD TO KNOW</div><h2>A few things you <em>might be wondering.</em></h2><p className="faq-intro">Every property is different. If you have a question about yours, we&apos;re happy to help.</p><a className="underlined-link" href="#contact">Talk to our team</a></div>
        <div className="faq-list reveal">
          <details><summary>What types of properties do you work with?<span>+</span></summary><p>Our solutions are designed for hospitality businesses, including hotels, villas, resorts and guesthouses.</p></details>
          <details><summary>Can you help with online travel platforms?<span>+</span></summary><p>Yes. We can discuss OTA management and channel management for platforms such as Booking.com, Airbnb and Expedia.</p></details>
          <details><summary>Can you help us get more direct bookings?<span>+</span></summary><p>We offer hotel website and direct booking solutions. Contact us to discuss the setup that suits your property.</p></details>
          <details><summary>How do I get started?<span>+</span></summary><p>Send us a message with your property details, your current setup and what you would like to improve. We&apos;ll discuss the next steps with you.</p></details>
        </div>
      </div>
    </section>

    <section className="contact-section" id="contact">
      <div className="container contact-inner reveal">
        <div className="contact-grid">
          <div>
            <div className="eyebrow"><span className="eyebrow-line"></span> LET&apos;S CREATE SOMETHING GOOD</div>
            <h2>Your next chapter<br />starts <em>here.</em></h2>
            <p>Ready to give your property the attention it deserves? Let&apos;s talk about what&apos;s possible.</p>
            <div className="contact-actions">
              <a className="button button-light" href="https://wa.me/94768027676?text=Hello%20SL%20Hotel%20Solutions%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20services." target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp</a>
              <a href="mailto:slhotelsolutions@gmail.com" className="contact-email">or send us an email</a>
            </div>
          </div>
          <div className="contact-details-card">
            <div className="contact-detail-item">
              <span className="contact-detail-label">ADDRESS</span>
              <span className="contact-company">Dewasiri Properties (Pvt) Ltd - PV 00273188</span>
              <a href="https://www.google.com/maps/search/?api=1&query=227%2F4D%2C+Morris+Road%2C+Ambalanwaththa%2C+Galle%2C+Sri+Lanka" target="_blank" rel="noopener noreferrer">227/4D, Morris Road, Ambalanwaththa, Galle</a>
            </div>
            <div className="contact-detail-item">
              <span className="contact-detail-label">PHONE &amp; WHATSAPP</span>
              <a href="tel:+94768027676">076 802 7676</a>
            </div>
            <div className="contact-detail-item">
              <span className="contact-detail-label">EMAIL</span>
              <a href="mailto:slhotelsolutions@gmail.com">slhotelsolutions@gmail.com</a>
            </div>
          </div>
        </div>
        <div className="contact-decoration" aria-hidden="true">✳</div>
      </div>
    </section>
    <section className="location-section section-pad" id="location">
      <div className="container reveal">
        <div className="section-heading location-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-line"></span> OUR LOCATION</div>
            <h2>Find us in <em>Galle.</em></h2>
          </div>
          <div className="location-copy">
            <p className="location-company">Dewasiri Properties (Pvt) Ltd - PV 00273188</p>
            <p>227/4D, Morris Road, Ambalanwaththa, Galle</p>
            <a className="underlined-link" href="https://www.google.com/maps/search/?api=1&query=227%2F4D%2C+Morris+Road%2C+Ambalanwaththa%2C+Galle%2C+Sri+Lanka" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
          </div>
        </div>
        <div className="map-frame">
          <iframe
            title="SL Hotel Solutions location on Google Maps"
            src="https://www.google.com/maps?q=227%2F4D%2C%20Morris%20Road%2C%20Ambalanwaththa%2C%20Galle%2C%20Sri%20Lanka&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  </main>
  <footer className="footer"><div className="container footer-main"><div><a className="brand footer-brand" href="#top"><img className="brand-logo" src="/logo.png" alt="SL Hotel Solutions" /></a><p>Helping remarkable stays get<br />the attention they deserve.</p></div><div className="footer-links"><div><strong>EXPLORE</strong><a href="#about">About us</a><a href="#services">Our services</a><a href="#solutions">Solutions</a><a href="#approach">Our approach</a><a href="#gallery">Gallery</a><a href="#faq">FAQs</a><a href="#location">Location</a></div><div><strong>GET IN TOUCH</strong><a href="tel:+94768027676">076 802 7676</a><a href="mailto:slhotelsolutions@gmail.com">slhotelsolutions@gmail.com</a><a href="https://wa.me/94768027676" target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="https://www.facebook.com/p/SL-Hotel-Solutions-61553480731019/" target="_blank" rel="noopener noreferrer">Facebook</a><span className="footer-company">Dewasiri Properties (Pvt) Ltd - PV 00273188</span><span>227/4D, Morris Road, Ambalanwaththa, Galle</span></div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} SL Hotel Solutions. All rights reserved.</span><a href="#top">BACK TO TOP</a></div></footer>

    </>
  );
}
