/* Hero Section Logic */
import '../style/hero.css';

export function initHero() {
  const heroSection = document.getElementById('hero');
  if (!heroSection) return;
  
  const heroHTML = `
    <section class="hero" id="hero-section">
      <div class="container hero-content">
        <div class="hero-text reveal">
          <h1>WE BUILD YOUR <br><span>'DREAM HOME'</span></h1>
          <p>India's leading tech-powered smart home construction company. We provide end-to-end transparency, quality, and on-time delivery.</p>
          <div class="hero-actions">
            <a href="#services" class="btn btn-primary">Check Services</a>
          </div>
        </div>
        
        <div class="hero-form reveal">
          <h3>Free Consultation</h3>
          <p>Take the first step towards your dream home</p>
          <form id="consultationForm">
            <div class="form-group">
              <input type="text" class="form-control" placeholder="Full Name" required>
            </div>
            <div class="form-group">
              <input type="email" class="form-control" placeholder="Email Address" required>
            </div>
            <div class="form-group">
              <input type="tel" class="form-control" placeholder="Phone Number" required>
            </div>
            <div class="form-group">
              <select class="form-control" required>
                <option value="" disabled selected>Select Your City</option>
                <option value="hyderabad">Hyderabad</option>
                <option value="chennai">Chennai</option>
                <option value="bangalore">Bangalore</option>
                <option value="vizag">Vizag</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary">Book Now</button>
          </form>
        </div>
      </div>
    </section>
  `;

  heroSection.innerHTML = heroHTML;

  // Form submission handler (mock)
  const form = document.getElementById('consultationForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your interest! Our team will contact you shortly.');
      form.reset();
    });
  }
}
