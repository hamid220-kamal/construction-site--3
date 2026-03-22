/* Blogs & Media Logic */
import '../style/blogs.css';

export function initBlogs() {
  const blogsSection = document.getElementById('blogs');
  const mediaSection = document.getElementById('media');

  if (blogsSection) {
    const blogs = [
      {
        title: 'Building Your Dream Home in Jaipur – A Real Guide!',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=400&auto=format&fit=crop',
        link: '#'
      },
      {
        title: 'Doors for Your Home: A Complete Guide by WeHouse!',
        image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b0ca7ef?q=80&w=400&auto=format&fit=crop',
        link: '#'
      },
      {
        title: 'Elevate Your Modern Bathroom with WeHouse!',
        image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=400&auto=format&fit=crop',
        link: '#'
      }
    ];

    blogsSection.innerHTML = `
      <section class="blogs section-padding">
        <div class="container">
          <div class="section-header reveal">
            <h2>Latest Blogs</h2>
            <p>Insights and guides for your home construction journey</p>
          </div>
          <div class="blogs-grid">
            ${blogs.map(blog => `
              <div class="blog-card reveal">
                <div class="blog-image" style="background-image: url('${blog.image}')"></div>
                <div class="blog-content">
                  <h4>${blog.title}</h4>
                  <a href="/contact.html" class="read-more">Read More <i class="fas fa-arrow-right"></i></a>
                </div>
              </div>
            `).join('')}
          </div>
          <div style="text-align: center; margin-top: 40px;">
            <a href="/contact.html" class="btn btn-primary">Contact for more info</a>
          </div>
        </div>
      </section>
    `;
  }

  if (mediaSection) {
    mediaSection.innerHTML = `
      <section class="brands">
        <div class="container">
          <div class="brands-flex reveal">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/23/Tata_Logo.svg" alt="Tata">
            <img src="https://upload.wikimedia.org/wikipedia/en/2/2e/JSW_Group_logo.svg" alt="JSW">
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e0/ACC_Limited_logo.svg" alt="ACC">
            <img src="https://upload.wikimedia.org/wikipedia/en/thumb/7/74/UltraTech_Cement_Logo.svg/1200px-UltraTech_Cement_Logo.svg.png" alt="UltraTech">
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/ab/Logo_asian_paints.svg" alt="Asian Paints">
          </div>
        </div>
      </section>
    `;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  if (blogsSection) observer.observe(blogsSection);
  if (mediaSection) observer.observe(mediaSection);
}
