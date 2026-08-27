/**
 * FreshMart - Products Catalog Live Filter & Search
 */

const sampleProducts = [
  {
    id: 101,
    name: 'Organic Vine Cherry Tomatoes',
    category: 'vegetables',
    price: 4.99,
    oldPrice: 6.20,
    rating: 4.9,
    reviews: 128,
    unit: '500g pack',
    badge: 'Hot Deal',
    badgeType: 'deal',
    farm: 'Green Valley Organic Farms',
    origin: 'California, USA',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80',
    description: 'Sun-ripened, intensely sweet cherry tomatoes picked at peak morning freshness.'
  },
  {
    id: 102,
    name: 'Premium Hass Avocados',
    category: 'fruits',
    price: 6.49,
    oldPrice: 7.99,
    rating: 5.0,
    reviews: 215,
    unit: '3 pcs pack',
    badge: '100% Organic',
    badgeType: 'organic',
    farm: 'Sunny Ridge Orchards',
    origin: 'Michoacan Highlands',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&auto=format&fit=crop&q=80',
    description: 'Creamy, rich in healthy fats, perfect for guacamole, toast, and gourmet salads.'
  },
  {
    id: 103,
    name: 'Crisp Hydroponic Butterhead Lettuce',
    category: 'vegetables',
    price: 2.79,
    oldPrice: 3.50,
    rating: 4.8,
    reviews: 84,
    unit: '1 head with roots',
    badge: 'Pesticide Free',
    badgeType: 'organic',
    farm: 'AquaPure Living Greens',
    origin: 'Oregon, USA',
    image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=500&auto=format&fit=crop&q=80',
    description: 'Zero pesticide hydroponic lettuce delivered with living roots for extended shelf life.'
  },
  {
    id: 104,
    name: 'Organic Honeycrisp Mountain Apples',
    category: 'fruits',
    price: 5.80,
    oldPrice: 7.00,
    rating: 4.9,
    reviews: 142,
    unit: '1 kg box',
    badge: 'Seasonal Best',
    badgeType: 'deal',
    farm: 'Cedar Ridge Apple Orchards',
    origin: 'Washington, USA',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&auto=format&fit=crop&q=80',
    description: 'Extra crisp with an explosive balance of sweetness and refreshing acidity.'
  },
  {
    id: 105,
    name: 'Fresh Italian Genovese Basil',
    category: 'herbs',
    price: 1.99,
    oldPrice: 2.50,
    rating: 4.9,
    reviews: 62,
    unit: '1 bunch (100g)',
    badge: 'Direct Farm',
    badgeType: 'organic',
    farm: 'Highland Herb Haven',
    origin: 'Santa Barbara, USA',
    image: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?w=500&auto=format&fit=crop&q=80',
    description: 'Aromatic, sweet and pungent leaves perfect for freshly pounded pesto and pastas.'
  },
  {
    id: 106,
    name: 'Organic Raw Wildflower Honey',
    category: 'dry',
    price: 11.50,
    oldPrice: 14.00,
    rating: 5.0,
    reviews: 310,
    unit: '500g Glass Jar',
    badge: 'Raw & Pure',
    badgeType: 'organic',
    farm: 'BeeKeeper Collective',
    origin: 'Vermont, USA',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&auto=format&fit=crop&q=80',
    description: 'Unfiltered, unpasteurized raw blossom honey retaining natural enzymes and pollens.'
  },
  {
    id: 107,
    name: 'Fresh Farm Carrots with Tops',
    category: 'vegetables',
    price: 3.20,
    oldPrice: 4.00,
    rating: 4.7,
    reviews: 95,
    unit: '1 kg bunch',
    badge: 'Sweet & Crunchy',
    badgeType: 'organic',
    farm: 'Green Valley Organic Farms',
    origin: 'California, USA',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500&auto=format&fit=crop&q=80',
    description: 'Sweet heirloom carrots with vibrant green tops, perfect for roasting and juices.'
  },
  {
    id: 108,
    name: 'Fresh Organic Blueberries',
    category: 'fruits',
    price: 4.50,
    oldPrice: 5.50,
    rating: 4.9,
    reviews: 180,
    unit: '250g punnet',
    badge: 'Antioxidant Rich',
    badgeType: 'deal',
    farm: 'BerryBliss Bio Farms',
    origin: 'Maine, USA',
    image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=500&auto=format&fit=crop&q=80',
    description: 'Juicy, plump wild and cultivated blueberries bursting with antioxidant power.'
  },
  {
    id: 109,
    name: 'Aromatic Rosemary & Thyme Duo',
    category: 'herbs',
    price: 2.49,
    oldPrice: 3.00,
    rating: 4.8,
    reviews: 44,
    unit: '2 bunches bundle',
    badge: 'Fresh Cut',
    badgeType: 'organic',
    farm: 'Highland Herb Haven',
    origin: 'Santa Barbara, USA',
    image: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=500&auto=format&fit=crop&q=80',
    description: 'Woody, fragrant culinary herbs perfect for roasts, broths, and artisan bread baking.'
  },
  {
    id: 110,
    name: 'Organic California Walnuts & Almonds',
    category: 'dry',
    price: 13.90,
    oldPrice: 16.50,
    rating: 4.9,
    reviews: 89,
    unit: '400g pouch',
    badge: 'Raw Nut Mix',
    badgeType: 'organic',
    farm: 'SunNut Agro Groves',
    origin: 'Central Valley, USA',
    image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500&auto=format&fit=crop&q=80',
    description: 'Unsalted, raw premium nut blend rich in Omega-3 fatty acids and plant protein.'
  }
];

let activeCategory = 'all';
let currentMaxPrice = 20;
let currentSearch = '';
let currentView = 'grid'; // 'grid' or 'list'

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('products-catalog-container');
  if (!container) return;

  initFilterControls();
  renderProducts();
});

function initFilterControls() {
  // Category buttons
  const catButtons = document.querySelectorAll('.filter-category-btn');
  catButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      catButtons.forEach(b => {
        b.classList.remove('bg-emerald-600', 'text-white', 'shadow-md');
        b.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
      });
      btn.classList.add('bg-emerald-600', 'text-white', 'shadow-md');
      btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
      
      activeCategory = btn.getAttribute('data-category') || 'all';
      renderProducts();
    });
  });

  // Price slider
  const priceSlider = document.getElementById('price-range-slider');
  const priceLabel = document.getElementById('price-range-val');
  if (priceSlider && priceLabel) {
    priceSlider.addEventListener('input', (e) => {
      currentMaxPrice = parseFloat(e.target.value);
      priceLabel.textContent = `$${currentMaxPrice.toFixed(2)}`;
      renderProducts();
    });
  }

  // Search input
  const searchInput = document.getElementById('product-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value.toLowerCase().trim();
      renderProducts();
    });
  }

  // Grid / List View Toggle
  const gridBtn = document.getElementById('view-grid-btn');
  const listBtn = document.getElementById('view-list-btn');
  if (gridBtn && listBtn) {
    gridBtn.addEventListener('click', () => {
      currentView = 'grid';
      gridBtn.classList.add('bg-emerald-600', 'text-white');
      gridBtn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
      listBtn.classList.remove('bg-emerald-600', 'text-white');
      listBtn.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
      renderProducts();
    });

    listBtn.addEventListener('click', () => {
      currentView = 'list';
      listBtn.classList.add('bg-emerald-600', 'text-white');
      listBtn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
      gridBtn.classList.remove('bg-emerald-600', 'text-white');
      gridBtn.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
      renderProducts();
    });
  }
}

function renderProducts() {
  const container = document.getElementById('products-catalog-container');
  const resultCount = document.getElementById('catalog-results-count');
  if (!container) return;

  const filtered = sampleProducts.filter(item => {
    const matchesCat = (activeCategory === 'all' || item.category === activeCategory);
    const matchesPrice = item.price <= currentMaxPrice;
    const matchesSearch = !currentSearch || 
      item.name.toLowerCase().includes(currentSearch) || 
      item.farm.toLowerCase().includes(currentSearch) ||
      item.description.toLowerCase().includes(currentSearch);
    return matchesCat && matchesPrice && matchesSearch;
  });

  if (resultCount) {
    resultCount.textContent = `${filtered.length} products found`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center">
        <div class="w-16 h-16 bg-emerald-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-emerald-500 mb-3 text-2xl">
          <i class="fa-solid fa-leaf"></i>
        </div>
        <h3 class="text-xl font-bold text-slate-800 dark:text-white">No organic produce matches your criteria</h3>
        <p class="text-sm text-slate-500 mt-1 max-w-sm mx-auto">Try widening your price range or adjusting search keywords to find today's harvests.</p>
      </div>
    `;
    return;
  }

  if (currentView === 'grid') {
    container.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6';
    container.innerHTML = filtered.map(item => `
      <div class="product-card bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/60 p-4 flex flex-col justify-between group shadow-sm hover:shadow-xl transition-all">
        <div>
          <div class="product-img-wrapper h-52 w-full rounded-2xl bg-slate-50 dark:bg-slate-700/40 relative mb-4">
            <span class="${item.badgeType === 'deal' ? 'badge-deal' : 'badge-organic'}">${item.badge}</span>
            <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover rounded-2xl" loading="lazy" />
            <a href="product-details.html" class="absolute inset-0 z-0"></a>
          </div>

          <div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
            <span class="font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-wider text-[11px]">${item.category}</span>
            <span class="flex items-center gap-1 text-amber-500 font-bold">
              <i class="fa-solid fa-star text-[11px]"></i> ${item.rating} <span class="text-slate-400 font-normal">(${item.reviews})</span>
            </span>
          </div>

          <h3 class="font-bold text-slate-900 dark:text-white text-base leading-snug hover:text-emerald-600 transition">
            <a href="product-details.html">${item.name}</a>
          </h3>

          <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">${item.description}</p>

          <div class="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 mt-2">
            <i class="fa-solid fa-location-dot text-emerald-500"></i>
            <span class="truncate">${item.farm}</span>
          </div>
        </div>

        <div class="pt-4 mt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
          <div>
            <div class="flex items-baseline gap-2">
              <span class="text-xl font-black text-slate-900 dark:text-white">$${item.price.toFixed(2)}</span>
              ${item.oldPrice ? `<span class="text-xs text-slate-400 line-through">$${item.oldPrice.toFixed(2)}</span>` : ''}
            </div>
            <span class="text-[11px] text-slate-400">${item.unit}</span>
          </div>

          <button onclick="addToCart('${item.name.replace(/'/g, "\\'")}', ${item.price}, '${item.image}', '${item.unit}')" class="px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-md shadow-emerald-600/20 transition-all hover:scale-105 active:scale-95">
            <i class="fa-solid fa-basket-shopping"></i>
            <span>Add</span>
          </button>
        </div>
      </div>
    `).join('');
  } else {
    // List View
    container.className = 'flex flex-col gap-4';
    container.innerHTML = filtered.map(item => `
      <div class="product-card bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/60 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5 shadow-sm hover:shadow-xl transition-all">
        <div class="product-img-wrapper h-44 w-full sm:w-48 rounded-2xl bg-slate-50 dark:bg-slate-700/40 relative flex-shrink-0">
          <span class="${item.badgeType === 'deal' ? 'badge-deal' : 'badge-organic'}">${item.badge}</span>
          <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover rounded-2xl" loading="lazy" />
          <a href="product-details.html" class="absolute inset-0 z-0"></a>
        </div>

        <div class="flex-1 w-full">
          <div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span class="font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-wider text-[11px]">${item.category} &bull; ${item.farm}</span>
            <span class="flex items-center gap-1 text-amber-500 font-bold">
              <i class="fa-solid fa-star text-[11px]"></i> ${item.rating} <span class="text-slate-400 font-normal">(${item.reviews})</span>
            </span>
          </div>

          <h3 class="font-bold text-slate-900 dark:text-white text-lg leading-snug hover:text-emerald-600 transition">
            <a href="product-details.html">${item.name}</a>
          </h3>

          <p class="text-sm text-slate-500 dark:text-slate-400 mt-2">${item.description}</p>

          <div class="flex flex-wrap items-center justify-between gap-4 mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60">
            <div>
              <div class="flex items-baseline gap-2">
                <span class="text-2xl font-black text-slate-900 dark:text-white">$${item.price.toFixed(2)}</span>
                ${item.oldPrice ? `<span class="text-sm text-slate-400 line-through">$${item.oldPrice.toFixed(2)}</span>` : ''}
              </div>
              <span class="text-xs text-slate-400">Packaging: ${item.unit}</span>
            </div>

            <div class="flex items-center gap-3">
              <a href="product-details.html" class="px-4 py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold transition">
                View Details
              </a>
              <button onclick="addToCart('${item.name.replace(/'/g, "\\'")}', ${item.price}, '${item.image}', '${item.unit}')" class="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-md shadow-emerald-600/20 transition-all hover:scale-105 active:scale-95">
                <i class="fa-solid fa-basket-shopping"></i>
                <span>Add to Basket</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }
}
