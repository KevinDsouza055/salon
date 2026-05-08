/* Injects shared nav, mobile menu, footer, floating book button, lightbox, grain */
(() => {
  const nav = `
  <nav class="nav" aria-label="Primary">
    <a href="index.html" class="brand">LUMINA<small>· SALON ·</small></a>
    <ul class="nav-links">
      <li><a href="index.html"><span>Home</span></a></li>
      <li><a href="about.html"><span>About</span></a></li>
      <li><a href="services.html"><span>Services</span></a></li>
      <li><a href="bridal-services.html"><span>Bridal</span></a></li>
      <li><a href="gallery.html"><span>Gallery</span></a></li>
      <li><a href="testimonials.html"><span>Stories</span></a></li>
      <li><a href="contact.html"><span>Contact</span></a></li>
    </ul>
    <a href="book-appointment.html" class="btn desktop"><span>Book Now</span>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
    </a>
    <button class="burger" aria-label="Open menu"><span></span><span></span><span></span></button>
  </nav>
  <div class="mobile-menu" aria-hidden="true">
    <ul>
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="services.html">Services</a></li>
      <li><a href="bridal-services.html">Bridal</a></li>
      <li><a href="hair-services.html">Hair</a></li>
      <li><a href="skin-beauty.html">Skin & Beauty</a></li>
      <li><a href="gallery.html">Gallery</a></li>
      <li><a href="book-appointment.html" class="italic-serif"><em>Book Now →</em></a></li>
    </ul>
    <div class="meta">123 Madison Avenue · NYC · +1 212 555 0188</div>
  </div>`;

  const footer = `
  <footer>
    <div class="wrap">
      <div class="foot-cta">
        <h2>Begin your <em>ritual</em><br>of becoming.</h2>
        <div>
          <p style="color:rgba(251,247,240,.7);margin-bottom:24px">Reserve your private appointment with one of our master stylists. Limited weekly availability.</p>
          <a href="book-appointment.html" class="btn btn--gold"><span>Book Appointment</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
      <div class="foot-cols">
        <div>
          <div class="foot-brand">LUMINA</div>
          <p style="color:rgba(251,247,240,.65);max-width:32ch">A sanctuary of quiet luxury — where craft, care and contemporary beauty meet on Madison Avenue.</p>
          <form class="newsletter" data-demo>
            <input type="email" required placeholder="Your email address" aria-label="Email">
            <button type="submit">Subscribe</button>
          </form>
        </div>
        <div>
          <h6>Explore</h6>
          <a href="about.html">About</a><a href="services.html">Services</a><a href="gallery.html">Gallery</a><a href="testimonials.html">Stories</a><a href="faq.html">FAQ</a>
        </div>
        <div>
          <h6>Services</h6>
          <a href="hair-services.html">Hair</a><a href="skin-beauty.html">Skin & Beauty</a><a href="bridal-services.html">Bridal</a><a href="services.html">All Services</a>
        </div>
        <div>
          <h6>Visit</h6>
          <a>123 Madison Avenue</a><a>New York, NY 10016</a><a href="tel:+12125550188">+1 (212) 555-0188</a><a href="mailto:hello@lumina.salon">hello@lumina.salon</a>
        </div>
      </div>
      <div class="foot-bot">
        <div>© 2026 LUMINA Salon · All rights reserved</div>
        <div>Crafted with care in New York · Privacy · Terms</div>
      </div>
    </div>
  </footer>`;

  const floatBtn = `
  <a href="book-appointment.html" class="float-book" aria-label="Book appointment">
    <svg viewBox="0 0 100 100"><defs><path id="circ" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"/></defs><text fill="currentColor" font-family="Inter" font-size="9" letter-spacing="2.5"><textPath href="#circ">BOOK NOW · RESERVE · BOOK NOW · RESERVE · </textPath></text></svg>
    <span class="center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></span>
  </a>`;

  const lightbox = `<div class="lightbox" aria-hidden="true"><button class="x" aria-label="Close">×</button><img alt=""></div>`;

  document.body.insertAdjacentHTML('afterbegin', `<div class="grain" aria-hidden="true"></div>` + nav);
  document.body.insertAdjacentHTML('beforeend', footer + floatBtn + lightbox);
})();