// 1. Ambil elemen DOM yang dibutuhkan
const billingToggle = document.getElementById('billing-toggle');
const labelMonthly = document.getElementById('label-monthly');
const labelAnnually = document.getElementById('label-annually');

// Ambil semua elemen harga dan durasi
const prices = {
    basic: {
        element: document.getElementById('price-basic'),
        duration: document.getElementById('duration-basic')
    },
    pro: {
        element: document.getElementById('price-pro'),
        duration: document.getElementById('duration-pro')
    },
    enterprise: {
        element: document.getElementById('price-enterprise'),
        duration: document.getElementById('duration-enterprise')
    }
};

// 2. Fungsi untuk mengubah harga berdasarkan status toggle
function updatePricing() {
    const isAnnual = billingToggle.checked;

    // Toggle kelas aktif pada label teks Bulanan/Tahunan
    if (isAnnual) {
        labelAnnually.classList.add('active');
        labelMonthly.classList.remove('active');
    } else {
        labelMonthly.classList.add('active');
        labelAnnually.classList.remove('active');
    }

    // Update setiap harga kartu secara dinamis
    for (const key in prices) {
        const priceElement = prices[key].element;
        const durationElement = prices[key].duration;

        if (isAnnual) {
            // Ambil harga tahunan dari atribut data-annually
            priceElement.textContent = priceElement.getAttribute('data-annually');
            durationElement.textContent = '/yr';
        } else {
            // Ambil harga bulanan dari atribut data-monthly
            priceElement.textContent = priceElement.getAttribute('data-monthly');
            durationElement.textContent = '/mo';
        }
    }
}

// 3. Pasang event listener pada tombol switch toggle
billingToggle.addEventListener('change', updatePricing);