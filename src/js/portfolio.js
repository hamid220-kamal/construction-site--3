/* Portfolio Section Logic */
import '../style/portfolio.css';

export function initPortfolio() {
  const portfolioSection = document.getElementById('portfolio');
  if (!portfolioSection) return;

  const projects = [
    {
      title: 'Modern Villa',
      location: 'Hyderabad',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Luxury Apartment',
      location: 'Chennai',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Smart Home',
      location: 'Bangalore',
      image: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Commercial Office',
      location: 'Hyderabad',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Residential Complex',
      location: 'Vizag',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Eco-Friendly Home',
      location: 'Chennai',
      image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=800&auto=format&fit=crop'
    }
  ];

  const portfolioHTML = `
    <section class="portfolio section-padding">
      <div class="container">
        <div class="section-header reveal">
          <h2>Our Portfolio</h2>
          <p>A glimpse of our successfully completed projects</p>
        </div>
        <div class="portfolio-grid">
          ${projects.map(project => `
            <div class="portfolio-item reveal">
              <img src="${project.image}" alt="${project.title}" loading="lazy">
              <div class="portfolio-overlay">
                <h4>${project.title}</h4>
                <p>${project.location}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  portfolioSection.innerHTML = portfolioHTML;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(portfolioSection);
}
