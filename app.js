// ============================================
// KotasConnect Website JavaScript
// ============================================

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  populateGreeting();
  initializePageEffects();
  setActiveNavLink();
  keepOrderHistory();
});

// ============================================
// GREETING FUNCTIONALITY
// ============================================
function populateGreeting() {
  const mainElement = document.getElementById('main');
  if (!mainElement) return;

  const currentHour = new Date().getHours();
  let greeting = '';

  if (currentHour < 12) {
    greeting = '☀️ Good Morning! Start your day with a delicious kota!';
  } else if (currentHour < 18) {
    greeting = '🌤️ Good Afternoon! Time for a tasty meal!';
  } else {
    greeting = '🌙 Good Evening! End your day right with KotasConnect!';
  }

  mainElement.textContent = greeting;
}

// ============================================
// ORDER FUNCTIONALITY
// ============================================

// Global order management
let orderHistory = JSON.parse(localStorage.getItem('kotaOrders')) || [];

function addToOrder(itemName, price) {
  // Add to order history
  const order = {
    id: Date.now(),
    item: itemName,
    price: price,
    timestamp: new Date().toLocaleTimeString()
  };
  
  orderHistory.push(order);
  localStorage.setItem('kotaOrders', JSON.stringify(orderHistory));
  
  // Show notification
  showOrderNotification(itemName, price);
  
  // Log to console
  console.log(`✅ Order Added: ${itemName} - ${price}`, order);
}

function showOrderNotification(itemName, price) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #00008b, rgba(0, 0, 139, 0.8));
    color: #ffd700;
    padding: 20px 30px;
    border-radius: 10px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
    z-index: 9999;
    font-weight: bold;
    border-left: 4px solid #ffd700;
    animation: slideIn 0.3s ease;
    font-size: 1rem;
    font-family: 'Poppins', sans-serif;
    max-width: 350px;
  `;
  
  notification.innerHTML = `
    <i class="fas fa-check-circle"></i> 
    <strong>${itemName}</strong><br>
    <small>${price} added to order</small>
  `;
  
  document.body.appendChild(notification);
  
  // Log to console debugging
  console.log(`📦 Item: ${itemName} | Price: ${price}`);
  
  // Remove after 4 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}

// Keep track of orders
function keepOrderHistory() {
  console.log(`📊 Current Orders: ${orderHistory.length}`);
  if (orderHistory.length > 0) {
    console.log('Recent Orders:', orderHistory.slice(-3));
  }
}

// ============================================
// FORM HANDLING
// ============================================
function handleFormSubmit(event) {
  event.preventDefault();
  
  const form = document.getElementById('contactForm');
  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('message').value,
    timestamp: new Date().toLocaleString()
  };
  
  // Save to localStorage
  let messages = JSON.parse(localStorage.getItem('kotaMessages')) || [];
  messages.push(formData);
  localStorage.setItem('kotaMessages', JSON.stringify(messages));
  
  // Show success notification
  showFormSuccessNotification();
  
  // Reset form
  form.reset();
  
  // Log to console
  console.log('✉️ Message Received:', formData);
}

function showFormSuccessNotification() {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: linear-gradient(135deg, #00008b, rgba(0, 0, 139, 0.8));
    color: #ffd700;
    padding: 40px 60px;
    border-radius: 15px;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
    z-index: 10000;
    font-weight: bold;
    border: 3px solid #ffd700;
    animation: popIn 0.4s ease;
    font-size: 1.3rem;
    font-family: 'Poppins', sans-serif;
    text-align: center;
  `;
  
  notification.innerHTML = `
    <i class="fas fa-check-circle" style="font-size: 2.5rem; margin-bottom: 15px;"></i><br>
    <strong>Message Sent Successfully!</strong><br>
    <small>We'll contact you soon. Thank you!</small>
  `;
  
  document.body.appendChild(notification);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'popOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// ============================================
// PAGE EFFECTS
// ============================================
function initializePageEffects() {
  // Add animation styles
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }

    @keyframes popIn {
      0% {
        transform: translate(-50%, -50%) scale(0.5);
        opacity: 0;
      }
      100% {
        transform: translate(-50%, -50%) scale(1);
        opacity: 1;
      }
    }

    @keyframes popOut {
      0% {
        transform: translate(-50%, -50%) scale(1);
        opacity: 1;
      }
      100% {
        transform: translate(-50%, -50%) scale(0.5);
        opacity: 0;
      }
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
  `;
  document.head.appendChild(style);
  
  // Add smooth scroll behavior
  document.documentElement.style.scrollBehavior = 'smooth';
  
  // Add fade-in animations to menu items
  const menuItems = document.querySelectorAll('.menu-item');
  menuItems.forEach((item, index) => {
    item.style.animation = `fadeInUp 0.6s ease forwards`;
    item.style.animationDelay = `${index * 0.1}s`;
  });
}

// ============================================
// NAVIGATION FUNCTIONALITY
// ============================================
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Smooth scroll to section
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// Format currency
function formatCurrency(amount) {
  return `R${parseFloat(amount).toFixed(2)}`;
}

// Get order summary
function getOrderSummary() {
  let total = 0;
  orderHistory.forEach(order => {
    const price = parseFloat(order.price.replace('R', ''));
    total += price;
  });
  return {
    count: orderHistory.length,
    total: formatCurrency(total),
    items: orderHistory
  };
}

// Log summary to console
console.log('%c🍟 Welcome to KotasConnect! 🍟', 'color: #ffd700; font-size: 20px; font-weight: bold;');
console.log('%cIf you need any assistance, feel free to contact us!', 'color: #00008b; font-size: 14px;');

// Admin access hint
console.log('%c📊 ADMIN: Type kotaAdmin() to access the dashboard', 'color: #ff6b6b; font-size: 12px; background: rgba(255, 215, 0, 0.1); padding: 5px;');

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
  // Alt+O to quickly open orders
  if (e.altKey && e.key === 'o') {
    const summary = getOrderSummary();
    console.log('%c📦 Order Summary', 'color: #ffd700; font-size: 16px; font-weight: bold;');
    console.log('Items:', summary.count);
    console.log('Total:', summary.total);
  }
});

// ============================================
// ADMIN FUNCTIONS
// ============================================

// Easy admin access from console
function kotaAdmin() {
  window.location.href = 'admin.html';
}
