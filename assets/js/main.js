/**
 * FreshMart - Multipurpose Organic Market & Service Template
 * Core JavaScript Logic
 */

// Default Cart Items
let cartItems = [
  {
    id: 1,
    name: 'Organic Vine Tomatoes',
    price: 4.99,
    quantity: 2,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 2,
    name: 'Fresh Hass Avocados',
    price: 6.49,
    quantity: 1,
    unit: '3 pcs pack',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 3,
    name: 'Crisp Hydroponic Lettuce',
    price: 2.79,
    quantity: 1,
    unit: '1 head',
    image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=200&auto=format&fit=crop&q=80'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initDirection();
  initMobileNav();
  initCartDrawer();
  initCountdowns();
  initPincodeChecker();
  initAccordions();
  updateCartUI();
});

/* ----------------------------------------------------
   1. Dark / Light Mode Toggle
---------------------------------------------------- */
function initTheme() {
  const currentTheme = localStorage.getItem('freshmart-theme') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  
  if (currentTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  const themeToggles = document.querySelectorAll('.theme-toggle-btn');
  themeToggles.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      document.documentElement.classList.toggle('dark');
      const isDark = document.documentElement.classList.contains('dark');
      localStorage.setItem('freshmart-theme', isDark ? 'dark' : 'light');
      updateThemeIcons(isDark);
      showToast('Theme Changed', `Switched to ${isDark ? 'Dark' : 'Light'} Mode`, 'info');
    });
  });

  updateThemeIcons(document.documentElement.classList.contains('dark'));
}

function updateThemeIcons(isDark) {
  const moonIcons = document.querySelectorAll('.theme-icon-moon');
  const sunIcons = document.querySelectorAll('.theme-icon-sun');
  
  moonIcons.forEach(icon => {
    if (isDark) icon.classList.add('hidden');
    else icon.classList.remove('hidden');
  });
  
  sunIcons.forEach(icon => {
    if (isDark) icon.classList.remove('hidden');
    else icon.classList.add('hidden');
  });
}

/* ----------------------------------------------------
   2. LTR / RTL Direction Toggle (Exclusively toggles layout, isolated from Cart)
---------------------------------------------------- */
function initDirection() {
  const savedDir = localStorage.getItem('freshmart-dir') || 'ltr';
  setDirection(savedDir, false);

  const rtlToggles = document.querySelectorAll('.rtl-toggle-btn');
  rtlToggles.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const currentDir = document.documentElement.getAttribute('dir') || 'ltr';
      const newDir = currentDir === 'ltr' ? 'rtl' : 'ltr';
      setDirection(newDir, true);
    });
  });
}

function setDirection(dir, notify = true) {
  document.documentElement.setAttribute('dir', dir);
  localStorage.setItem('freshmart-dir', dir);

  // Update button texts to clearly show current state
  const rtlLabels = document.querySelectorAll('.rtl-toggle-label');
  rtlLabels.forEach(label => {
    label.textContent = dir === 'rtl' ? 'RTL' : 'LTR';
  });

  if (notify) {
    showToast('Layout Switched', `Switched layout direction to ${dir.toUpperCase()}`, 'info');
  }
}

/* ----------------------------------------------------
   3. Responsive Mobile Drawer
---------------------------------------------------- */
function initMobileNav() {
  const openBtns = document.querySelectorAll('.mobile-menu-open-btn');
  const closeBtns = document.querySelectorAll('.mobile-menu-close-btn');
  const overlay = document.querySelector('.mobile-nav-overlay');
  const drawer = document.querySelector('.mobile-nav-drawer');

  if (!drawer || !overlay) return;

  function openMenu(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    overlay.classList.add('active');
    drawer.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    overlay.classList.remove('active');
    drawer.classList.remove('active');
    document.body.style.overflow = '';
  }

  openBtns.forEach(btn => btn.addEventListener('click', openMenu));
  closeBtns.forEach(btn => btn.addEventListener('click', closeMenu));
  overlay.addEventListener('click', closeMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      closeCart();
    }
  });
}

/* ----------------------------------------------------
   4. Offcanvas Cart Drawer
---------------------------------------------------- */
function initCartDrawer() {
  const openBtns = document.querySelectorAll('.cart-drawer-open-btn');
  const closeBtns = document.querySelectorAll('.cart-drawer-close-btn');
  const overlay = document.querySelector('.cart-drawer-overlay');
  const drawer = document.querySelector('.cart-drawer');

  if (!drawer || !overlay) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openCart();
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeCart();
    });
  });

  overlay.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeCart();
  });
}

function openCart() {
  const overlay = document.querySelector('.cart-drawer-overlay');
  const drawer = document.querySelector('.cart-drawer');
  if (overlay && drawer) {
    overlay.classList.add('active');
    drawer.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeCart() {
  const overlay = document.querySelector('.cart-drawer-overlay');
  const drawer = document.querySelector('.cart-drawer');
  if (overlay && drawer) {
    overlay.classList.remove('active');
    drawer.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function updateCartUI() {
  const cartContainer = document.getElementById('cart-items-container');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartCountBadges = document.querySelectorAll('.cart-badge-count');

  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  cartCountBadges.forEach(badge => {
    badge.textContent = totalCount;
    if (totalCount === 0) {
      badge.classList.add('hidden');
    } else {
      badge.classList.remove('hidden');
    }
  });

  if (cartSubtotalEl) {
    cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  }

  const freeShippingBar = document.getElementById('free-shipping-progress');
  const freeShippingText = document.getElementById('free-shipping-text');
  if (freeShippingBar && freeShippingText) {
    const threshold = 35;
    const progress = Math.min(100, (subtotal / threshold) * 100);
    freeShippingBar.style.width = `${progress}%`;
    if (subtotal >= threshold) {
      freeShippingText.innerHTML = `<span class="text-emerald-600 font-bold">🎉 You unlocked FREE Express Delivery!</span>`;
    } else {
      const needed = (threshold - subtotal).toFixed(2);
      freeShippingText.innerHTML = `Add <strong class="text-emerald-600">$${needed}</strong> more to unlock <strong>FREE Delivery</strong>`;
    }
  }

  if (!cartContainer) return;

  if (cartItems.length === 0) {
    cartContainer.innerHTML = `
      <div class="py-12 text-center">
        <div class="w-16 h-16 bg-emerald-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-emerald-500 mb-3">
          <i class="fa-solid fa-basket-shopping text-2xl"></i>
        </div>
        <h4 class="font-bold text-slate-800 dark:text-slate-100 text-lg">Your basket is empty</h4>
        <p class="text-slate-500 text-sm mt-1">Explore our farm fresh organic harvests!</p>
        <a href="products.html" class="inline-block mt-4 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl text-sm transition">Start Shopping</a>
      </div>
    `;
    return;
  }

  cartContainer.innerHTML = cartItems.map(item => `
    <div class="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-700/60">
      <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-xl flex-shrink-0" />
      <div class="flex-1 min-w-0">
        <h4 class="font-bold text-sm text-slate-900 dark:text-white truncate">${item.name}</h4>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${item.unit} &bull; $${item.price.toFixed(2)}</p>
        <div class="flex items-center gap-2 mt-2">
          <button onclick="updateCartQuantity(${item.id}, -1)" class="w-6 h-6 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 flex items-center justify-center text-xs hover:bg-emerald-500 hover:text-white transition">&minus;</button>
          <span class="text-xs font-semibold text-slate-800 dark:text-slate-100 px-1.5">${item.quantity}</span>
          <button onclick="updateCartQuantity(${item.id}, 1)" class="w-6 h-6 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 flex items-center justify-center text-xs hover:bg-emerald-500 hover:text-white transition">&plus;</button>
        </div>
      </div>
      <div class="text-right flex flex-col justify-between items-end h-full">
        <button onclick="removeFromCart(${item.id})" class="text-slate-400 hover:text-red-500 transition p-1 text-xs">
          <i class="fa-solid fa-trash-can"></i>
        </button>
        <span class="font-bold text-emerald-600 dark:text-emerald-400 text-sm mt-3">$${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    </div>
  `).join('');
}

window.updateCartQuantity = function(id, delta) {
  const item = cartItems.find(i => i.id === id);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(id);
    } else {
      updateCartUI();
    }
  }
};

window.removeFromCart = function(id) {
  const item = cartItems.find(i => i.id === id);
  cartItems = cartItems.filter(i => i.id !== id);
  updateCartUI();
  if (item) {
    showToast('Item Removed', `Removed ${item.name} from basket`, 'info');
  }
};

window.addToCart = function(name, price, image, unit = '1 kg') {
  const existing = cartItems.find(i => i.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cartItems.push({
      id: Date.now(),
      name: name,
      price: parseFloat(price),
      quantity: 1,
      unit: unit,
      image: image
    });
  }
  updateCartUI();
  showToast('Fresh Harvest Added!', `${name} is now in your basket.`, 'success');
  openCart();
};

/* ----------------------------------------------------
   5. Toast Notification System
---------------------------------------------------- */
function showToast(title, message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = {
    success: '<i class="fa-solid fa-circle-check text-emerald-500 text-lg"></i>',
    info: '<i class="fa-solid fa-circle-info text-blue-500 text-lg"></i>',
    warning: '<i class="fa-solid fa-triangle-exclamation text-amber-500 text-lg"></i>',
    error: '<i class="fa-solid fa-circle-xmark text-red-500 text-lg"></i>'
  };

  const toast = document.createElement('div');
  toast.className = 'toast-item';
  toast.innerHTML = `
    <div>${icons[type] || icons.success}</div>
    <div class="flex-1">
      <h5 class="text-xs font-bold text-slate-900 dark:text-white leading-tight">${title}</h5>
      <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">${message}</p>
    </div>
    <button onclick="this.parentElement.remove()" class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs ml-2">
      <i class="fa-solid fa-xmark"></i>
    </button>
  `;

  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/* ----------------------------------------------------
   6. Countdown Timer
---------------------------------------------------- */
function initCountdowns() {
  const countdownEls = document.querySelectorAll('.countdown-timer');
  if (!countdownEls.length) return;

  let target = new Date().getTime() + (12 * 60 * 60 * 1000);

  function update() {
    const now = new Date().getTime();
    const diff = target - now;

    if (diff <= 0) {
      target = new Date().getTime() + (12 * 60 * 60 * 1000);
      return;
    }

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const pad = (n) => n < 10 ? '0' + n : n;

    countdownEls.forEach(el => {
      const hEl = el.querySelector('.timer-hours');
      const mEl = el.querySelector('.timer-mins');
      const sEl = el.querySelector('.timer-secs');
      if (hEl) hEl.textContent = pad(hours);
      if (mEl) mEl.textContent = pad(minutes);
      if (sEl) sEl.textContent = pad(seconds);
    });
  }

  update();
  setInterval(update, 1000);
}

/* ----------------------------------------------------
   7. Pincode Eligibility Checker
---------------------------------------------------- */
function initPincodeChecker() {
  const checkerForms = document.querySelectorAll('.pincode-check-form');
  checkerForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="text"]');
      const resultBox = form.querySelector('.pincode-result');
      if (!input) return;

      const code = input.value.trim();
      if (!code) {
        showToast('Input Required', 'Please enter your postal code.', 'warning');
        return;
      }

      if (resultBox) {
        resultBox.classList.remove('hidden');
        resultBox.innerHTML = `
          <div class="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2.5">
            <i class="fa-solid fa-truck-fast text-emerald-600 text-base"></i>
            <div>
              <strong>Super Fast Delivery Available!</strong>
              <p class="text-[11px] opacity-90">Pincode <strong>${code}</strong> qualifies for <strong>2-Hour Express Delivery</strong> directly from Green Valley Farm.</p>
            </div>
          </div>
        `;
      }
      showToast('Delivery Available!', `2-Hour Express Delivery is active for ${code}`, 'success');
    });
  });
}

/* ----------------------------------------------------
   8. Accordions
---------------------------------------------------- */
function initAccordions() {
  const accordions = document.querySelectorAll('.accordion-trigger');
  accordions.forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('.accordion-icon');
      if (content) {
        content.classList.toggle('hidden');
        if (icon) icon.classList.toggle('rotate-180');
      }
    });
  });
}
