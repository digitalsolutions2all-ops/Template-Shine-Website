// Ebook Showcase Interactivity
document.addEventListener('DOMContentLoaded', function() {
  // Ebook showcase card flip animation
  const showcaseCards = document.querySelectorAll('.ebook-showcase .ebook-card');

  showcaseCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px) scale(1.02)';
      this.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });

  // Ebook preview buttons
  const previewBtns = document.querySelectorAll('.ebook-actions .preview-btn');

  previewBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const card = this.closest('.ebook-item');
      const ebook = card.dataset.ebook;
      openEbookPreview(ebook);
    });
  });

  // FAQ accordion
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
      const item = this.closest('.faq-item');
      toggleFAQ(item);
    });
  });

  // Mobile menu toggle
  const createMobileMenu();

  // Scroll reveal animations
  initScrollReveal();

  // Testimonials initialization
  initTestimonials();
});

function openEbookPreview(ebookId) {
  // Create preview modal
  const modal = document.createElement('div');
  modal.className = 'ebook-preview-modal';
  modal.innerHTML = `
    <div class="modal-overlay" id="modalOverlay"></div>
    <div class="modal-content">
      <button class="modal-close" id="modalClose">&times;</button>
      <div class="ebook-flip-book" id="ebookFlipBook">
        <!-- Flip book content will be injected -->
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  // Show relevant ebook content
  showEbookContent(ebookId, document.getElementById('ebookFlipBook'));

  // Close modal handlers
  const closeBtn = modal.querySelector('#modalClose');
  const overlay = modal.querySelector('#modalOverlay');

  closeBtn.addEventListener('click', () => closeEbookPreview(modal));
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeEbookPreview(modal);
  });
}

function closeEbookPreview(modal) {
  modal.remove();
}

function showEbookContent(ebookId, container) {
  const contentMap = {
    'two-forks': `
      <div class="flip-section">
        <h2>Welcome to Two Forks and a Candle</h2>
        <p>"Warm hearth recipes passed down through generations, perfected over candlelit dinners."</p>
        <div class="sample-recipe">
          <h3>Rosemary Roasted Potatoes</h3>
          <p>Ingredients: Potatoes, rosemary, garlic, olive oil, sea salt.</p>
          <p>Method: Roast at 400°F for 45 minutes until golden and crisp.</p>
        </div>
      </div>
      <div class="flip-section">
        <h2>Cozy Comfort Recipes</h2>
        <p>"Our collection brings the warmth of the hearth to your modern kitchen."</p>
        <div class="sample-recipe">
          <h3>Candied Walnuts</h3>
          <p>Perfect as a garnish for salads or enjoyed as a sweet snack.</p>
        </div>
      </div>
    `,
    'sprig-spoon': `
      <div class="flip-section">
        <h2>Sprig &amp; Spoon Vegetarian</h2>
        <p>"Fresh plant-based recipes that celebrate the garden's bounty."</p>
        <div class="sample-recipe">
          <h3>Spring Herb Pasta</h3>
          <p>Ingredients: Fresh herbs, pasta, olive cherry tomatoes, parmesan.</p>
          <p>Method: Toss cooked pasta with fresh herbs, cherry tomatoes, and a light olive oil dressing.</p>
        </div>
      </div>
      <div class="flip-section">
        <h2>Plant-Based Perfection</h2>
        <p>"Delicious vegetarian cooking that doesn't compromise on flavor."</p>
        <div class="sample-recipe">
          <h3>Roasted Root Vegetables</h3>
          <p>Seasonal roots roasted with herbs and a hint of maple syrup.</p>
        </div>
      </div>
    `,
    'little-bites': `
      <div class="flip-section">
        <h2>Little Bites Tiny Tales</h2>
        <p>"Bite-sized stories and recipes that capture the essence of small moments."</p>
        <div class="sample-recipe">
          <h3>Mini Quiches</h3>
          <p>Perfect for parties or a light lunch.</p>
        </div>
      </div>
      <div class="flip-section">
        <h2>Mini Collections</h2>
        <p>"Perfect portions for perfect moments."</p>
        <div class="sample-recipe">
          <h3>Bite-Sized Brownies</h3>
          <p>Intense chocolate in every bite.</p>
        </div>
      </div>
    `,
    'sweet-christmas': `
      <div class="flip-section">
        <h2>Sweet Christmas</h2>
        <p>"Holiday baking traditions and festive treats for every celebration."</p>
        <div class="sample-recipe">
          <h3>Classic Gingerbread Cookies</h3>
          <p>Molasses, ginger, cinnamon, and a dusting of powdered sugar.</p>
        </div>
      </div>
      <div class="flip-section">
        <h2>Holiday Favorites</h2>
        <p>"Recipes that make Christmas morning special."</p>
        <div class="sample-recipe">
          <h3>Peppermint Bark</h3>
          <p>Dark chocolate with crisp peppermint pieces.</p>
        </div>
      </div>
    `
  };

  if (contentMap[ebookId]) {
    container.innerHTML = contentMap[ebookId];

    // Initialize flip book animations
    initFlipBook(container);
  }
}

function toggleFAQ(item) {
  item.classList.toggle('active');

  const answer = item.querySelector('.faq-answer');
  const question = item.querySelector('.faq-question');

  if (item.classList.contains('active')) {
    answer.style.display = 'block';
    question.style.background = 'var(--accent)';
    question.style.color = 'white';
  } else {
    answer.style.display = 'none';
    question.style.background = '';
    question.style.color = '';
  }
}

function createMobileMenu() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelector('.nav-links');

  if (!navLinks || navbar.querySelector('.mobile-menu-btn')) return;

  const mobileBtn = document.createElement('button');
  mobileBtn.className = 'mobile-menu-btn';
  mobileBtn.innerHTML = '☰';
  mobileBtn.style.display = 'none';
  mobileBtn.style.fontSize = '1.5rem';
  mobileBtn.style.cursor = 'pointer';
  mobileBtn.style.zIndex = '101';

  navbar.querySelector('.container').appendChild(mobileBtn);

  mobileBtn.addEventListener('click', function() {
    navLinks.classList.toggle('active');
  });

  // Show/hide mobile btn based on screen size
  function toggleMobileBtn() {
    if (window.innerWidth < 768) {
      mobileBtn.style.display = 'block';
    } else {
      mobileBtn.style.display = 'none';
      navLinks.classList.remove('active');
    }
  }

  toggleMobileBtn();
  window.addEventListener('resize', toggleMobileBtn);
}

function initFlipBook(container) {
  const sections = container.querySelectorAll('.flip-section');

  if (sections.length <= 1) return;

  let currentSection = 0;

  sections.forEach((section, index) => {
    section.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
  });

  function flipToSection(index) {
    if (index < 0 || index >= sections.length) return;

    currentSection = index;

    sections.forEach((section, i) => {
      if (i === currentSection) {
        section.style.transform = 'scale(1)';
        section.style.opacity = '1';
      } else if (i === currentSection - 1 && currentSection > 0) {
        section.style.transform = 'scale(0.95)';
        section.style.opacity = '0.8';
      } else if (i === currentSection + 1 && currentSection < sections.length - 1) {
        section.style.transform = 'scale(0.9)';
        section.style.opacity = '0.6';
      } else {
        section.style.transform = 'scale(0.8)';
        section.style.opacity = '0.4';
      }
    });
  }

  // Auto-flip every 3 seconds on desktop, instant on mobile
  if (window.innerWidth > 768) {
    setInterval(() => {
      const nextSection = (currentSection + 1) % sections.length;
      flipToSection(nextSection);
    }, 3000);
  }

  // Click to flip
  sections.forEach((section, index) => {
    section.style.cursor = 'pointer';
    section.addEventListener('click', () => {
      const targetIndex = index > currentSection ? currentSection + 1 : index;
      flipToSection(targetIndex);
    });
  });

  // Initialize
  flipToSection(0);
}

function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
  });
}

function initTestimonials() {
  const cards = document.querySelectorAll('.testimonial-card');

  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    card.style.transitionDelay = `${index * 0.1}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        cards.forEach(card => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        });
        observer.disconnect();
      }
    });
  }, {
    threshold: 0.3
  });

  observer.observe(document.querySelector('.testimonials'));
}