// Main entry point for the wehouse.in clone
import './style/main.css';
import { initNavbar } from './js/navbar.js';
import { initHero } from './js/hero.js';
import { initStats } from './js/stats.js';
import { initServices } from './js/services.js';
import { initPortfolio } from './js/portfolio.js';
import { initTestimonials } from './js/testimonials.js';
import { initFeatures } from './js/features.js';
import { initExtras } from './js/extras.js';
import { initBlogs } from './js/blogs.js';
import { initFooter } from './js/footer.js';
import { initReveal } from './js/utils.js';

document.addEventListener('DOMContentLoaded', () => {
  console.log('Wehouse Clone: Bootstrapping app...');
  
  const safeExecute = (name, fn) => {
    try {
      if (typeof fn === 'function') {
        fn();
        // console.log(`✓ ${name} initialized`);
      } else {
        console.warn(`! ${name} is not a function`);
      }
    } catch (e) {
      console.error(`X Error in ${name}:`, e);
    }
  };

  // Execute each module and catch errors to prevent full app crash
  safeExecute('Navbar', initNavbar);
  safeExecute('Hero', initHero);
  safeExecute('Stats', initStats);
  safeExecute('Services', initServices);
  safeExecute('Portfolio', initPortfolio);
  safeExecute('Testimonials', initTestimonials);
  safeExecute('Features', initFeatures);
  safeExecute('Extras', initExtras); // Modal & Sidebar
  safeExecute('Blogs', initBlogs);
  safeExecute('Footer', initFooter);
  
  // Important: initReveal must run AFTER all dynamic content is injected
  setTimeout(() => {
    safeExecute('Reveal', initReveal);
  }, 300);
});
