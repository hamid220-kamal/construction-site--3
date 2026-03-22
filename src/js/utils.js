/* Utils - Reveal on Scroll */
export function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve to keep active state
        observer.unobserve(entry.target);
      }
    });
  }, { 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(reveal => {
    observer.observe(reveal);
  });
}

// Function to handle lazy loading for images and other elements
export function initLazyLoading() {
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  // Native lazy loading is already handled by the attribute in modern browsers
}
