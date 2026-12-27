// ==========================================================================
// Template Shine — Cooking Ebooks Website
// script.js — Interactivity across all pages (FIXED VERSION)
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all page functionality
  initSkiplink();
  initNavHighlight();
  initFAQAccordion();
  initSmoothScroll();
  initEbookPreviews();
  initViewDetails();
});

// ==========================================================================
// Skip Link Animation
// ==========================================================================
function initSkiplink() {
  const skipLink = document.querySelector('.skip-link');
  if (!skipLink) return;

  skipLink.addEventListener('focus', function() {
    this.style.left = '1rem';
    this.style.top = '1rem';
    this.style.width = 'auto';
    this.style.height = 'auto';
    this.style.padding = '1rem 1.5rem';
    this.style.background = 'var(--ivory-100)';
    this.style.color = 'var(--chocolate-900)';
    this.style.zIndex = '1000';
    this.style.borderRadius = '4px';
  });

  skipLink.addEventListener('blur', function() {
    this.style.left = '-999px';
    this.style.top = 'auto';
    this.style.width = '1px';
    this.style.height = '1px';
    this.style.padding = '0';
    this.style.background = 'transparent';
    this.style.color = 'transparent';
    this.style.zIndex = '-1';
  });
}

// ==========================================================================
// Navigation Highlight (active page tracking)
// ==========================================================================
function initNavHighlight() {
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentPath = window.location.pathname;

  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (currentPath.endsWith(linkHref) || (currentPath === '/' && linkHref === 'index.html')) {
      link.classList.add('is-active');
    }
  });
}

// ==========================================================================
// FAQ Accordion
// ==========================================================================
function initFAQAccordion() {
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
      const faqItem = this.parentElement;
      const faqAnswer = this.nextElementSibling;
      const faqArrow = this.querySelector('.faq-arrow');

      // Toggle open/closed
      if (faqAnswer.style.display === 'block') {
        faqAnswer.style.display = 'none';
        if (faqArrow) {
          faqArrow.style.transform = 'rotate(0deg)';
        }
      } else {
        // Close all other answers in this accordion
        const allAnswers = question.parentElement.parentElement.querySelectorAll('.faq-answer');
        const allArrows = question.parentElement.parentElement.querySelectorAll('.faq-arrow');

        allAnswers.forEach(answer => {
          answer.style.display = 'none';
        });
        allArrows.forEach(arrow => {
          arrow.style.transform = 'rotate(0deg)';
        });

        // Open current
        faqAnswer.style.display = 'block';
        if (faqArrow) {
          faqArrow.style.transform = 'rotate(180deg)';
        }
      }
    });
  });
}

// ==========================================================================
// SMOOTH SCROLL for anchor links
// ==========================================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      // Calculate position accounting for fixed nav
      const navHeight = 80; // Primary nav height
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });
}

// ==========================================================================
// EBOOK PREVIEW MODAL
// ==========================================================================
function initEbookPreviews() {
  const previewBtns = document.querySelectorAll('.preview-btn');

  previewBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const card = this.closest('.ebook-item');
      const ebook = card ? card.dataset.ebook : null;
      openEbookPreviewModal(ebook);
    });
  });
}

// ==========================================================================
// VIEW DETAILS BUTTONS
// ==========================================================================
function initViewDetails() {
  const viewDetailsBtns = document.querySelectorAll('.view-details-btn');

  viewDetailsBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const card = this.closest('.ebook-item');
      const ebook = card ? card.dataset.ebook : null;
      window.location.href = `${ebook}.html`;
    });
  });
}

// ==========================================================================
// Open ebook preview modal with content
// ==========================================================================
function openEbookPreviewModal(ebookId) {
  // Remove any existing modal
  const existingModal = document.querySelector('.ebook-preview-modal');
  if (existingModal) {
    existingModal.remove();
  }

  // Create preview modal
  const modal = document.createElement('div');
  modal.className = 'ebook-preview-modal';
  modal.innerHTML = `
    <div class="modal-overlay" id="modalOverlay"></div>
    <div class="modal-content">
      <button class="modal-close" id="modalClose">&times;</button>
      <div class="ebook-flip-book" id="ebookFlipBook">
        <!-- Content injected below -->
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
  // Content maps with sample recipes/information for each ebook
  const contentMaps = {
    'two-forks': `
      <div class="flip-section">
        <h2>Two Forks and a Candle</h2>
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
          <p>Ingredients: Fresh herbs, pasta, olive, cherry tomatoes, parmesan.</p>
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

  if (contentMaps[ebookId]) {
    container.innerHTML = contentMaps[ebookId];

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
    question.style.background = 'var(--accent-terracotta)';
    question.style.color = 'white';
  } else {
    answer.style.display = 'none';
    question.style.background = '';
    question.style.color = '';
  }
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

// ==========================================================================
// RESPONSIVE NAVIGATION TOGGLE
// ==========================================================================
function initResponsiveNav() {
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