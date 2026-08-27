/**
 * FreshMart - Admin Dashboard Charts & Table Analytics
 */

document.addEventListener('DOMContentLoaded', () => {
  initRevenueChart();
  initCategoryChart();
  initOrderFilters();
});

let revenueChartInstance = null;

function initRevenueChart() {
  const ctx = document.getElementById('revenueAnalyticsChart');
  if (!ctx) return;

  const isDark = document.documentElement.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const gridColor = isDark ? 'rgba(51, 65, 85, 0.4)' : 'rgba(241, 245, 249, 1)';

  revenueChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          label: 'This Week ($)',
          data: [4200, 5800, 6100, 7800, 9200, 11400, 8900],
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.12)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#10b981',
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'Last Week ($)',
          data: [3600, 4900, 5200, 6400, 7600, 9100, 7400],
          borderColor: '#94a3b8',
          borderDash: [5, 5],
          backgroundColor: 'transparent',
          tension: 0.4,
          fill: false,
          pointBackgroundColor: '#94a3b8',
          pointRadius: 3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: textColor,
            font: { family: 'Plus Jakarta Sans', size: 12, weight: 'bold' }
          }
        },
        tooltip: {
          backgroundColor: '#0f172a',
          titleColor: '#ffffff',
          bodyColor: '#e2e8f0',
          padding: 10,
          cornerRadius: 8
        }
      },
      scales: {
        x: {
          grid: { color: gridColor },
          ticks: { color: textColor, font: { family: 'Plus Jakarta Sans', size: 11 } }
        },
        y: {
          grid: { color: gridColor },
          ticks: {
            color: textColor,
            font: { family: 'Plus Jakarta Sans', size: 11 },
            callback: value => '$' + value.toLocaleString()
          }
        }
      }
    }
  });
}

function initCategoryChart() {
  const ctx = document.getElementById('categoryPieChart');
  if (!ctx) return;

  const isDark = document.documentElement.classList.contains('dark');
  const textColor = isDark ? '#cbd5e1' : '#475569';

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Vegetables (45%)', 'Fresh Fruits (30%)', 'Culinary Herbs (15%)', 'Honey & Nuts (10%)'],
      datasets: [{
        data: [45, 30, 15, 10],
        backgroundColor: [
          '#10b981', // emerald
          '#f59e0b', // amber
          '#84cc16', // lime
          '#3b82f6'  // blue
        ],
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: textColor,
            font: { family: 'Plus Jakarta Sans', size: 11 },
            boxWidth: 12,
            padding: 12
          }
        }
      },
      cutout: '70%'
    }
  });
}

function initOrderFilters() {
  const filterBtns = document.querySelectorAll('.order-status-tab');
  const orderRows = document.querySelectorAll('.order-table-row');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-emerald-600', 'text-white');
        b.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-400');
      });
      btn.classList.add('bg-emerald-600', 'text-white');
      btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-400');

      const status = btn.getAttribute('data-status');
      orderRows.forEach(row => {
        if (status === 'all' || row.getAttribute('data-status') === status) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });
}

window.triggerRestock = function(productName) {
  if (window.showToast) {
    showToast('Restock Order Dispatched', `Automated PO sent to partner farm for ${productName}.`, 'success');
  } else {
    alert(`Restock order placed for ${productName}`);
  }
};
