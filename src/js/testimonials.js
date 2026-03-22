/* Testimonials Logic */
import '../style/testimonials.css';

export function initTestimonials() {
  const testimonialsSection = document.getElementById('testimonials');
  if (!testimonialsSection) return;

  const testimonials = [
    {
      name: 'Ravi Kumar',
      role: 'Home Owner',
      quote: 'Wehouse made my dream home a reality with zero stress. Their tech-driven monitoring kept me informed every step of the way.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop'
    },
    {
      name: 'Sneha Reddy',
      role: 'Villa Owner',
      quote: 'The quality of construction and the professionalism of the team is unmatched. Highly recommend for anyone looking for hassle-free building.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop'
    },
    {
      name: 'Anil Verma',
      role: 'Commercial Developer',
      quote: 'I used their project management services for my office building. Their transparent pricing and on-time delivery were impressive.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop'
    }
  ];

  testimonialsSection.innerHTML = `
    <section class="testimonials">
      <div class="container">
        <div class="section-header reveal">
          <h2>Client Stories</h2>
          <p>What our happy homeowners say about their Wehouse journey</p>
        </div>
        <div class="testimonials-grid">
          ${testimonials.map(t => `
            <div class="testimonial-card reveal">
              <p class="testimonial-quote">"${t.quote}"</p>
              <div class="testimonial-author">
                <div class="author-img" style="background-image: url('${t.image}')"></div>
                <div class="author-info">
                  <h5>${t.name}</h5>
                  <span>${t.role}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(testimonialsSection);
}
