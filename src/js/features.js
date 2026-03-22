/* Features & Process Logic - Expanded */
import '../style/features.css';

export function initFeatures() {
  const whySection = document.getElementById('why-wehouse');
  const howSection = document.getElementById('how-it-works');

  if (whySection) {
    whySection.innerHTML = `
      <section class="features section-padding">
        <div class="container">
          <div class="section-header reveal">
            <h2>Why Choose Wehouse?</h2>
            <p>India's No.1 tech powered construction and monitoring services</p>
          </div>
          
          <div class="features-grid">
            <div class="feature-item reveal">
              <div class="feature-icon"><i class="fas fa-user-tie"></i></div>
              <div class="feature-text">
                <h4>Professional Service</h4>
                <p>‘Best in class’ service ensured with our experienced in-house Design & Construction team.</p>
              </div>
            </div>
            <div class="feature-item reveal">
              <div class="feature-icon"><i class="fas fa-user-shield"></i></div>
              <div class="feature-text">
                <h4>Insured Work</h4>
                <p>Your Structure is insured with us. Any issue- post construction, we have your back.</p>
              </div>
            </div>
            <div class="feature-item reveal">
              <div class="feature-icon"><i class="fas fa-search-dollar"></i></div>
              <div class="feature-text">
                <h4>100% Transparency</h4>
                <p>No Hidden Charges. Every detail is as clear as a crystal in our pricing.</p>
              </div>
            </div>
            <div class="feature-item reveal">
              <div class="feature-icon"><i class="fas fa-map-marked-alt"></i></div>
              <div class="feature-text">
                <h4>Digital Tracking</h4>
                <p>Track your work progress digitally with a simple login for total control.</p>
              </div>
            </div>
            <div class="feature-item reveal">
              <div class="feature-icon"><i class="fas fa-check-double"></i></div>
              <div class="feature-text">
                <h4>Quality Assurance</h4>
                <p>‘Right quality for the right price’. 600+ quality checks conducted on site.</p>
              </div>
            </div>
            <div class="feature-item reveal">
              <div class="feature-icon"><i class="fas fa-shipping-fast"></i></div>
              <div class="feature-text">
                <h4>On-time Delivery</h4>
                <p>We are ‘on time every time’. Ensuring no cost overruns due to delays.</p>
              </div>
            </div>
            <div class="feature-item reveal">
              <div class="feature-icon"><i class="fas fa-tags"></i></div>
              <div class="feature-text">
                <h4>Flexible Pricing Models</h4>
                <p>Customize quotes tailored to your choice and convenience.</p>
              </div>
            </div>
            <div class="feature-item reveal">
              <div class="feature-icon"><i class="fas fa-gavel"></i></div>
              <div class="feature-text">
                <h4>Curbing Malpractices</h4>
                <p>New age technology assistance to check and curb all fraudulent practices.</p>
              </div>
            </div>
            <div class="feature-item reveal">
              <div class="feature-icon"><i class="fas fa-hand-holding-usd"></i></div>
              <div class="feature-text">
                <h4>No Cost Overruns</h4>
                <p>100% No Cost Overrun Policy once we finalize a quote.</p>
              </div>
            </div>
            <div class="feature-item reveal">
              <div class="feature-icon"><i class="fas fa-laptop-code"></i></div>
              <div class="feature-text">
                <h4>Proprietary Tech</h4>
                <p>Tech-based planning, execution, and monitoring for maximum efficiency.</p>
              </div>
            </div>
          </div>

          <div class="principles-4t reveal" style="margin-top: 60px; text-align: center;">
            <h3>Built on the 4T's Principle</h3>
            <div class="t-grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 30px;">
              <div class="t-item"><strong>Transparency</strong><br><small>End to cheating</small></div>
              <div class="t-item"><strong>Time</strong><br><small>On-time delivery</small></div>
              <div class="t-item"><strong>Tracking</strong><br><small>Control every bit</small></div>
              <div class="t-item"><strong>Technology</strong><br><small>Efficient result</small></div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  if (howSection) {
    howSection.innerHTML = `
      <section class="process section-padding">
        <div class="container">
          <div class="section-header reveal">
            <h2>How It Works ?</h2>
            <p>Addressing regular construction challenges with cutting-edge technology</p>
          </div>
          <div class="process-grid">
            <div class="process-item reveal">
              <div class="process-step">1</div>
              <h4>Consultation</h4>
              <p>Discuss your requirements and get a free estimate.</p>
            </div>
            <div class="process-item reveal">
              <div class="process-step">2</div>
              <h4>Planning/Design</h4>
              <p>Architecture and structural designs by experts.</p>
            </div>
            <div class="process-item reveal">
              <div class="process-step">3</div>
              <h4>Execution</h4>
              <p>Construction execution with live e-monitoring.</p>
            </div>
            <div class="process-item reveal">
              <div class="process-step">4</div>
              <h4>Handover</h4>
              <p>Final quality check and smooth home handover.</p>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}
