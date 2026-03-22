/* Stats Section Logic */
import '../style/stats.css';

export function initStats() {
  const statsSection = document.getElementById('stats');
  if (!statsSection) return;

  const statsHTML = `
    <section class="stats section-padding">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-item reveal">
            <div class="stat-icon"><i class="fas fa-users"></i></div>
            <span class="stat-number" data-target="2000">0</span>
            <span class="stat-label">Workforce</span>
          </div>
          <div class="stat-item reveal">
            <div class="stat-icon"><i class="fas fa-award"></i></div>
            <span class="stat-number" data-target="25">0</span>
            <span class="stat-label">Years Experience</span>
          </div>
          <div class="stat-item reveal">
            <div class="stat-icon"><i class="fas fa-building"></i></div>
            <span class="stat-number" data-target="900000">0</span>
            <span class="stat-label">Sft Built Up Area</span>
          </div>
          <div class="stat-item reveal">
            <div class="stat-icon"><i class="fas fa-tasks"></i></div>
            <span class="stat-number" data-target="200">0</span>
            <span class="stat-label">Projects Completed</span>
          </div>
        </div>
      </div>
    </section>
  `;

  statsSection.innerHTML = statsHTML;

  const counters = document.querySelectorAll('.stat-number');
  const speed = 200;

  const animateCounters = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText.replace(/,/g, '');
        const inc = target / speed;

        if (count < target) {
          const nextCount = Math.ceil(count + inc);
          counter.innerText = nextCount >= target ? target.toLocaleString() + '+' : nextCount.toLocaleString();
          setTimeout(updateCount, 1);
        } else {
          counter.innerText = target.toLocaleString() + '+';
        }
      };
      updateCount();
    });
  };

  // Trigger animation when section is in view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(statsSection);
}
