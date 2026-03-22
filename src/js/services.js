/* Services Section Logic */
import '../style/services.css';

export function initServices() {
  const servicesSection = document.getElementById('services');
  if (!servicesSection) return;

  const services = [
    {
      icon: 'fas fa-home',
      title: 'Residential Construction',
      desc: 'You Dream, We Deliver! Let us build your "Dream Home" with end-to-end management.',
      link: '/residential.html'
    },
    {
      icon: 'fas fa-building',
      title: 'Commercial Construction',
      desc: 'Hassle-Free Execution by Our Expert Team tailored to your commercial needs.',
      link: '/commercial.html'
    },
    {
      icon: 'fas fa-drafting-compass',
      title: 'Architecture & Structure',
      desc: 'Get Tailored Fit Designs by our top-tier In-house Architects.',
      link: '/architecture.html'
    },
    {
      icon: 'fas fa-couch',
      title: 'Interiors & Smart Home',
      desc: 'Get Beautiful, Smart & Customized Homes with complete IoT integration.',
      link: '/interiors.html'
    },
    {
      icon: 'fas fa-tasks',
      title: 'Project Management',
      desc: 'Get our Team of Experts to effectively manage and deliver your project on time.',
      link: '/pmc.html'
    }
  ];

  let servicesHTML = `
    <section class="services section-padding">
      <div class="container text-center">
        <div class="section-header reveal">
          <h2>Our Services</h2>
          <p>End-to-end solutions for all your construction needs</p>
        </div>
        <div class="services-grid">
          ${services.map(service => `
            <div class="service-card reveal">
              <div class="service-icon"><i class="${service.icon}"></i></div>
              <h3>${service.title}</h3>
              <p>${service.desc}</p>
              <a href="${service.link}" class="btn btn-primary" style="margin-top:15px; padding:8px 15px; font-size:14px;">Explore More</a>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  servicesSection.innerHTML = servicesHTML;
}
