/* Navbar Logic */
import '../style/navbar.css';

export function initNavbar() {
  const header = document.getElementById('header');
  
  const navbarHTML = `
    <nav class="header">
      <div class="container nav-container">
        <div class="logo">
          <a href="/">
            <img src="/assets/wehouse_logo.png" alt="Wehouse Logo" onerror="this.src='https://placehold.co/150x50/f19e1f/ffffff?text=Wehouse'">
          </a>
        </div>
        
        <div class="nav-links" id="navLinks">
          <div class="nav-item">
            <a href="/" class="nav-link">Home</a>
          </div>
          <div class="nav-item dropdown">
            <a href="#" class="nav-link">Services <i class="fas fa-chevron-down"></i></a>
            <div class="dropdown-menu">
              <a href="/residential.html" class="dropdown-link">Residential Construction</a>
              <a href="/commercial.html" class="dropdown-link">Commercial Construction</a>
              <a href="/architecture.html" class="dropdown-link">Architecture Design</a>
              <a href="/interiors.html" class="dropdown-link">Interior Design</a>
              <a href="/pmc.html" class="dropdown-link">Project Management</a>
            </div>
          </div>
          <div class="nav-item dropdown">
            <a href="#" class="nav-link">Cities <i class="fas fa-chevron-down"></i></a>
            <div class="dropdown-menu">
              <a href="/?city=hyderabad" class="dropdown-link">Hyderabad</a>
              <a href="/?city=chennai" class="dropdown-link">Chennai</a>
              <a href="/?city=bangalore" class="dropdown-link">Bangalore</a>
              <a href="/?city=vizag" class="dropdown-link">Vizag</a>
            </div>
          </div>
          <div class="nav-item dropdown">
            <a href="/portfolio.html" class="nav-link">Portfolio <i class="fas fa-chevron-down"></i></a>
            <div class="dropdown-menu">
              <a href="/portfolio.html#residential-projects" class="dropdown-link">Residential Projects</a>
              <a href="/portfolio.html#commercial-projects" class="dropdown-link">Commercial Projects</a>
              <a href="/portfolio.html#interior-projects" class="dropdown-link">Interior Projects</a>
              <a href="/portfolio.html#ongoing-projects" class="dropdown-link">Ongoing Projects</a>
            </div>
          </div>
          <div class="nav-item">
            <a href="/about.html" class="nav-link">About Us</a>
          </div>
          <div class="nav-item">
            <a href="/contact.html" class="nav-link">Contact</a>
          </div>
          <div class="nav-item">
            <a href="/contact.html" class="btn btn-primary">Get a Quote</a>
          </div>
        </div>

        <div class="mobile-toggle" id="mobileToggle">
          <i class="fas fa-bars"></i>
        </div>
      </div>
    </nav>
  `;

  header.innerHTML = navbarHTML;

  // Sticky Header on Scroll
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('.header');
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    });
  }

  // Handle dropdowns on mobile
  const dropdowns = document.querySelectorAll('.nav-item.dropdown');
  dropdowns.forEach(dropdown => {
    dropdown.addEventListener('click', (e) => {
      if (window.innerWidth <= 992) {
        // Only toggle if clicking the parent link
        if (e.target.classList.contains('nav-link') || e.target.parentElement.classList.contains('nav-link')) {
          e.preventDefault();
          dropdown.classList.toggle('active');
        }
      }
    });
  });
}
