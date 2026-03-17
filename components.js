// Load demo data
const cardsContainer = document.getElementById('cards-container');
const navbar = document.getElementById('navbar');
const openModalBtn = document.getElementById('openModal');
const modal = document.getElementById('modal');
const closeButtons = document.querySelectorAll('#closeModal, #closeModal2');
const contactForm = document.getElementById('contactForm');
const showAlertBtn = document.getElementById('showAlert');
const alertEl = document.getElementById('alert');

// Navigation Component
function renderNavbar() {
  const navItems = ['Home', 'Products', 'Categories', 'Cart', 'Account'];
  navbar.innerHTML = navItems.map(item =>
    `<a href="#" data-page="${item.toLowerCase()}">${item}</a>`
  ).join('');

  // Add active state
  navbar.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      navbar.querySelectorAll('a').forEach(a => a.classList.remove('active'));
      e.target.classList.add('active');
    }
  });
}

// Card Component
// ✅ REPLACE WITH THIS - NO FETCH NEEDED
function renderCards() {
  const demoProducts = [
    {
      "id": 1,
      "name": "Wireless Headphones",
      "price": 89.99,
      "description": "Premium noise-cancelling headphones"
    },
    {
      "id": 2,
      "name": "Laptop Stand",
      "price": 39.99,
      "description": "Adjustable aluminum stand for better ergonomics"
    },
    {
      "id": 3,
      "name": "Mechanical Keyboard",
      "price": 129.99,
      "description": "60% compact mechanical keyboard with RGB lighting"
    }
  ];

  cardsContainer.innerHTML = demoProducts.map(product => `
    <article class="card" data-product-id="${product.id}">
      <h3>${product.name}</h3>
      <div class="price">$${product.price.toFixed(2)}</div>
      <p>${product.description}</p>
      <button class="btn btn-primary">View Details</button>
    </article>
  `).join('');

  // Card click handlers
  cardsContainer.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('btn')) return;
      const productId = card.dataset.productId;
      openProductModal(productId);
    });
  });
}


    // Card click handlers
    cardsContainer.querySelectorAll('.card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn')) return;
        const productId = card.dataset.productId;
        openProductModal(productId);
      });
    });
  } catch (e) {
    cardsContainer.innerHTML = '<p>Error loading products</p>';
  }
}

function openProductModal(productId) {
  const modalBody = document.getElementById('modal-body');
  modalBody.textContent = `Product ID: ${productId} - Clicked card details would load here`;
  modal.classList.remove('hidden');
}

// Modal Component
openModalBtn.addEventListener('click', () => {
  modal.classList.remove('hidden');
});

closeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    modal.classList.add('hidden');
  });
});

// Close modal on overlay click
document.querySelector('.modal-overlay').addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    modal.classList.add('hidden');
  }
});

// Form Component
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get('name') || 'Anonymous';
  alert(`Thank you ${name}! Form submitted successfully.`);
  contactForm.reset();
});

// Alert Component
showAlertBtn.addEventListener('click', () => {
  alertEl.classList.remove('hidden');
  alertEl.classList.add('success');
  alertEl.textContent = 'Success! Operation completed.';

  setTimeout(() => {
    alertEl.classList.add('hidden');
  }, 3000);
});

// Initialize components
renderNavbar();
renderCards();
