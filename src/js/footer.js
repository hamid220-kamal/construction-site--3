/* Footer Logic */
import '../style/footer.css';

export function initFooter() {
  const footerElement = document.getElementById('footer');
  if (!footerElement) return;

  const footerHTML = `
    <footer class="footer">
      <div class="container footer-grid">
        <div class="footer-col">
          <img src="/assets/wehouse_logo.png" alt="Wehouse Logo" style="height: 40px; margin-bottom: 20px; filter: brightness(0) invert(1);">
          <p>Wehouse is India's leading tech-powered smart home construction company. We bring transparency, quality, and technology together to build your dream home.</p>
          <div class="social-links">
            <a href="#"><i class="fab fa-facebook-f"></i></a>
            <a href="#"><i class="fab fa-twitter"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
            <a href="#"><i class="fab fa-linkedin-in"></i></a>
          </div>
        </div>

        <div class="footer-col">
          <h3>Quick Links</h3>
          <ul class="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about.html">About Us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="/portfolio.html">Portfolio</a></li>
            <li><a href="/contact.html">Contact Us</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Our Services</h3>
          <ul class="footer-links">
            <li><a href="/residential.html">Residential Construction</a></li>
            <li><a href="/commercial.html">Commercial Construction</a></li>
            <li><a href="/architecture.html">Architecture Service</a></li>
            <li><a href="/interiors.html">Interiors</a></li>
            <li><a href="/pmc.html">Project Management</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Contact Us</h3>
          <p><i class="fas fa-map-marker-alt" style="color: var(--primary-color);"></i> Hyderabad, Chennai, Bangalore, Vizag</p>
          <p><i class="fas fa-phone" style="color: var(--primary-color);"></i> +91 90000 00000</p>
          <p><i class="fas fa-envelope" style="color: var(--primary-color);"></i> info@wehouse.in</p>
        </div>
      </div>
      <div class="container footer-bottom">
        <p>&copy; 2026 Wehouse. All Rights Reserved. | Designed for Excellence</p>
      </div>
    </footer>
  `;

  footerElement.innerHTML = footerHTML;
}
