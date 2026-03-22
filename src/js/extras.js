/* Extras Logic (E-Monitoring, Packages, Cities) */
import '../style/extras.css';

export function initExtras() {
  const monitoringSection = document.getElementById('e-monitoring');
  const packagesSection = document.getElementById('packages');
  const citiesSection = document.getElementById('cities-section');
  const ctaBottomSection = document.getElementById('cta-bottom');

  if (monitoringSection) {
    monitoringSection.innerHTML = `
      <section class="e-monitoring section-padding">
        <div class="container">
          <div class="monitoring-grid" style="display: grid; grid-template-columns: 1fr 1.2fr; gap: 60px; align-items: center;">
            <div class="monitoring-image reveal">
              <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop" 
                   alt="E-Monitoring App" loading="lazy" style="border-radius: 10px; box-shadow: var(--shadow-md);">
            </div>
            <div class="monitoring-text reveal">
              <h2 style="font-size: 34px; margin-bottom: 20px;">Smart E-Monitoring</h2>
              <p style="color: var(--text-light); margin-bottom: 25px;">Experience complete transparency with our proprietary e-monitoring system. Track every brick, every bag of cement, and every milestone from your smartphone. Log in from anywhere in the world to see your project's heartbeat.</p>
              <ul class="monitoring-list" style="list-style: none; margin-bottom: 30px;">
                <li style="display: flex; gap: 10px; margin-bottom: 12px; align-items: center;"><i class="fas fa-check-circle" style="color: var(--primary-color);"></i> Daily Progress Reports (DPR)</li>
                <li style="display: flex; gap: 10px; margin-bottom: 12px; align-items: center;"><i class="fas fa-check-circle" style="color: var(--primary-color);"></i> Real-time Site Photos & Milestones</li>
                <li style="display: flex; gap: 10px; margin-bottom: 12px; align-items: center;"><i class="fas fa-check-circle" style="color: var(--primary-color);"></i> Material Consumption Tracking</li>
                <li style="display: flex; gap: 10px; margin-bottom: 12px; align-items: center;"><i class="fas fa-check-circle" style="color: var(--primary-color);"></i> Quality Control Audit Reports</li>
              </ul>
              <a href="/about.html" class="btn btn-primary">Learn More About Tech</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  if (packagesSection) {
    packagesSection.innerHTML = `
      <section class="packages section-padding" style="background: #fff;">
        <div class="container">
          <div class="section-header reveal">
            <h2>Construction Packages</h2>
            <p>Quality materials and transparent pricing for every home need</p>
          </div>
          <div class="packages-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px;">
            <div class="package-card reveal" style="padding: 40px; background: #f9f9f9; border-radius: 8px; text-align: center; border-bottom: 3px solid transparent; transition: var(--transition-smooth);">
              <h3 style="margin-bottom: 15px;">Smart Home</h3>
              <div style="font-size: 32px; font-weight: 700; color: var(--primary-color); margin-bottom: 15px;">₹1599<span style="font-size: 16px; color: #999;">/sft</span></div>
              <p style="font-size: 14px; color: var(--text-light); line-height: 1.6; margin-bottom: 25px;">Perfect for budget-conscious home builders without compromising on quality standards.</p>
              <a href="/residential.html" class="btn btn-primary" style="padding: 10px 20px; font-size: 13px;">View Details</a>
            </div>
            <div class="package-card reveal" style="padding: 40px; background: #fff; border-radius: 8px; text-align: center; border: 2px solid var(--primary-color); box-shadow: var(--shadow-md); transform: scale(1.05);">
              <div style="background: var(--primary-color); color: #fff; display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700; margin-bottom: 10px; text-transform: uppercase;">Most Popular</div>
              <h3 style="margin-bottom: 15px;">Classic Home</h3>
              <div style="font-size: 32px; font-weight: 700; color: var(--primary-color); margin-bottom: 15px;">₹1899<span style="font-size: 16px; color: #999;">/sft</span></div>
              <p style="font-size: 14px; color: var(--text-light); line-height: 1.6; margin-bottom: 25px;">Our most recommended package with premium materials and full tech-integration.</p>
              <a href="/residential.html" class="btn btn-primary" style="padding: 10px 20px; font-size: 13px;">View Details</a>
            </div>
            <div class="package-card reveal" style="padding: 40px; background: #f9f9f9; border-radius: 8px; text-align: center; border-bottom: 3px solid transparent; transition: var(--transition-smooth);">
              <h3 style="margin-bottom: 15px;">Royal Home</h3>
              <div style="font-size: 32px; font-weight: 700; color: var(--primary-color); margin-bottom: 15px;">₹2299<span style="font-size: 16px; color: #999;">/sft</span></div>
              <p style="font-size: 14px; color: var(--text-light); line-height: 1.6; margin-bottom: 25px;">Luxury construction with top-tier premium finishes and high-end material selection.</p>
              <a href="/residential.html" class="btn btn-primary" style="padding: 10px 20px; font-size: 13px;">View Details</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  if (citiesSection) {
    citiesSection.innerHTML = `
      <section class="cities section-padding" style="background: #f8f8f8;">
        <div class="container">
          <div class="section-header reveal">
            <h2>Currently Building In</h2>
            <p>Our operational cities where we are delivering dream homes</p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;">
            <div class="reveal" style="text-align: center; background: #fff; padding: 25px; border-radius: 8px; box-shadow: var(--shadow-sm);">
                <i class="fas fa-map-marker-alt" style="color: var(--primary-color); font-size: 24px; margin-bottom: 10px;"></i>
                <h4 style="margin-bottom: 5px;">Hyderabad</h4>
                <p style="font-size: 12px; color: var(--text-light);">50+ Active Projects</p>
            </div>
            <div class="reveal" style="text-align: center; background: #fff; padding: 25px; border-radius: 8px; box-shadow: var(--shadow-sm);">
                <i class="fas fa-map-marker-alt" style="color: var(--primary-color); font-size: 24px; margin-bottom: 10px;"></i>
                <h4 style="margin-bottom: 5px;">Bangalore</h4>
                <p style="font-size: 12px; color: var(--text-light);">Coming Soon</p>
            </div>
             <div class="reveal" style="text-align: center; background: #fff; padding: 25px; border-radius: 8px; box-shadow: var(--shadow-sm);">
                <i class="fas fa-map-marker-alt" style="color: var(--primary-color); font-size: 24px; margin-bottom: 10px;"></i>
                <h4 style="margin-bottom: 5px;">Chennai</h4>
                <p style="font-size: 12px; color: var(--text-light);">Coming Soon</p>
            </div>
             <div class="reveal" style="text-align: center; background: #fff; padding: 25px; border-radius: 8px; box-shadow: var(--shadow-sm);">
                <i class="fas fa-map-marker-alt" style="color: var(--primary-color); font-size: 24px; margin-bottom: 10px;"></i>
                <h4 style="margin-bottom: 5px;">Vizag</h4>
                <p style="font-size: 12px; color: var(--text-light);">Operations Wing</p>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  if (ctaBottomSection) {
    ctaBottomSection.innerHTML = `
      <section class="cta-bottom reveal" style="background: #222; padding: 80px 0; color: #fff; text-align: center;">
        <div class="container">
          <h2 style="font-size: 38px; margin-bottom: 20px;">Still Thinking About It?</h2>
          <p style="font-size: 18px; margin-bottom: 40px; opacity: 0.8; max-width: 700px; margin-left: auto; margin-right: auto;">Join 200+ happy families who transformed their construction dreams into reality with Wehouse.</p>
          <div style="display: flex; gap: 20px; justify-content: center;">
            <a href="/contact.html" class="btn btn-primary" style="padding: 16px 40px;">Get Free Consultation</a>
            <a href="https://wa.me/919000000000" class="btn" style="background: transparent; border: 2px solid #fff; padding: 16px 40px; color: #fff;">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    `;
  }
}
